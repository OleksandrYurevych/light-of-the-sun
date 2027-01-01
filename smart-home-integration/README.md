# Sun Smart Home — secure local-controller integration (review candidate)

## Current state: not activated

The public Smart Home dashboard is a separate **simulation**. This folder contains an implementation candidate for real equipment, **not a paired or deployed backend**. The checked-in website, Edge entrypoint and bridge independently block production activation. The UI displays backend unavailable and leaves all real controls disabled. Only a separately deployed disposable test origin/project with explicit static deployment configuration can activate the test UI. No controller, sensor, Home Assistant instance, microphone, camera, account credentials, or physical equipment was accessed while building or testing this code. Do not interpret a demo value as a sensor reading.

Existing LightPoint authentication, tables, RLS policies and data are untouched.

## Architecture

```text
User's LightPoint account and explicitly operated browser controls
              | HTTPS; current verified user access token
              v
Supabase Edge Function: sl-smart-home-v1
              | server-only RPC / service role, never exposed in browser
              v
Private sl_smart_home schema: controllers, pairings, capabilities, commands
              ^
              | outbound HTTPS polling with a per-controller credential
              |
Local Python bridge -- explicitly configured local Home Assistant OR simulator
```

The owner obtains a 144-bit random one-use pairing code, valid five minutes, through their authenticated account. Only its SHA-256 hash is stored, and its issuance session must still be live at claim (logout/revocation invalidates the code). A separate committed global test claim budget limits valid-shaped claim attempts; old budget rows and expired owner pairing records are cleaned up. The controller generates its own independent 256-bit credential, transmitted over TLS; only its hash is stored on the server. The credential expires after seven days in this simulator candidate; revoke and re-pair for replacement. No indefinite bearer credential or automated rotation is offered for physical devices. The plaintext bridge token lives in the owner's private local credential file, never in browser storage, a repository, or chat. No inbound home network ports, remote shell, external device discovery, or third-party account provisioning are required.

Owner actions require a Supabase Auth-verified user access token, a valid matching live session, and owner-to-controller checks in SQL. The Edge Function sets CORS only for the explicitly configured disposable test HTTPS owner origin; production shared GitHub Pages origin is blocked; bridge actions accept no browser Origin or user bearer token. The database schema is private with explicit RLS on all four tables, no browser role table grants, and service-role-only RPC entrypoints. A private restricted helper checks only Auth session existence/expiry; existing Auth tables and grants are not modified. No account authorization comes from user-editable metadata.

Each controller starts **remote OFF, voice OFF, local processing preferred**. Every capability starts disabled and must be present/recently verified by the bridge, enabled by that owner, and authorized again for each command. Its opaque binding hash derives locally from adapter, entity, approved purpose, origin and a distinct manually assigned binding UUID (simulator uses its own UUID). The command is bound to the hash. A remap/kind change clears approval and notification settings and cancels queued/leased commands; authorization and bridge both reject a stale binding. Owner status returns the opaque binding hash, and approval or command requests must echo the exact current snapshot hash. SQL compares it under controller/capability lock to reject stale UI even if another session has re-approved the remapped device; refresh before new approval. Human operators must assign a new binding UUID after any physical entity replacement, even if the HA entity ID persists; v1 does not claim to prove physical identity. A missing device loses approval. A controller can be revoked; queued and leased work is cancelled. Owners may save optional room/floor text labels and notification preferences, but notifications and identity enrollment are not implemented in v1.

**Simulator-only execution in checked-in v1:** the only enabled command is `test` for the isolated simulator. The candidate adapter implements `on/off` for an ordinary, independently checked household light or fan and `pause` for non-safety media playback, but real HA registration, heartbeat and actuation are denied by the Edge/SQL staging path, and hardware control is disabled in the owner UI and local bridge. No real hardware can be activated merely by changing the deployment flag or clicking a setting. Each owner request has a UUID for deduplication; queued commands expire after 30 seconds. Polling issues a one-use lease and the bridge reauthorizes it just before a local action. The local adapter checks expiry again before service invocation. An acknowledged physical command is successful only when the Home Assistant reported state confirms the requested state; that is not independent proof of physical safety or actuation. Expiry after a command is already authorized, or revocation/remap of an in-flight command, is recorded as `outcome_unknown`, not expired-without-execution. Lost replies, expiry, refusal or unknown outcomes are **not retried as hardware actions**. Refresh the status before manually issuing another command. Revocation cannot undo a local action already authorized/in flight.

The bridge rejects other entities/domains and checks its locally configured purpose, owner verification flag, and actual HA state before reporting the capability. It does **not** automatically discover or import all HA entities.

### Explicitly unsupported physical actions

No real control of locks, access systems, intrusion/security alarms, smoke/CO alarms (including mute/disable), heat, boiler, warm-floor systems, HVAC, smoke extraction/fire ventilation, building safety ventilation, combustion systems, fire suppression, irrigation/water pumps, animals/hives, cellar equipment, or other safety-critical devices. Generic fan support refers **only** to verified ordinary non-safety household fans (e.g. a desk fan), never building exhaust, ventilation serving combustion, fire systems or climate-control infrastructure. Never configure an unsafe device as an ordinary fan/light.

Future authenticated read-only health telemetry from sensors and independent certified safety systems may be considered separately. No camera streaming, recordings, face templates, biometric storage, cloud enrollment, or remote safety-system actuation exists here. Any future local face/speaker enrollment must be explicit and private, and never substitute for account authentication or high-risk action confirmation. High-risk commands would require an independent device-specific safety review, verified integration, explicit action confirmation and appropriate account step-up authentication (e.g. MFA/passkey); they remain denied in v1. Certified emergency systems must function autonomously.

## Repository files

- `backend/schema.sql`: SQL review candidate; not an applied migration. It creates only the isolated schema and restricted RPC functions.
- `backend/index.ts`, `backend/handler.mjs`: dependency-free Edge candidate. Uses the server's Supabase Auth and service-role environment; verified owner tokens/session IDs or distinct bridge credentials.
- `owner-ui.js` and `deployment-config.example.js`: real-integration panel and example static test configuration. Committed production stays disabled; only an explicitly selected disposable project on a separate HTTPS origin can activate test account controls. Separately uses existing LightPoint Auth; does not mutate the simulation state or invoke voice actions.
- `controller/bridge.py`: Python 3.10+ standard-library outbound local bridge.
- `controller/example-ha.json`: **example only**, not verified or bound to any actual equipment. Never use it unreviewed.
- `tests/`: isolated handler, bridge, unactivated UI and static SQL safety checks.

## Deployment boundary — do not deploy blindly

No production schema/function was applied. Before activation an independent reviewer must inspect the SQL, Edge handler, bridge configuration and permission model. The working environment used to author this candidate does not have a local Postgres/Supabase CLI/container runtime. SQL checks here are static, not server integration verification; the request-handler test uses an in-memory RPC fixture, and bridge tests use fake HTTP transports. Run the complete migration and integration suite against a **disposable, isolated Supabase project**, never LightPoint first.

Recommended deployment checklist (developer only):
1. Verify current Supabase CLI and documentation: `supabase --version`, `supabase migration --help`, `supabase functions --help`. Confirm free-tier resource limits; no paid service is required for the code.
2. In a disposable project (not the known LightPoint production project) generate the migration filename using `supabase migration new sl_smart_home_v1` and place the reviewed `backend/schema.sql` contents there. Do not run it against existing production without the review/approval below.
3. Apply in the disposable database. Verify roles `anon` and `authenticated` cannot select the private tables or execute either public RPC. Check the session helper only allows the server role. Test actual owner/session mismatch, anonymous/revoked session, code expiry/replay, wrong token/controller, cross-account access, capability approval/revocation, concurrency and expired/repeated command. Run Supabase DB security/performance advisors. Verify no existing object/grant changed.
4. In the isolated deployment configure only the new Edge function `sl-smart-home-v1` with `verify_jwt=false` (needed for the local bridge credential). Copy `backend/index.ts` and `backend/handler.mjs` into its source folder. This function's own handler verifies the owner JWT using the Auth service and checks its live matching session; the bridge uses a separate high-entropy credential, never the publishable key alone.
5. Edge secrets `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` stay in the deployment environment. Set `SL_SH_ENVIRONMENT=test` and `SL_SH_OWNER_ORIGIN` to a dedicated exact HTTPS test origin, not the production GitHub Pages origin. Production URL and origin are rejected by the entrypoint. Never insert a secret/service-role key in any website or configuration file committed to GitHub. Confirm platform ingress/IP abuse limits, retention and logs (no bearer tokens, codes or secret bodies); the DB global claim budget alone is not a complete abuse defense. No wildcard CORS.
6. On the separate HTTPS test origin, copy `deployment-config.example.js` to the site's dedicated config script, fill the disposable project URL and its *publishable* key, set the exact test owner origin, and explicitly set `ready:true` after validating the disposable backend. Load the config script before `owner-ui.js`. The owner UI refuses production origin/project even if config says ready; do not override via query parameters or local storage. Use test accounts and simulator only.
7. Before any production proposal, require an independent review of actual Postgres/RLS/concurrency, Auth/revocation, tenant isolation, secret management, token TTL/rotation, log redaction, abuse limits and CSP/dependency integrity. All public projects currently share one GitHub Pages origin: Origin is not a per-page authorization boundary and any same-origin XSS could steal an owner token. Prefer a dedicated HTTPS origin with strict CSP, integrity-reviewed vendored dependencies and separate auth/session design before real remote control. Require explicit owner approval, non-safety local entity/automation audit (including HA token's actual scope; no linked fire/security/heat automations), then a new reviewed release to activate production. Current release cannot activate production or real HA commands merely by changing config.

Official reference docs: [Edge authorization headers](https://supabase.com/docs/guides/functions/auth-headers), [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), [Home Assistant REST API](https://developers.home-assistant.io/docs/api/rest/).

## Future local setup (only after backend is validated and deployed)

**First use the simulator.** From the private local computer/HA host, use Python 3.10+ and the standard library. Keep credential files in a user-private folder outside this repo or any cloud-shared/public directory. For Windows, ensure account-only ACL permissions; on POSIX the file must be mode 0600.

```bash
export SL_SH_PUBLISHABLE_KEY='YOUR_DISPOSABLE_PROJECT_PUBLISHABLE_KEY'
python controller/bridge.py pair --environment test --project-url https://abcdefghijklmnopqrst.supabase.co --adapter simulator --credentials /private/path/sun-controller.json
python controller/bridge.py run --credentials /private/path/sun-controller.json
```

Sign in through the Light of the Sun account, create pairing code, and enter it at the secure local terminal prompt (not a shell argument, chat or email). The controller only reports simulator test capabilities. On the website, check status, enable the remote permission and that verified test capability; explicitly click the test button. Confirm acknowledgement. Stop the bridge with Ctrl-C and revoke the controller in the site if no longer needed. Offline state is derived from heartbeat freshness; an offline controller cannot receive a new command.

**Home Assistant option: source skeleton only; physical execution is disabled in v1.** An independently reviewed future release must enable the server and controller gates after verifying dedicated non-safety entities, HA token scope and automations. The candidate bridge checks only manually configured light, ordinary household fan and media entities, confirms current entity state and rejects safety-related device classifications. It never discovers/controls locks, safety ventilation, heaters, pumps, fire/smoke or cameras. The local HA endpoint must be HTTPS with trusted certificate (HTTP allowed only for loopback). The candidate example includes a separate unique `binding_id` that must change on hardware replacement; the backend automatically clears approval when the opaque binding changes. The HA token stays in the local terminal/environment, never website or chat. Do not attempt HA registration or actuation with this release.

## Offline checks

From this folder:
```bash
node --test tests/handler.test.mjs tests/owner-ui.test.mjs tests/schema-static.test.mjs
PYTHONPATH=controller python -m unittest discover -s tests -p 'test_bridge.py'
```

The Edge fixture checks exact disposable CORS origin, Auth user/session checks, owner isolation, hashed one-time expiring pairing codes, issuance-session logout, claim throttle, wrong controller/expired credential, forbidden kinds/actions, immutable binding/remap reapproval, simulator-only authorization, idempotency and revoke-before-execute. Python fixture checks simulator, explicit test-only endpoint, unsafe local config, mock ordinary HA requests/state confirmation, real-adapter default block, binding mismatch/remap, fire/safety class block, exact fresh lease authorization and no repeated action. UI fixtures assert production activation refused, disabled unactivated controls and an isolated test setup with no calls until owner action. Static schema test checks private RLS tables and restricted grants. These checks **do not validate a deployed Postgres implementation or live hardware**; complete step 3 above before production.
