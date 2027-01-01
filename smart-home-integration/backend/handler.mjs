// No dependencies; same handler runs under Deno and the offline Node test.
const ORIGIN='https://oleksandryurevych.github.io';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CODE=/^[A-Za-z0-9_-]{24}$/;
const TOKEN=/^[A-Za-z0-9_-]{43}$/;
const BINDING=/^[0-9a-f]{64}$/;
const OWNER=new Set(['status','pair','revoke','settings','capability','command']);
const BRIDGE=new Set(['claim','heartbeat','poll','authorize','ack']);
const KINDS=new Set(['light','fan','media','test']);
const STATES=new Set(['on','off','paused','idle','ready','unknown']);
const RESULTS=new Set(['ok','device_unavailable','adapter_error','rejected','timeout']);
const OPS=new Set(['on','off','pause','test']);
class Reject extends Error{constructor(status,code){super(code);this.status=status;this.code=code}}
const fail=(status,code)=>{throw new Reject(status,code)};
function plain(x){return !!x&&typeof x==='object'&&!Array.isArray(x)}
function fields(b,required=[],optional=[]){
  if(!plain(b)||Object.keys(b).some(k=>!['action',...required,...optional].includes(k))||required.some(k=>!Object.hasOwn(b,k)))fail(400,'invalid_request');
}
function uuid(x){if(typeof x!=='string'||!UUID.test(x))fail(400,'invalid_request');return x.toLowerCase()}
function name(x){if(typeof x!=='string'||x.trim().length<1||x.trim().length>80||/[\u0000-\u001f\u007f]/u.test(x))fail(400,'invalid_request');return x.trim()}
function bool(x){if(typeof x!=='boolean')fail(400,'invalid_request');return x}
function binding(x){if(typeof x!=='string'||!BINDING.test(x))fail(400,'invalid_request');return x}
function enumValue(x,values){if(typeof x!=='string'||!values.has(x))fail(400,'invalid_request');return x}
async function boundedJson(req){
  if(!/^application\/json(?:\s*;|$)/i.test(req.headers.get('content-type')||''))fail(415,'json_required');
  const len=Number(req.headers.get('content-length')||0);
  if(len>32768)fail(413,'request_too_large');
  const reader=req.body?.getReader();if(!reader)fail(400,'invalid_request');
  let chunks=[],bytes=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>32768){await reader.cancel();fail(413,'request_too_large')}chunks.push(value)}}finally{reader.releaseLock()}
  const data=new Uint8Array(bytes);let offset=0;for(const ch of chunks){data.set(ch,offset);offset+=ch.length}
  try{const value=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));if(!plain(value))fail(400,'invalid_request');return value}catch(e){if(e instanceof Reject)throw e;fail(400,'invalid_request')}
}
function base64url(bytes){return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function generateCode(){return base64url(crypto.getRandomValues(new Uint8Array(18)))}
async function hashToken(token){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),x=>x.toString(16).padStart(2,'0')).join('')}
function safeClaims(token){
  try{const pieces=token.split('.');if(pieces.length!==3)fail(401,'sign_in_required');
    const encoded=pieces[1].replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(pieces[1].length/4)*4,'=');
    return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(encoded),v=>v.charCodeAt(0))));
  }catch(_){fail(401,'sign_in_required')}
}
function webHeaders(origin,ownerOrigin){const h={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
  if(origin===ownerOrigin)Object.assign(h,{'Access-Control-Allow-Origin':ownerOrigin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'authorization, apikey, content-type','Access-Control-Max-Age':'300'});return h}
function response(code,data,origin,ownerOrigin){return new Response(JSON.stringify(data),{status:code,headers:webHeaders(origin,ownerOrigin)})}
function ownerArgs(action,b){
  switch(action){
    case 'status':fields(b);return {};
    case 'pair':fields(b,['name']);return {name:name(b.name)};
    case 'revoke':fields(b,['controller_id']);return {controller_id:uuid(b.controller_id)};
    case 'settings':fields(b,['controller_id','remote_enabled','voice_enabled','local_processing']);return {controller_id:uuid(b.controller_id),remote_enabled:bool(b.remote_enabled),voice_enabled:bool(b.voice_enabled),local_processing:bool(b.local_processing)};
    case 'capability':fields(b,['controller_id','capability_id','expected_binding_hash','enabled','notify']);return {controller_id:uuid(b.controller_id),capability_id:uuid(b.capability_id),expected_binding_hash:binding(b.expected_binding_hash),enabled:bool(b.enabled),notify:bool(b.notify)};
    case 'command':fields(b,['controller_id','capability_id','expected_binding_hash','operation','request_id'],['source']);
      if(b.source!==undefined&&b.source!=='manual')fail(403,'command_denied');
      return {controller_id:uuid(b.controller_id),capability_id:uuid(b.capability_id),expected_binding_hash:binding(b.expected_binding_hash),operation:enumValue(b.operation,OPS),request_id:uuid(b.request_id),source:'manual'};
    default:fail(400,'invalid_action');
  }
}
function bridgeArgs(action,b){
  switch(action){
    case 'claim':fields(b,['pair_code','adapter']);if(typeof b.pair_code!=='string'||!CODE.test(b.pair_code))fail(401,'bridge_unauthorized');return {pair_code:b.pair_code,adapter:enumValue(b.adapter,new Set(['simulator']))};
    case 'heartbeat':{
      fields(b,['controller_id','capabilities']);if(!Array.isArray(b.capabilities)||b.capabilities.length>50)fail(400,'invalid_request');
      const seen=new Set();
      const capabilities=b.capabilities.map(c=>{if(!plain(c)||Object.keys(c).some(k=>!['id','kind','label','verified','state','room','floor','binding_hash'].includes(k))||c.verified!==true)fail(400,'invalid_capability');
        const id=uuid(c.id);if(seen.has(id)||typeof c.binding_hash!=='string'||!BINDING.test(c.binding_hash))fail(400,'invalid_capability');seen.add(id);
        return {id,kind:enumValue(c.kind,new Set(['test'])),label:name(c.label),binding_hash:c.binding_hash,verified:true,state:enumValue(c.state||'unknown',STATES),room:c.room==null?null:name(c.room),floor:c.floor==null?null:name(c.floor)}});
      return {controller_id:uuid(b.controller_id),capabilities};
    }
    case 'poll':fields(b,['controller_id']);return {controller_id:uuid(b.controller_id)};
    case 'authorize':fields(b,['controller_id','command_id','lease_id']);return {controller_id:uuid(b.controller_id),command_id:uuid(b.command_id),lease_id:uuid(b.lease_id)};
    case 'ack':fields(b,['controller_id','command_id','lease_id','result']);return {controller_id:uuid(b.controller_id),command_id:uuid(b.command_id),lease_id:uuid(b.lease_id),result:enumValue(b.result,RESULTS)};
    default:fail(400,'invalid_action');
  }
}

// Dependencies are injected to test the actual request boundary without credentials/network.
export function createHandler({verifyOwner,rpc,now=()=>Date.now(),ownerOrigin=ORIGIN}){
  const parsedOrigin=new URL(ownerOrigin);if(parsedOrigin.protocol!=='https:'||parsedOrigin.origin!==ownerOrigin)throw new Error('Exact HTTPS owner origin required');
  const respond=(code,data,origin)=>response(code,data,origin,ownerOrigin);
  return async function handle(req){
    const origin=req.headers.get('origin');
    if(origin&&origin!==ownerOrigin)return respond(403,{error:'origin_denied'},null);
    if(req.method==='OPTIONS')return origin===ownerOrigin?new Response(null,{status:204,headers:webHeaders(origin,ownerOrigin)}):respond(403,{error:'origin_denied'},null);
    if(req.method!=='POST')return respond(405,{error:'method_not_allowed'},origin);
    let bridge=false;
    try{
      const b=await boundedJson(req),action=b.action;
      if(typeof action!=='string')fail(400,'invalid_action');
      if(OWNER.has(action)){
        if(origin!==ownerOrigin)fail(403,'origin_denied');
        const header=req.headers.get('authorization')||'';
        const match=header.match(/^Bearer ([A-Za-z0-9_.-]{1,8192})$/);
        if(!match||req.headers.has('x-sun-bridge-key'))fail(401,'sign_in_required');
        const user=await verifyOwner(match[1]);
        if(!user||user.is_anonymous===true||user.role!=='authenticated'||!UUID.test(user.id||''))fail(401,'sign_in_required');
        // Decode only AFTER the Auth service has verified this exact token.
        const claims=safeClaims(match[1]);
        if(claims.sub!==user.id||claims.role!=='authenticated'||claims.is_anonymous===true||!UUID.test(claims.session_id||'')||
          !Number.isFinite(claims.exp)||claims.exp*1000<=now())fail(401,'sign_in_required');
        const body=ownerArgs(action,b);
        if(action==='pair'){
          const code=generateCode();body.code_hash=await hashToken(code);
          const result=await rpc('sl_sh_owner_v1',{p_owner:user.id,p_session:claims.session_id,p_action:action,p_body:body});
          return respond(200,{pair_code:code,expires_at:result.expires_at},origin);
        }
        const result=await rpc('sl_sh_owner_v1',{p_owner:user.id,p_session:claims.session_id,p_action:action,p_body:body});
        return respond(200,result,origin);
      }
      if(BRIDGE.has(action)){
        bridge=true;
        // No browser may claim or operate as a bridge. No Origin, no user JWT.
        if(origin||req.headers.has('authorization'))fail(403,'bridge_unauthorized');
        const token=req.headers.get('x-sun-bridge-key')||'';
        if(!TOKEN.test(token))fail(401,'bridge_unauthorized');
        const body=bridgeArgs(action,b);if(action==='claim'){const budget=await rpc('sl_sh_claim_budget_v1',{});if(budget?.allowed!==true)fail(429,'pair_rate_limited');body.code_hash=await hashToken(body.pair_code);delete body.pair_code}
        const result=await rpc('sl_sh_bridge_v1',{p_token_hash:await hashToken(token),p_action:action,p_body:body});
        return respond(200,result,null);
      }
      fail(400,'invalid_action');
    }catch(e){
      if(e instanceof Reject)return respond(e.status,{error:e.code},origin);
      if(e?.code==='42501')return respond(bridge?401:403,{error:bridge?'bridge_unauthorized':'action_denied'},origin);
      if(['22023','23505','23514','23502'].includes(e?.code))return respond(409,{error:'request_denied'},origin);
      return respond(503,{error:'backend_unavailable'},origin);
    }
  }
}
