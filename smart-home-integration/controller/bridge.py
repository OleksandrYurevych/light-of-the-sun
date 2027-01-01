#!/usr/bin/env python3
"""Local outbound-only controller for Sun Smart Home (deployment candidate).

Defaults to an isolated simulator. Never run real hardware while testing.
No server socket, remote shell, device discovery, microphone or camera.
"""
from __future__ import annotations
import argparse
import datetime as dt
import getpass
import hashlib
import ipaddress
import json
import os
import pathlib
import re
import secrets
import stat
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

PRODUCTION_PROJECT="https://dodueoapkduhgwtuanrq.supabase.co"
REAL_HARDWARE_ENABLED=False  # activation requires a separately reviewed release
PROJECT=re.compile(r"^https://[a-z0-9]{20}\.supabase\.co$")
PUBLISHABLE=re.compile(r"^sb_publishable_[A-Za-z0-9_-]{16,150}$")
BINDING=re.compile(r"^[0-9a-f]{64}$")
MAX_JSON = 65536
ALLOWED = {"light": {"on","off"}, "fan": {"on","off"}, "media": {"pause"}, "test": {"test"}}
PURPOSE = {"light":"ordinary_household_light", "fan":"ordinary_household_fan", "media":"media_playback"}
ENTITY = re.compile(r"^[a-z][a-z0-9_]*\.[a-z0-9_]+$")
CODE = re.compile(r"^[A-Za-z0-9_-]{24}$")
KEY = re.compile(r"^[A-Za-z0-9_-]{43}$")
class Refused(Exception): pass

class TestDeployment:
    def __init__(self,environment,project_url,publishable_key):
        if environment!='test' or not isinstance(project_url,str) or not PROJECT.fullmatch(project_url) or project_url==PRODUCTION_PROJECT or not isinstance(publishable_key,str) or not PUBLISHABLE.fullmatch(publishable_key):
            raise Refused('only an explicitly selected disposable Supabase project is allowed; production disabled')
        self.environment=environment;self.project_url=project_url;self.public_key=publishable_key
        self.endpoint=project_url+'/functions/v1/sl-smart-home-v1'

def fingerprint(*parts):
    return hashlib.sha256(json.dumps(list(parts),ensure_ascii=True,separators=(',',':')).encode()).hexdigest()

def require_uuid(value):
    if not isinstance(value,str): raise Refused("invalid UUID")
    try: parsed=str(uuid.UUID(value))
    except ValueError: raise Refused("invalid UUID") from None
    if parsed!=value.lower(): raise Refused("invalid UUID")
    return parsed

def label(value,optional=False):
    if optional and value is None: return None
    if not isinstance(value,str) or not 1<=len(value.strip())<=80 or any(ord(c)<32 or ord(c)==127 for c in value): raise Refused("invalid label")
    return value.strip()

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise Refused("redirect blocked")

def request_json(url, method="POST", headers=None, body=None, timeout=5):
    # TLS is checked using system roots; redirects are blocked to prevent token leakage.
    h={"Accept":"application/json", **(headers or {})}
    data=None
    if body is not None:
        data=json.dumps(body,separators=(",",":"),ensure_ascii=False).encode()
        if len(data)>32768: raise Refused("request too large")
        h["Content-Type"]="application/json"
    req=urllib.request.Request(url,data=data,headers=h,method=method)
    try:
        with urllib.request.build_opener(NoRedirect()).open(req,timeout=timeout) as res:
            raw=res.read(MAX_JSON+1)
            if len(raw)>MAX_JSON: raise Refused("response too large")
            return json.loads(raw)
    except urllib.error.HTTPError as e:
        # Never print server body, request headers or credentials.
        raise Refused("HTTP "+str(e.code)) from None
    except (urllib.error.URLError,TimeoutError,ValueError,OSError):
        raise Refused("network or response failure") from None

def backend(token,action,body,transport=request_json,*,deployment=None):
    if not isinstance(deployment,TestDeployment):raise Refused('explicit test deployment required')
    if not KEY.fullmatch(token): raise Refused("invalid local controller credential")
    if action not in {"claim","heartbeat","poll","authorize","ack"}: raise Refused("operation not allowed")
    data=transport(deployment.endpoint,headers={"apikey":deployment.public_key,"X-Sun-Bridge-Key":token},body={"action":action,**body})
    if not isinstance(data,dict): raise Refused("invalid backend response")
    return data

def local_ha_origin(raw):
    u=urllib.parse.urlsplit(raw)
    if u.username or u.password or u.query or u.fragment or u.path not in ("","/") or not u.hostname or u.scheme not in ("http","https"):
        raise Refused("use a local Home Assistant origin, not an arbitrary URL")
    try:
        ip=ipaddress.ip_address(u.hostname)
        local=ip.is_loopback or (ip.is_private and not ip.is_unspecified and not ip.is_link_local)
        loopback=ip.is_loopback
    except ValueError:
        local=u.hostname=="localhost" or u.hostname.endswith(".local")
        loopback=u.hostname=="localhost"
    if not local or (u.scheme=="http" and not loopback):
        raise Refused("HTTPS is required for LAN Home Assistant; HTTP allowed only on localhost")
    return raw.rstrip("/")

class Simulator:
    adapter="simulator"
    def __init__(self,capability_id):
        self.cid=require_uuid(capability_id);self.count=0
    def binding(self,cid):return fingerprint("simulator",self.cid) if cid==self.cid else None
    def heartbeat(self):
        return [{"id":self.cid,"kind":"test","binding_hash":self.binding(self.cid),"label":"Local simulator","verified":True,"state":"ready"}]
    def execute(self,capability_id,operation,binding_hash,expires_at):
        if capability_id!=self.cid or binding_hash!=self.binding(capability_id) or operation!="test" or not unexpired(expires_at): return "rejected"
        self.count+=1
        return "ok"

class HomeAssistant:
    adapter="home_assistant"
    def __init__(self,origin,token,config,*,hardware_enabled=False,transport=request_json):
        if (transport is request_json and not REAL_HARDWARE_ENABLED) or not hardware_enabled or not token or len(token)>4096 or any(ord(c)<33 for c in token):
            raise Refused("explicit local hardware consent and local HA token are required")
        self.origin=local_ha_origin(origin)
        self.token=token
        self.transport=transport
        self.devices={}
        if not isinstance(config,list) or not 1<=len(config)<=50: raise Refused("configure 1–50 safe entities")
        entities=set()
        for item in config:
            if not isinstance(item,dict) or set(item)-{"id","binding_id","kind","entity_id","label","room","floor","purpose","verified_by_owner"}:
                raise Refused("invalid local allowlist")
            cid=require_uuid(item.get("id"));binding_id=require_uuid(item.get("binding_id"));kind=item.get("kind");entity=item.get("entity_id","")
            if not isinstance(kind,str) or kind not in PURPOSE or item.get("purpose")!=PURPOSE[kind] or item.get("verified_by_owner") is not True:
                raise Refused("only personally checked ordinary light/fan/media devices")
            if not isinstance(entity,str) or not ENTITY.fullmatch(entity) or entity.split(".",1)[0]!={"light":"light","fan":"fan","media":"media_player"}[kind]:
                raise Refused("entity domain not allowed")
            if cid in self.devices or entity in entities: raise Refused("duplicate capability")
            entities.add(entity)
            self.devices[cid]={"kind":kind,"entity":entity,"binding_hash":fingerprint("home_assistant",self.origin,entity,kind,item.get("purpose"),binding_id),"label":label(item.get("label")),"room":label(item.get("room"),True),"floor":label(item.get("floor"),True)}
    def binding(self,cid):return self.devices.get(cid,{}).get("binding_hash")
    def _request(self,path,method="GET",body=None):
        return self.transport(self.origin+path,method=method,headers={"Authorization":"Bearer "+self.token},body=body,timeout=4)
    def _state(self,device):
        state=self._request("/api/states/"+urllib.parse.quote(device["entity"],safe="."))
        if not isinstance(state,dict) or state.get("entity_id")!=device["entity"] or state.get("state") in ("unavailable","unknown",None):
            raise Refused("configured device unavailable")
        attrs=state.get("attributes")
        if not isinstance(attrs,dict): raise Refused("device not verified")
        # Additional defense; never map alarm, smoke control, ventilation/exhaust,
        # combustion, safety or heating equipment. Manual inspection is mandatory.
        classification=str(attrs.get("device_class","")).lower()
        if any(word in classification for word in ("smoke","fire","gas","carbon_monoxide","alarm","safety","heat","heater","ventil","exhaust","combustion","security","lock","hvac","boiler","pump","tamper")):
            raise Refused("safety-related equipment excluded")
        return state
    def heartbeat(self):
        rows=[]
        for cid,dev in self.devices.items():
            try:
                state=self._state(dev).get("state")
                public_state=state if state in {"on","off","paused","idle"} else "unknown"
                rows.append({"id":cid,"kind":dev["kind"],"binding_hash":dev["binding_hash"],"label":dev["label"],"room":dev["room"],"floor":dev["floor"],"verified":True,"state":public_state})
            except Refused:
                # Missing/offline device is omitted; cloud disables its capability.
                pass
        return rows
    def execute(self,capability_id,operation,binding_hash,expires_at):
        dev=self.devices.get(capability_id)
        if dev is None or binding_hash!=dev["binding_hash"] or operation not in ALLOWED[dev["kind"]] or not unexpired(expires_at): return "rejected"
        try:self._state(dev)
        except Refused:return "device_unavailable"
        service={("light","on"):"light/turn_on",("light","off"):"light/turn_off",
                 ("fan","on"):"fan/turn_on",("fan","off"):"fan/turn_off",
                 ("media","pause"):"media_player/media_pause"}.get((dev["kind"],operation))
        if service is None or not unexpired(expires_at):return "rejected"
        try:
            self._request("/api/services/"+service,"POST",{"entity_id":dev["entity"]})
            observed=self._state(dev).get("state")
            expected={"on":"on","off":"off","pause":"paused"}[operation]
            return "ok" if observed==expected else "adapter_error"
        except Refused:return "adapter_error"

def unexpired(value):
    if not isinstance(value,str):return False
    try:
        end=dt.datetime.fromisoformat(value.replace("Z","+00:00"))
        if end.tzinfo is None:return False
        left=(end-dt.datetime.now(dt.timezone.utc)).total_seconds()
        return 0<left<=30
    except ValueError:return False

class Controller:
    def __init__(self,controller_id,token,adapter,api=backend):
        self.id=require_uuid(controller_id);self.token=token;self.adapter=adapter;self.api=api
        self.seen=set()
    def call(self,action,body=None):
        return self.api(self.token,action,{"controller_id":self.id,**(body or {})})
    def heartbeat(self):
        return self.call("heartbeat",{"capabilities":self.adapter.heartbeat()})
    def tick(self):
        offered=self.call("poll").get("command")
        if not isinstance(offered,dict):return False
        try:
            cid=require_uuid(offered.get("id"));lease=require_uuid(offered.get("lease_id"));cap=require_uuid(offered.get("capability_id"))
            op=offered.get("operation");binding=offered.get("binding_hash")
            if cid in self.seen or op not in {"on","off","pause","test"} or not isinstance(binding,str) or not BINDING.fullmatch(binding) or binding!=self.adapter.binding(cap) or not unexpired(offered.get("expires_at")):return False
        except Refused:return False
        # Re-confirm fresh server authorization immediately before the local call.
        auth=self.call("authorize",{"command_id":cid,"lease_id":lease})
        if auth.get("authorized") is not True or auth.get("command_id")!=cid or auth.get("capability_id")!=cap or auth.get("operation")!=op or auth.get("binding_hash")!=binding or self.adapter.binding(cap)!=binding or not unexpired(auth.get("expires_at")):return False
        if len(self.seen)>=1024:self.seen.clear()
        self.seen.add(cid)  # no automatic hardware execution retry, even on network failure
        result=self.adapter.execute(cap,op,binding,auth.get("expires_at"))
        self.call("ack",{"command_id":cid,"lease_id":lease,"result":result})
        return True

def read_state(path):
    p=pathlib.Path(path)
    if p.is_symlink():raise Refused("credential file cannot be a symlink")
    if os.name=="posix" and stat.S_IMODE(p.stat().st_mode)&0o077:raise Refused("credential file must be private (chmod 600)")
    with p.open("r",encoding="utf-8") as f:d=json.load(f)
    if not isinstance(d,dict) or not KEY.fullmatch(d.get("token","")) or d.get("adapter") not in ("simulator","home_assistant") or d.get("environment")!="test":
        raise Refused("invalid credential file")
    require_uuid(d.get("controller_id"))
    return d

def pair(path,adapter,deployment):
    if adapter!="simulator" and not REAL_HARDWARE_ENABLED:raise Refused("physical Home Assistant registration is disabled in v1")
    p=pathlib.Path(path)
    if p.exists() or p.is_symlink():raise Refused("credential file already exists; revoke old controller first")
    code=getpass.getpass("One-time pairing code from your account: ").strip()
    if not CODE.fullmatch(code):raise Refused("invalid pairing code")
    token=secrets.token_urlsafe(32)
    result=backend(token,"claim",{"pair_code":code,"adapter":adapter},deployment=deployment)
    cid=require_uuid(result.get("controller_id"))
    data={"controller_id":cid,"token":token,"adapter":adapter,"simulator_id":str(uuid.uuid4()),"environment":deployment.environment,"project_url":deployment.project_url}
    # Use a private local directory, not a public/shared/repository folder.
    fd=os.open(p,os.O_WRONLY|os.O_CREAT|os.O_EXCL,0o600)
    with os.fdopen(fd,"w",encoding="utf-8") as f:json.dump(data,f)
    print("Controller paired. Remote access is OFF; verify capability then enable from your account.")

def run(args):
    state=read_state(args.credentials)
    deployment=TestDeployment(state.get("environment"),state.get("project_url"),args.publishable_key)
    if state["adapter"]=="simulator":adapter=Simulator(state["simulator_id"])
    else:
        if not REAL_HARDWARE_ENABLED or not args.confirm_safe_hardware or not args.config:raise Refused("explicit safe-hardware confirmation and local allowlist required")
        ha_token=os.environ.get("SL_HA_TOKEN") or getpass.getpass("Local Home Assistant token: ")
        ha_origin=os.environ.get("SL_HA_URL","http://127.0.0.1:8123")
        with open(args.config,encoding="utf-8") as f:cfg=json.load(f)
        adapter=HomeAssistant(ha_origin,ha_token,cfg,hardware_enabled=True)
    c=Controller(state["controller_id"],state["token"],adapter,api=lambda token,action,body:backend(token,action,body,deployment=deployment))
    print("Outbound controller running; Ctrl-C stops polling. No inbound port. Adapter:",adapter.adapter)
    next_hb=0;backoff=3
    while True:
        try:
            if time.monotonic()>=next_hb:c.heartbeat();next_hb=time.monotonic()+10
            c.tick();backoff=3;time.sleep(3)
        except Refused:
            # An executing command is never replayed. On next successful poll
            # the server can issue a different, still-valid queued command.
            print("Controller request refused/unavailable; waiting.",file=sys.stderr)
            time.sleep(backoff);backoff=min(backoff*2,30)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    sub=p.add_subparsers(dest="action",required=True)
    a=sub.add_parser("pair");a.add_argument("--credentials",required=True);a.add_argument("--adapter",choices=("simulator","home_assistant"),default="simulator");a.add_argument("--environment",choices=("test",),required=True);a.add_argument("--project-url",required=True);a.add_argument("--publishable-key",default=os.environ.get("SL_SH_PUBLISHABLE_KEY"))
    a=sub.add_parser("run");a.add_argument("--credentials",required=True);a.add_argument("--config");a.add_argument("--confirm-safe-hardware",action="store_true");a.add_argument("--publishable-key",default=os.environ.get("SL_SH_PUBLISHABLE_KEY"))
    args=p.parse_args()
    try:
        if args.action=="pair":pair(args.credentials,args.adapter,TestDeployment(args.environment,args.project_url,args.publishable_key))
        else:run(args)
    except KeyboardInterrupt:print("Controller stopped.")
    except (Refused,OSError,ValueError) as e:print("Controller refused operation:",str(e) if isinstance(e,Refused) else "local file or configuration error",file=sys.stderr);return 1
    return 0

if __name__=="__main__":raise SystemExit(main())
