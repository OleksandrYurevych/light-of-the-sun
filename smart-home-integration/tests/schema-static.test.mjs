import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const sql=readFileSync(new URL("../backend/schema.sql",import.meta.url),"utf8");
test("migration draft has isolated private tables and service-only RPC grants",()=>{
 for(const table of ["controllers","pairings","capabilities","commands"]){
   assert(sql.includes("create table sl_smart_home."+table));
   assert(sql.includes("alter table sl_smart_home."+table+" enable row level security"));
 }
 assert(sql.includes("revoke all on all tables in schema sl_smart_home from public, anon, authenticated"));
 for(const signature of ["public.sl_sh_owner_v1(uuid,uuid,text,jsonb)","public.sl_sh_bridge_v1(text,text,jsonb)","sl_smart_home.session_valid(uuid,uuid)"]){
   assert(sql.includes("revoke execute on function "+signature+" from public,anon,authenticated"));
   assert(sql.includes("grant execute on function "+signature+" to service_role"));
 }
 assert(sql.includes("kind in ('light','fan','media','test')"));
 assert(sql.includes("where x.id=controller and x.owner_id=p_owner"));
 assert(sql.includes("and x.token_hash=p_token_hash and x.revoked_at is null"));
 assert(sql.includes("and x.claimed_at is null and x.expires_at>now() for update"));
 assert(sql.includes("sl_smart_home.session_valid(p_owner,p_session)"));
 assert(!/alter table (?:auth|public)\./i.test(sql));
});
