-- REVIEW CANDIDATE: apply only to a disposable Supabase project first.
-- Isolated schema. No changes to existing LightPoint tables, policies, or auth.
begin;
create schema sl_smart_home;
revoke all on schema sl_smart_home from public, anon, authenticated;
grant usage on schema sl_smart_home to service_role;

create table sl_smart_home.controllers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  adapter text not null check (adapter in ('simulator','home_assistant')),
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  remote_enabled boolean not null default false,
  voice_enabled boolean not null default false,
  local_processing boolean not null default true,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz,
  revoked_at timestamptz
);
create index sl_sh_controller_owner on sl_smart_home.controllers(owner_id,created_at);
create table sl_smart_home.pairings (
  code_hash text primary key check (code_hash ~ '^[0-9a-f]{64}$'),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  claimed_at timestamptz,
  controller_id uuid references sl_smart_home.controllers(id) on delete set null
);
create index sl_sh_pair_owner_time on sl_smart_home.pairings(owner_id,created_at);
create table sl_smart_home.capabilities (
  controller_id uuid not null references sl_smart_home.controllers(id) on delete cascade,
  id uuid not null, -- stable UUID from the bridge's manually configured allowlist
  kind text not null check (kind in ('light','fan','media','test')),
  label text not null check (char_length(label) between 1 and 80),
  room text check (room is null or char_length(room) between 1 and 80),
  floor text check (floor is null or char_length(floor) between 1 and 80),
  present boolean not null default false,
  enabled boolean not null default false,
  notify boolean not null default false, -- subscription preference only; no delivery service
  state text not null default 'unknown' check (state in ('on','off','paused','idle','ready','unknown')),
  last_seen_at timestamptz,
  primary key(controller_id,id)
);
create table sl_smart_home.commands (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  controller_id uuid not null,
  capability_id uuid not null,
  request_id uuid not null,
  operation text not null check (operation in ('on','off','pause','test')),
  status text not null default 'queued' check (status in ('queued','leased','executing','succeeded','failed','expired','cancelled')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  lease_id uuid,
  lease_until timestamptz,
  finished_at timestamptz,
  result text check (result in ('ok','device_unavailable','adapter_error','rejected','timeout')),
  unique(owner_id,request_id),
  foreign key(controller_id,capability_id) references sl_smart_home.capabilities(controller_id,id) on delete cascade
);
create index sl_sh_cmd_poll on sl_smart_home.commands(controller_id,status,created_at);
create index sl_sh_cmd_owner on sl_smart_home.commands(owner_id,created_at desc);
alter table sl_smart_home.controllers enable row level security;
alter table sl_smart_home.pairings enable row level security;
alter table sl_smart_home.capabilities enable row level security;
alter table sl_smart_home.commands enable row level security;
revoke all on all tables in schema sl_smart_home from public, anon, authenticated;
grant select,insert,update on all tables in schema sl_smart_home to service_role;

-- This one private definer reads only session existence; it does not modify Auth.
-- Callable exclusively by the server role, never a browser role.
create function sl_smart_home.session_valid(p_owner uuid,p_session uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists(select 1 from auth.sessions s
    where s.id=p_session and s.user_id=p_owner
      and (s.not_after is null or s.not_after>now()));
$$;
revoke execute on function sl_smart_home.session_valid(uuid,uuid) from public,anon,authenticated;
grant execute on function sl_smart_home.session_valid(uuid,uuid) to service_role;

create function sl_smart_home.operation_allowed(kind text, op text, adapter text)
returns boolean language sql immutable security invoker set search_path=''
as $$
  select case
    when adapter='simulator' then kind='test' and op='test'
    when adapter='home_assistant' then (
      (kind in ('light','fan') and op in ('on','off')) or (kind='media' and op='pause'))
    else false end;
$$;
revoke execute on function sl_smart_home.operation_allowed(text,text,text) from public,anon,authenticated;
grant execute on function sl_smart_home.operation_allowed(text,text,text) to service_role;

-- Owner entrypoint is invoker; only edge runtime's service role can execute.
-- Owner and session are verified by edge Auth before RPC and checked here again.
create function public.sl_sh_owner_v1(p_owner uuid,p_session uuid,p_action text,p_body jsonb)
returns jsonb language plpgsql security invoker set search_path=''
as $$
declare
  c sl_smart_home.controllers%rowtype; k sl_smart_home.capabilities%rowtype;
  cmd sl_smart_home.commands%rowtype; pair_exp timestamptz; controller uuid;
  cap uuid; req uuid; op text; out_json jsonb; want boolean;
begin
  if p_owner is null or p_session is null or not sl_smart_home.session_valid(p_owner,p_session) then
    raise exception 'unauthorized' using errcode='42501';
  end if;
  if p_action='status' then
    select coalesce(jsonb_agg(jsonb_build_object(
      'id',x.id,'name',x.name,'adapter',x.adapter,
      'online',coalesce(x.last_seen_at>now()-interval '40 seconds',false),
      'last_seen_at',x.last_seen_at,'remote_enabled',x.remote_enabled,
      'voice_enabled',x.voice_enabled,'local_processing',x.local_processing,
      'capabilities',(select coalesce(jsonb_agg(jsonb_build_object('id',y.id,'kind',y.kind,'label',y.label,
        'room',y.room,'floor',y.floor,'present',y.present,'enabled',y.enabled,'notify',y.notify,'state',case when y.present and x.last_seen_at>now()-interval '40 seconds' then y.state else 'unknown' end)
        order by y.kind,y.label), '[]'::jsonb)
        from sl_smart_home.capabilities y where y.controller_id=x.id)
      ) order by x.created_at), '[]'::jsonb) into out_json
      from sl_smart_home.controllers x where x.owner_id=p_owner and x.revoked_at is null;
    return jsonb_build_object('backend','ready','controllers',out_json,'commands',
      (select coalesce(jsonb_agg(to_jsonb(z) order by z.created_at desc),'[]'::jsonb) from
        (select a.id,a.controller_id,a.capability_id,a.operation,
          case when a.expires_at<=now() and a.status in ('queued','leased') then 'expired'
               when a.expires_at<now()-interval '60 seconds' and a.status='executing' then 'expired'
               else a.status end as status,a.created_at,a.finished_at,a.result
         from sl_smart_home.commands a where a.owner_id=p_owner order by a.created_at desc limit 20) z));
  elsif p_action='pair' then
    perform pg_advisory_xact_lock(hashtextextended(p_owner::text,0));
    if (select count(*) from sl_smart_home.controllers x where x.owner_id=p_owner and x.revoked_at is null)>=8
       or (select count(*) from sl_smart_home.pairings x where x.owner_id=p_owner and x.created_at>now()-interval '1 hour')>=6 then
      raise exception 'pair_limit' using errcode='22023';
    end if;
    if coalesce(p_body->>'code_hash','') !~ '^[0-9a-f]{64}$' then raise exception 'invalid_pair' using errcode='22023'; end if;
    pair_exp:=now()+interval '5 minutes';
    insert into sl_smart_home.pairings(code_hash,owner_id,name,expires_at)
    values(p_body->>'code_hash',p_owner,btrim(p_body->>'name'),pair_exp);
    return jsonb_build_object('expires_at',pair_exp);
  end if;

  controller:=(p_body->>'controller_id')::uuid;
  select * into c from sl_smart_home.controllers x where x.id=controller and x.owner_id=p_owner and x.revoked_at is null for update;
  if not found then raise exception 'not_found' using errcode='42501'; end if;
  if p_action='revoke' then
    update sl_smart_home.controllers set revoked_at=now(),remote_enabled=false,voice_enabled=false where id=c.id;
    update sl_smart_home.capabilities set enabled=false,present=false where controller_id=c.id;
    update sl_smart_home.commands set status='cancelled',finished_at=now() where controller_id=c.id and status in ('queued','leased');
    return jsonb_build_object('revoked',true);
  elsif p_action='settings' then
    if jsonb_typeof(p_body->'remote_enabled') is distinct from 'boolean' or jsonb_typeof(p_body->'voice_enabled') is distinct from 'boolean'
       or jsonb_typeof(p_body->'local_processing') is distinct from 'boolean' then raise exception 'invalid_settings' using errcode='22023'; end if;
    want:=(p_body->>'remote_enabled')::boolean;
    if want and (c.last_seen_at is null or c.last_seen_at<=now()-interval '40 seconds') then
      raise exception 'controller_offline' using errcode='22023';
    end if;
    update sl_smart_home.controllers set remote_enabled=want,voice_enabled=(p_body->>'voice_enabled')::boolean,
      local_processing=(p_body->>'local_processing')::boolean where id=c.id;
    if not want then update sl_smart_home.commands set status='cancelled',finished_at=now() where controller_id=c.id and status in ('queued','leased'); end if;
    return jsonb_build_object('updated',true);
  end if;

  cap:=(p_body->>'capability_id')::uuid;
  select * into k from sl_smart_home.capabilities y where y.controller_id=c.id and y.id=cap for update;
  if not found then raise exception 'not_found' using errcode='42501'; end if;
  if p_action='capability' then
    if jsonb_typeof(p_body->'enabled') is distinct from 'boolean' or jsonb_typeof(p_body->'notify') is distinct from 'boolean' then raise exception 'invalid_settings' using errcode='22023'; end if;
    want:=(p_body->>'enabled')::boolean;
    if want and (not k.present or c.last_seen_at is null or c.last_seen_at<=now()-interval '40 seconds') then
      raise exception 'capability_unverified' using errcode='22023';
    end if;
    update sl_smart_home.capabilities set enabled=want,notify=(p_body->>'notify')::boolean where controller_id=c.id and id=cap;
    if not want then update sl_smart_home.commands set status='cancelled',finished_at=now() where controller_id=c.id and capability_id=cap and status in ('queued','leased'); end if;
    return jsonb_build_object('updated',true);
  elsif p_action='command' then
    req:=(p_body->>'request_id')::uuid;op:=p_body->>'operation';
    if p_body ? 'source' and p_body->>'source'<>'manual' then raise exception 'voice_command_not_enabled_in_v1' using errcode='22023'; end if;
    select * into cmd from sl_smart_home.commands a where a.owner_id=p_owner and a.request_id=req;
    if found then
      if cmd.controller_id<>c.id or cmd.capability_id<>cap or cmd.operation<>op then raise exception 'request_conflict' using errcode='22023'; end if;
      return jsonb_build_object('id',cmd.id,'status',cmd.status,'expires_at',cmd.expires_at);
    end if;
    if not c.remote_enabled or not k.enabled or not k.present or c.last_seen_at is null or c.last_seen_at<=now()-interval '40 seconds'
       or not coalesce(sl_smart_home.operation_allowed(k.kind,op,c.adapter),false) then
      raise exception 'command_denied' using errcode='42501';
    end if;
    if (select count(*) from sl_smart_home.commands a where a.owner_id=p_owner and a.created_at>now()-interval '1 minute')>=30 then
      raise exception 'command_limit' using errcode='22023';
    end if;
    insert into sl_smart_home.commands(owner_id,controller_id,capability_id,request_id,operation,expires_at)
    values(p_owner,c.id,cap,req,op,now()+interval '30 seconds') returning * into cmd;
    return jsonb_build_object('id',cmd.id,'status','queued','expires_at',cmd.expires_at);
  end if;
  raise exception 'invalid_action' using errcode='22023';
end;
$$;
revoke execute on function public.sl_sh_owner_v1(uuid,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.sl_sh_owner_v1(uuid,uuid,text,jsonb) to service_role;

-- Bridge entrypoint: service-only, token hash checked on every request.
create function public.sl_sh_bridge_v1(p_token_hash text,p_action text,p_body jsonb)
returns jsonb language plpgsql security invoker set search_path=''
as $$
declare
  pairing sl_smart_home.pairings%rowtype; c sl_smart_home.controllers%rowtype;
  cmd sl_smart_home.commands%rowtype; k sl_smart_home.capabilities%rowtype;
  item jsonb; ids uuid[]:='{}'; capability uuid; kind_value text;
  operation_ok boolean;
begin
  if coalesce(p_token_hash,'') !~ '^[0-9a-f]{64}$' then raise exception 'unauthorized' using errcode='42501'; end if;
  if p_action='claim' then
    -- Lock the code before consumption so parallel claims cannot both succeed.
    select * into pairing from sl_smart_home.pairings x where x.code_hash=p_body->>'code_hash'
      and x.claimed_at is null and x.expires_at>now() for update;
    if not found then raise exception 'unauthorized' using errcode='42501'; end if;
    perform pg_advisory_xact_lock(hashtextextended(pairing.owner_id::text,0));
    if (select count(*) from sl_smart_home.controllers x where x.owner_id=pairing.owner_id and x.revoked_at is null)>=8 then raise exception 'pair_limit' using errcode='22023'; end if;
    insert into sl_smart_home.controllers(owner_id,name,adapter,token_hash)
      values(pairing.owner_id,pairing.name,p_body->>'adapter',p_token_hash) returning * into c;
    update sl_smart_home.pairings set claimed_at=now(),controller_id=c.id where code_hash=pairing.code_hash;
    return jsonb_build_object('controller_id',c.id,'adapter',c.adapter,'remote_enabled',false);
  end if;

  select * into c from sl_smart_home.controllers x
    where x.id=(p_body->>'controller_id')::uuid and x.token_hash=p_token_hash and x.revoked_at is null for update;
  if not found then raise exception 'unauthorized' using errcode='42501'; end if;

  if p_action='heartbeat' then
    if jsonb_typeof(p_body->'capabilities') is distinct from 'array' or jsonb_array_length(p_body->'capabilities')>50 then raise exception 'invalid_capabilities' using errcode='22023'; end if;
    for item in select value from jsonb_array_elements(p_body->'capabilities') loop
      capability:=(item->>'id')::uuid;kind_value:=item->>'kind';
      if capability=any(ids) or jsonb_typeof(item->'verified') is distinct from 'boolean' or item->>'verified'<>'true'
       or not ((c.adapter='simulator' and kind_value='test') or (c.adapter='home_assistant' and kind_value in ('light','fan','media'))) then raise exception 'invalid_capabilities' using errcode='22023'; end if;
      ids:=array_append(ids,capability);
      select * into k from sl_smart_home.capabilities where controller_id=c.id and id=capability;
      if found and k.kind<>kind_value then raise exception 'capability_kind_changed' using errcode='22023'; end if;
      insert into sl_smart_home.capabilities(controller_id,id,kind,label,room,floor,present,state,last_seen_at)
      values(c.id,capability,kind_value,btrim(item->>'label'),nullif(btrim(item->>'room'),''),nullif(btrim(item->>'floor'),''),true,coalesce(item->>'state','unknown'),now())
      on conflict(controller_id,id) do update set label=excluded.label,room=excluded.room,floor=excluded.floor,present=true,state=excluded.state,last_seen_at=excluded.last_seen_at;
    end loop;
    update sl_smart_home.capabilities set present=false,enabled=false,state='unknown' where controller_id=c.id and not(id=any(ids));
    update sl_smart_home.controllers set last_seen_at=now() where id=c.id;
    update sl_smart_home.commands a set status='cancelled',finished_at=now() where a.controller_id=c.id and a.status in ('queued','leased')
      and not exists(select 1 from sl_smart_home.capabilities y where y.controller_id=c.id and y.id=a.capability_id and y.present and y.enabled);
    return jsonb_build_object('ok',true,'remote_enabled',c.remote_enabled);
  end if;
  update sl_smart_home.commands set status='expired',finished_at=now() where controller_id=c.id and
    ((status in ('queued','leased') and expires_at<=now()) or (status='leased' and lease_until<=now()) or (status='executing' and expires_at<now()-interval '60 seconds'));

  if p_action='poll' then
    if not c.remote_enabled or c.last_seen_at is null or c.last_seen_at<=now()-interval '40 seconds' then return jsonb_build_object('command',null); end if;
    select a.* into cmd from sl_smart_home.commands a join sl_smart_home.capabilities y on y.controller_id=a.controller_id and y.id=a.capability_id
      where a.controller_id=c.id and a.owner_id=c.owner_id and a.status='queued' and a.expires_at>now()
      and y.enabled and y.present and sl_smart_home.operation_allowed(y.kind,a.operation,c.adapter)
      order by a.created_at limit 1 for update of a skip locked;
    if not found then return jsonb_build_object('command',null); end if;
    update sl_smart_home.commands set status='leased',lease_id=gen_random_uuid(),lease_until=least(expires_at,now()+interval '10 seconds')
       where id=cmd.id returning * into cmd;
    return jsonb_build_object('command',jsonb_build_object('id',cmd.id,'capability_id',cmd.capability_id,'operation',cmd.operation,
      'lease_id',cmd.lease_id,'expires_at',cmd.lease_until));
  elsif p_action='authorize' then
    select * into cmd from sl_smart_home.commands a where a.id=(p_body->>'command_id')::uuid and a.controller_id=c.id
      and a.owner_id=c.owner_id and a.lease_id=(p_body->>'lease_id')::uuid and a.status='leased' and a.lease_until>now() and a.expires_at>now() for update;
    if not found then raise exception 'command_denied' using errcode='42501'; end if;
    select * into k from sl_smart_home.capabilities y where y.controller_id=c.id and y.id=cmd.capability_id;
    if not found or not c.remote_enabled or not k.enabled or not k.present or c.last_seen_at is null or c.last_seen_at<=now()-interval '40 seconds'
      or not coalesce(sl_smart_home.operation_allowed(k.kind,cmd.operation,c.adapter),false) then raise exception 'command_denied' using errcode='42501'; end if;
    update sl_smart_home.commands set status='executing' where id=cmd.id;
    return jsonb_build_object('authorized',true,'command_id',cmd.id,'capability_id',cmd.capability_id,'operation',cmd.operation,'expires_at',cmd.lease_until);
  elsif p_action='ack' then
    select * into cmd from sl_smart_home.commands a where a.id=(p_body->>'command_id')::uuid and a.controller_id=c.id
       and a.owner_id=c.owner_id and a.lease_id=(p_body->>'lease_id')::uuid and a.status='executing' for update;
    if not found then raise exception 'command_denied' using errcode='42501'; end if;
    if p_body->>'result' not in ('ok','device_unavailable','adapter_error','rejected','timeout') then raise exception 'invalid_result' using errcode='22023'; end if;
    update sl_smart_home.commands set status=case when p_body->>'result'='ok' then 'succeeded' else 'failed' end,
      result=p_body->>'result',finished_at=now() where id=cmd.id;
    return jsonb_build_object('ok',true);
  end if;
  raise exception 'invalid_action' using errcode='22023';
end;
$$;
revoke execute on function public.sl_sh_bridge_v1(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.sl_sh_bridge_v1(text,text,jsonb) to service_role;
commit;
