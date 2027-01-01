// Deployment candidate for function sl-smart-home-v1 (verify_jwt=false by
// explicit config: owner JWT is verified below; local bridge uses another credential).
import { createHandler } from "./handler.mjs";

const url=(Deno.env.get("SUPABASE_URL")||"").replace(/\/$/,"");
const anon=Deno.env.get("SUPABASE_ANON_KEY")||"";
const service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
const environment=Deno.env.get("SL_SH_ENVIRONMENT");
const ownerOrigin=Deno.env.get("SL_SH_OWNER_ORIGIN")||"";
const prodProject="https://dodueoapkduhgwtuanrq.supabase.co",prodOrigin="https://oleksandryurevych.github.io";
// Checked-in candidate deliberately cannot run in production or accept production origin.
if(environment!=="test"||url===prodProject||ownerOrigin===prodOrigin||
   !/^https:\/\/[a-z0-9]{20}\.supabase\.co$/i.test(url)||!anon||!service||
   !ownerOrigin.startsWith("https://")||new URL(ownerOrigin).origin!==ownerOrigin)throw new Error("Disposable test project and separate owner origin required; production blocked");
async function verifyOwner(token:string){
  // Official GoTrue user endpoint: verify access token server-side, not local storage or metadata.
  const r=await fetch(url+"/auth/v1/user",{method:"GET",headers:{apikey:anon,Authorization:"Bearer "+token},signal:AbortSignal.timeout(8000)});
  if(!r.ok)return null;
  return await r.json();
}
async function rpc(name:string,args:Record<string,unknown>){
  if(name!=="sl_sh_owner_v1"&&name!=="sl_sh_bridge_v1"&&name!=="sl_sh_claim_budget_v1")throw new Error("RPC not allowed");
  const r=await fetch(url+"/rest/v1/rpc/"+name,{method:"POST",headers:{
    apikey:service,Authorization:"Bearer "+service,"Content-Type":"application/json","Accept":"application/json"},
    body:JSON.stringify(args),signal:AbortSignal.timeout(8000)});
  const value=await r.json().catch(()=>null);
  if(!r.ok)throw Object.assign(new Error("RPC failed"),{code:value?.code||""});
  return value;
}
Deno.serve(createHandler({verifyOwner,rpc,ownerOrigin}));
