import test from "node:test";
import assert from "node:assert/strict";
import {webcrypto,randomUUID} from "node:crypto";
import {createHandler} from "../backend/handler.mjs";
if(!globalThis.crypto)globalThis.crypto=webcrypto;
const origin="https://oleksandryurevych.github.io";
const endpoint="https://example.test/functions/v1/sl-smart-home-v1";
const UUID=()=>randomUUID();
const A=UUID(),B=UUID(),SA=UUID(),SB=UUID(),S_ANON=UUID(),ANON=UUID();
const enc=x=>Buffer.from(JSON.stringify(x)).toString("base64url");
const jwt=(user,sid)=>enc({alg:"mock"})+"."+enc({sub:user,role:"authenticated",session_id:sid,exp:Math.floor(Date.now()/1000)+3600})+".mock";
const ta=jwt(A,SA),tb=jwt(B,SB),tn=jwt(ANON,S_ANON);
const token1=Buffer.alloc(32,2).toString("base64url"),token2=Buffer.alloc(32,3).toString("base64url");
const bind1='1'.repeat(64),bind2='2'.repeat(64);
const hash=async s=>Buffer.from(await crypto.subtle.digest("SHA-256",Buffer.from(s))).toString("hex");
function fixture(){
 const calls=[],sessions=new Map([[SA,A],[SB,B],[S_ANON,ANON]]),pairings=new Map(),controllers=new Map(),commands=new Map();
 const bad=(code="42501")=>{throw Object.assign(new Error("mock denied"),{code})};
 const assertController=(id,owner,token)=>{
   const c=controllers.get(id);if(!c||c.revoked||owner&&c.owner!==owner||token&&(c.hash!==token||c.token_expires<=Date.now()))bad();return c;
 };
 const allowed=(kind,op,adapter)=>adapter==='simulator'&&kind==='test'&&op==='test';
 const ready=(c,k,op)=>c.online&&c.token_expires>Date.now()&&c.remote_enabled&&k?.present&&k.enabled&&allowed(k.kind,op,c.adapter);
 let attempts=0;
 const verifyOwner=async token=>token===ta?{id:A,role:"authenticated",is_anonymous:false}:token===tb?{id:B,role:"authenticated",is_anonymous:false}:token===tn?{id:ANON,role:"authenticated",is_anonymous:true}:null;
 const rpc=async(name,args)=>{
   calls.push({name,args:structuredClone(args)});
   const action=args.p_action,b=args.p_body;
   if(name==='sl_sh_claim_budget_v1')return{allowed:++attempts<=60};
   if(name==="sl_sh_owner_v1"){
     const owner=args.p_owner;if(sessions.get(args.p_session)!==owner)bad();
     if(action==="status")return{backend:"ready",controllers:[...controllers.values()].filter(c=>c.owner===owner&&!c.revoked).map(c=>({id:c.id,name:c.name,adapter:c.adapter,online:c.online,remote_enabled:c.remote_enabled,voice_enabled:c.voice_enabled,local_processing:c.local_processing,capabilities:[...c.caps.values()]})),commands:[...commands.values()].filter(c=>c.owner===owner).map(c=>({id:c.id,status:c.status}))};
     if(action==="pair"){assert.match(b.code_hash,/^[a-f0-9]{64}$/);pairings.set(b.code_hash,{owner,session:args.p_session,name:b.name,expires:Date.now()+300000,used:false});return{expires_at:new Date(Date.now()+300000).toISOString()};}
     const c=assertController(b.controller_id,owner);
     if(action==="revoke"){c.revoked=true;c.remote_enabled=false;for(const cmd of commands.values())if(cmd.controller===c.id&&["queued","leased"].includes(cmd.status))cmd.status="cancelled";return{revoked:true};}
     if(action==="settings"){if(b.remote_enabled&&!c.online)bad("22023");Object.assign(c,{remote_enabled:b.remote_enabled,voice_enabled:b.voice_enabled,local_processing:b.local_processing});if(!c.remote_enabled)for(const cmd of commands.values())if(cmd.controller===c.id&&["queued","leased"].includes(cmd.status))cmd.status="cancelled";return{updated:true};}
     const k=c.caps.get(b.capability_id);if(!k)bad();if(b.expected_binding_hash!==k.binding_hash)bad("22023");
     if(action==="capability"){if(b.enabled&&!k.present)bad();Object.assign(k,{enabled:b.enabled,notify:b.notify});return{updated:true};}
     if(action==="command"){const existing=[...commands.values()].find(x=>x.owner===owner&&x.request_id===b.request_id);
       if(existing){if(existing.controller!==c.id||existing.capability!==k.id||existing.binding_hash!==k.binding_hash||existing.op!==b.operation)bad("22023");return{id:existing.id,status:existing.status,expires_at:existing.expires};}
       if(!ready(c,k,b.operation))bad();const cmd={id:UUID(),owner,controller:c.id,capability:k.id,request_id:b.request_id,binding_hash:k.binding_hash,op:b.operation,status:"queued",expires:new Date(Date.now()+30000).toISOString()};commands.set(cmd.id,cmd);return{id:cmd.id,status:"queued",expires_at:cmd.expires};}
   }
   if(name==="sl_sh_bridge_v1"){
     const key=args.p_token_hash;
     if(action==="claim"){assert(!Object.hasOwn(b,"pair_code"));const p=pairings.get(b.code_hash);if(!p||p.used||p.expires<=Date.now()||sessions.get(p.session)!==p.owner)bad();p.used=true;const c={id:UUID(),owner:p.owner,name:p.name,hash:key,token_expires:Date.now()+604800000,adapter:b.adapter,remote_enabled:false,voice_enabled:false,local_processing:true,revoked:false,online:false,caps:new Map()};controllers.set(c.id,c);return{controller_id:c.id,adapter:c.adapter,remote_enabled:false};}
     const c=assertController(b.controller_id,null,key);
     if(action==="heartbeat"){c.online=true;const ids=new Set(b.capabilities.map(k=>k.id));for(const k of c.caps.values())if(!ids.has(k.id)){k.present=false;k.enabled=false}for(const k of b.capabilities){if(c.adapter==="simulator"?k.kind!=="test":!["light","fan","media"].includes(k.kind))bad("22023");const old=c.caps.get(k.id);const same=old&&old.kind===k.kind&&old.binding_hash===k.binding_hash;if(old&&!same){for(const cmd of commands.values())if(cmd.controller===c.id&&cmd.capability===k.id&&['queued','leased','executing'].includes(cmd.status))cmd.status=cmd.status==='executing'?'outcome_unknown':'cancelled';}c.caps.set(k.id,{...k,present:true,enabled:same?old.enabled:false,notify:same?old.notify:false});}return{ok:true,remote_enabled:c.remote_enabled};}
     if(action==="poll"){const cmd=[...commands.values()].find(x=>x.controller===c.id&&x.status==="queued"&&Date.parse(x.expires)>Date.now()&&ready(c,c.caps.get(x.capability),x.op)&&c.caps.get(x.capability).binding_hash===x.binding_hash);if(!cmd)return{command:null};cmd.status="leased";cmd.lease_id=UUID();return{command:{id:cmd.id,capability_id:cmd.capability,operation:cmd.op,binding_hash:cmd.binding_hash,lease_id:cmd.lease_id,expires_at:cmd.expires}};}
     const cmd=commands.get(b.command_id);if(!cmd||cmd.controller!==c.id||cmd.lease_id!==b.lease_id)bad();
     if(action==="authorize"){if(cmd.status!=="leased"||Date.parse(cmd.expires)<=Date.now()||!ready(c,c.caps.get(cmd.capability),cmd.op)||c.caps.get(cmd.capability).binding_hash!==cmd.binding_hash)bad();cmd.status="executing";return{authorized:true,command_id:cmd.id,capability_id:cmd.capability,binding_hash:cmd.binding_hash,operation:cmd.op,expires_at:cmd.expires}}
     if(action==="ack"){if(cmd.status!=="executing")bad();cmd.status=b.result==="ok"?"succeeded":"failed";return{ok:true};}
   }
   bad("22023");
 };
 const app=createHandler({verifyOwner,rpc});
 async function request(body,{token,bridge,site=origin,method="POST"}={}){const h={"content-type":"application/json"};if(site)h.origin=site;if(token)h.authorization="Bearer "+token;if(bridge)h["x-sun-bridge-key"]=bridge;const response=await app(new Request(endpoint,{method,headers:h,body:method==="POST"?JSON.stringify(body):undefined}));return{status:response.status,data:response.status===204?null:await response.json(),headers:response.headers}}
 const owner=(action,body={},token=ta)=>request({action,...body},{token});
 const local=(action,body={},bridge=token1)=>request({action,...body},{bridge,site:null});
 async function pair(adapter="simulator",token=ta,bridge=token1){const p=await owner("pair",{name:"Local controller"},token);assert.equal(p.status,200);const c=await local("claim",{pair_code:p.data.pair_code,adapter},bridge);assert.equal(c.status,200);return {id:c.data.controller_id,code:p.data.pair_code};}
 return {request,owner,local,pair,calls,sessions,pairings,controllers,commands};
}
test("exact CORS origin; owner JWT; anonymous and revoked sessions rejected",async()=>{
 const f=fixture();assert.equal((await f.request({action:"status"})).status,401);
 assert.equal((await f.owner("status",{},tn)).status,401);
 assert.equal((await f.request({action:"status"},{token:ta,site:"https://evil.test"})).status,403);
 const opt=await f.request(null,{method:"OPTIONS",site:origin});assert.equal(opt.status,204);assert.equal(opt.headers.get("access-control-allow-origin"),origin);
 assert(!opt.headers.get("access-control-allow-headers").includes("x-sun-bridge-key"));
 assert.equal((await f.request(null,{method:"OPTIONS",site:"https://evil.test"})).status,403);
 f.sessions.delete(SA);assert.equal((await f.owner("status")).status,403);
});
test("pairing is hashed and one-time; expired/replayed/wrong code denied",async()=>{
 const f=fixture();const p=await f.owner("pair",{name:"Controller"});assert.equal(p.status,200);assert.match(p.data.pair_code,/^[A-Za-z0-9_-]{24}$/);
 assert.equal(f.calls.at(-1).args.p_body.code_hash,await hash(p.data.pair_code));assert(!JSON.stringify(f.calls).includes(p.data.pair_code));
 const c=await f.local("claim",{pair_code:p.data.pair_code,adapter:"simulator"});assert.equal(c.status,200);assert.equal(c.data.remote_enabled,false);
 assert.equal(f.controllers.get(c.data.controller_id).hash,await hash(token1));
 assert(!JSON.stringify(f.calls).includes(token1));
 assert.equal((await f.local("claim",{pair_code:p.data.pair_code,adapter:"simulator"},token2)).status,401);
 const expired=await f.owner("pair",{name:"Expired"});f.pairings.get(await hash(expired.data.pair_code)).expires=Date.now()-1;
 assert.equal((await f.local("claim",{pair_code:expired.data.pair_code,adapter:"simulator"},token2)).status,401);
 assert.equal((await f.request({action:"claim",pair_code:p.data.pair_code,adapter:"simulator"},{bridge:token2,site:origin})).status,403);
});
test("controller ownership, token binding, capabilities and explicit enable",async()=>{
 const f=fixture(),{id}=await f.pair(),cap=UUID();
 assert.deepEqual((await f.owner("status",{},tb)).data.controllers,[]);
 assert.equal((await f.owner("revoke",{controller_id:id},tb)).status,403);
 assert.equal((await f.local("poll",{controller_id:id},token2)).status,401);
 assert.equal((await f.local("heartbeat",{controller_id:id,capabilities:[{id:cap,kind:"lock",label:"Door",binding_hash:bind1,verified:true}]})).status,400);
 for(const kind of ["heater","boiler","alarm","smoke","fire","security","ventilation","floor_heating"]){
   assert.equal((await f.local("heartbeat",{controller_id:id,capabilities:[{id:cap,kind,label:"Blocked",binding_hash:bind1,verified:true}]})).status,400);
 }
 assert.equal((await f.local("heartbeat",{controller_id:id,capabilities:[{id:cap,kind:"test",label:"Simulator",binding_hash:bind1,verified:true,state:"ready",room:"Office",floor:"1"}]})).status,200);
 const request_id=UUID(),body={controller_id:id,capability_id:cap,expected_binding_hash:bind1,operation:"test",request_id};
 assert.equal((await f.owner("command",body)).status,403);
 assert.equal((await f.owner("settings",{controller_id:id,remote_enabled:true,voice_enabled:false,local_processing:true},tb)).status,403);
 assert.equal((await f.owner("settings",{controller_id:id,remote_enabled:true,voice_enabled:true,local_processing:true})).status,200);
 assert.equal((await f.owner("command",body)).status,403);
 assert.equal((await f.owner("capability",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,enabled:true,notify:false})).status,200);
 assert.equal((await f.owner("command",{...body,source:"voice"})).status,403);
 assert.equal((await f.owner("command",{...body,operation:"unlock"})).status,400);
 const queued=await f.owner("command",body);assert.equal(queued.status,200);assert.equal(queued.data.status,"queued");
 assert.equal((await f.owner("command",body)).data.id,queued.data.id);assert.equal(f.commands.size,1);
 assert.equal((await f.owner("command",{...body,operation:"off"})).status,409);
 const poll=await f.local("poll",{controller_id:id});const cmd=poll.data.command;assert.equal(cmd.operation,"test");
 assert.equal((await f.local("authorize",{controller_id:id,command_id:cmd.id,lease_id:UUID()})).status,401);
 const grant=await f.local("authorize",{controller_id:id,command_id:cmd.id,lease_id:cmd.lease_id});assert.equal(grant.data.authorized,true);
 assert.equal((await f.local("authorize",{controller_id:id,command_id:cmd.id,lease_id:cmd.lease_id})).status,401);
 assert.equal((await f.local("ack",{controller_id:id,command_id:cmd.id,lease_id:cmd.lease_id,result:"ok"})).status,200);
 assert.equal(f.commands.get(cmd.id).status,"succeeded");
 assert.equal((await f.local("poll",{controller_id:id})).data.command,null);
});
test("revocation cancels queued and leased commands; no cross-account override",async()=>{
 const f=fixture(),{id}=await f.pair(),cap=UUID();
 await f.local("heartbeat",{controller_id:id,capabilities:[{id:cap,kind:"test",label:"Simulator",binding_hash:bind1,state:"ready",verified:true}]});
 await f.owner("settings",{controller_id:id,remote_enabled:true,voice_enabled:false,local_processing:true});
 await f.owner("capability",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,enabled:true,notify:false});
 await f.owner("command",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,operation:"test",request_id:UUID()});
 const cmd=(await f.local("poll",{controller_id:id})).data.command;
 assert.equal((await f.owner("revoke",{controller_id:id})).status,200);
 assert.equal((await f.local("authorize",{controller_id:id,command_id:cmd.id,lease_id:cmd.lease_id})).status,401);
 assert.equal(f.commands.get(cmd.id).status,"cancelled");
 assert.deepEqual((await f.owner("status")).data.controllers,[]);
});

test("remapped binding invalidates approval and pending lease; reapproval required",async()=>{
 const f=fixture(),{id}=await f.pair(),cap=UUID();
 const beat=binding_hash=>f.local("heartbeat",{controller_id:id,capabilities:[{id:cap,kind:"test",label:"Sim",state:"ready",verified:true,binding_hash}]});
 await beat(bind1);await f.owner("settings",{controller_id:id,remote_enabled:true,voice_enabled:false,local_processing:true});
 await f.owner("capability",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,enabled:true,notify:false});
 const queued=await f.owner("command",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,operation:"test",request_id:UUID()});
 const old=(await f.local("poll",{controller_id:id})).data.command;
 assert.equal(old.binding_hash,bind1);
 await beat(bind2);assert.equal(f.controllers.get(id).caps.get(cap).enabled,false);assert.equal(f.commands.get(queued.data.id).status,"cancelled");
 assert.equal((await f.local("authorize",{controller_id:id,command_id:old.id,lease_id:old.lease_id})).status,401);
 assert.equal((await f.owner("command",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,operation:"test",request_id:UUID()})).status,409);
 assert.equal((await f.owner("capability",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,enabled:true,notify:false})).status,409);
 assert.equal(f.controllers.get(id).caps.get(cap).enabled,false);
 assert.equal((await f.owner("capability",{controller_id:id,capability_id:cap,expected_binding_hash:bind2,enabled:true,notify:false})).status,200);
 assert.equal((await f.owner("command",{controller_id:id,capability_id:cap,expected_binding_hash:bind1,operation:"test",request_id:UUID()})).status,409);
 await f.owner("command",{controller_id:id,capability_id:cap,expected_binding_hash:bind2,operation:"test",request_id:UUID()});
 assert.equal((await f.local("poll",{controller_id:id})).data.command.binding_hash,bind2);
});
test("issuing session logout invalidates pairing; expired bridge and real HA commands denied",async()=>{
 const f=fixture();const p=await f.owner("pair",{name:"Pending"});
 f.sessions.delete(SA);assert.equal((await f.local("claim",{pair_code:p.data.pair_code,adapter:"simulator"})).status,401);f.sessions.set(SA,A);
 const hp=await f.owner("pair",{name:"Never physical"});assert.equal((await f.local("claim",{pair_code:hp.data.pair_code,adapter:"home_assistant"})).status,400);
 const {id}=await f.pair(),cap=UUID();
 assert.equal((await f.local("heartbeat",{controller_id:id,capabilities:[{id:cap,kind:"light",label:"Candidate",state:"off",verified:true,binding_hash:bind1}]})).status,400);
 f.controllers.get(id).token_expires=Date.now()-1;assert.equal((await f.local("poll",{controller_id:id})).status,401);
});
test("exact disposable test origin and global pair claim budget",async()=>{
 const app=createHandler({ownerOrigin:"https://isolated.example",verifyOwner:async()=>({id:A,role:"authenticated"}),rpc:async()=>({backend:"ready",controllers:[]})});
 let r=await app(new Request(endpoint,{method:"POST",headers:{origin,"content-type":"application/json",authorization:"Bearer "+ta},body:'{"action":"status"}'}));assert.equal(r.status,403);
 r=await app(new Request(endpoint,{method:"POST",headers:{origin:"https://isolated.example","content-type":"application/json",authorization:"Bearer "+ta},body:'{"action":"status"}'}));assert.equal(r.status,200);assert.equal(r.headers.get("access-control-allow-origin"),"https://isolated.example");
 const f=fixture();for(let i=0;i<60;i++){assert.equal((await f.local("claim",{pair_code:"A".repeat(24),adapter:"simulator"})).status,401);}
 assert.equal((await f.local("claim",{pair_code:"A".repeat(24),adapter:"simulator"})).status,429);
});
