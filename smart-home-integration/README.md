# Sun Smart Home — secure local-controller integration (review candidate)

## Current state: not activated

The public Smart Home dashboard is a separate **simulation**. This folder contains an implementation candidate for real equipment, **not a paired or deployed backend**. The integration UI deliberately has `DEPLOYMENT_READY=false`; it displays backend unavailable and leaves all real controls disabled. No controller, sensor, Home Assistant instance, microphone, camera, account credentials, or physical equipment was accessed while building or testing this code. Do not interpret a demo value as a sensor reading.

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

The owner obtains a 144-bit random one-use pairing code, valid five minutes, through their authenticated account. Only its SHA-256 hash is stored. The controller generates its own independent 256-bit credential, transmitted over TLS; only its hash is stored on the server. The plaintext bridge token lives in the owner's private local credential file, never in browser storage, a repository, or chat. No inbound home network ports, remote shell, external device discovery, or third-party account provisioning are required.

Owner actions require a Supabase Auth-verified user access token, a valid matching live session, and owner-to-controller checks in SQL. The Edge Function sets CORS only for the project's exact GitHub Pages origin; bridge actions accept no browser Origin or user bearer token. The database schema is private with explicit RLS on all four tables, no browser role table grants, and service-role-only RPC entrypoints. A private restricted helper checks only Auth session existence/expiry; existing Auth tables and grants are not modified. No account authorization comes from user-editable metadata.

Each controller starts **remote OFF, voice OFF, local processing preferred**. Every capability starts disabled and must be present/recently verified by the bridge, enabled by that owner, and authorized again for each command. A missing device loses approval. A controller can be revoked; queued and leased work is cancelled. Owners may save optional room/floor text labels and notification preferences, but notifications and identity enrollment are not implemented in v1.

Commands are explicit desired actions, never generic toggles: `on/off` for an ordinary, independently checked household light or fan; `pause` for non-safety media playback; `test` for the isolated simulator. Each owner request has a UUID for deduplication; queued commands expire after 30 seconds. Polling issues a one-use lease and the bridge reauthorizes it just before a local action. The local adapter checks expiry again before service invocation. An acknowledged physical command is successful only when the Home Assistant reported state confirms the requested state; that is not independent proof of physical safety or actuation. Lost replies, expiry, refusal or unknown outcomes are **not retried as hardware actions**. Refresh the status before manually issuing another command. Revocation cannot undo a local action already authorized/in flight.

The bridge rejects other entities/domains and checks its locally configured purpose, owner verification flag, and actual HA state before reporting the capability. It does **not** automatically discover or import all HA entities.

### Explicitly unsupported physical actions

No real control of locks, access systems, intrusion/security alarms, smoke/CO alarms (including mute/disable), heat, boiler, warm-floor systems, HVAC, smoke extraction/fire ventilation, building safety ventilation, combustion systems, fire suppression, irrigation/water pumps, animals/hives, cellar equipment, or other safety-critical devices. Generic fan support refers **only** to verified ordinary non-safety household fans (e.g. a desk fan), never building exhaust, ventilation serving combustion, fire systems or climate-control infrastructure. Never configure an unsafe device as an ordinary fan/light.

Future authenticated read-only health telemetry from sensors and independent certified safety systems may be considered separately. No camera streaming, recordings, face templates, biometric storage, cloud enrollment, or remote safety-system actuation exists here. Any future local face/speaker enrollment must be explicit and private, and never substitute for account authentication or high-risk action confirmation. High-risk commands would require an independent device-specific safety review, verified integration, explicit action confirmation and appropriate account step-up authentication (e.g. MFA/passkey); they remain denied in v1. Certified emergency systems must function autonomously.

## Repository files

- `backend/schema.sql`: SQL review candidate; not an applied migration. It creates only the isolated schema and restricted RPC functions.
- `backend/index.ts`, `backend/handler.mjs`: dependency-free Edge candidate. Uses the server's Supabase Auth and service-role environment; verified owner tokens/session IDs or distinct bridge credentials.
- `owner-ui.js`: real-integration panel, entry controls disabled until explicit deployment activation. Separately uses existing LightPoint Auth; does not mutate the simulation state or invoke voice actions.
- `controller/bridge.py`: Python 3.10+ standard-library outbound local bridge.
- `controller/example-ha.json`: **example only**, not verified or bound to any actual equipment. Never use it unreviewed.
- `tests/`: isolated handler, bridge, unactivated UI and static SQL safety checks.

## Deployment boundary — do not deploy blindly

No production schema/function was applied. Before activation an independent reviewer must inspect the SQL, Edge handler, bridge configuration and permission model. The working environment used to author this candidate does not have a local Postgres/Supabase CLI/container runtime. SQL checks here are static, not server integration verification; the request-handler test uses an in-memory RPC fixture, and bridge tests use fake HTTP transports. Run the complete migration and integration suite against a **disposable, isolated Supabase project**, never LightPoint first.

Recommended deployment checklist (developer only):
1. Verify current Supabase CLI and documentation: `supabase --version`, `supabase migration --help`, `supabase functions --help`. Confirm free-tier resource limits; no paid service is required for the code.
2. In a disposable project generate the migration filename using `supabase migration new sl_smart_home_v1` and place the reviewed `backend/schema.sql` contents there. Do not run it against existing production without the review/approval below.
3. Apply in the disposable database. Verify roles `anon` and `authenticated` cannot select the private tables or execute either public RPC. Check the session helper only allows the server role. Test actual owner/session mismatch, anonymous/revoked session, code expiry/replay, wrong token/controller, cross-account access, capability approval/revocation, concurrency and expired/repeated command. Run Supabase DB security/performance advisors. Verify no existing object/grant changed.
4. In the isolated deployment configure only the new Edge function `sl-smart-home-v1` with `verify_jwt=false` (needed for the local bridge credential). Copy `backend/index.ts` and `backend/handler.mjs` into its source folder. This function's own handler verifies the owner JWT using the Auth service and checks its live matching session; the bridge uses a separate high-entropy credential, never the publishable key alone.
5. Edge secrets `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` stay in the deployment environment. Never insert a secret/service-role key in any website or configuration file committed to GitHub. Confirm abuse limits and logs do not record bearer tokens, codes or body secrets. Configure deployment-specific exact origin; no wildcard CORS.
6. Run real integration tests **with simulator only**. Confirm disabled-by-default remote permission, safe capability confirmation, command expiry, revocation, and status accuracy. Review impact, quota and security with the project owner.
7. Only after separate approval, apply the isolated migration and new Edge function to the intended LightPoint project, validate the deployment, then update `owner-ui.js` deployment flag to true and refresh its script cache. Until all steps succeed leave the flag false. Never enable physical remote control globally or automatically.

Official reference docs: [Edge authorization headers](https://supabase.com/docs/guides/functions/auth-headers), [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), [Home Assistant REST API](https://developers.home-assistant.io/docs/api/rest/).

## Future local setup (only after backend is validated and deployed)

**First use the simulator.** From the private local computer/HA host, use Python 3.10+ and the standard library. Keep credential files in a user-private folder outside this repo or any cloud-shared/public directory. For Windows, ensure account-only ACL permissions; on POSIX the file must be mode 0600.

```bash
python controller/bridge.py pair --adapter simulator --credentials /private/path/sun-controller.json
python controller/bridge.py run --credentials /private/path/sun-controller.json
```

Sign in through the Light of the Sun account, create pairing code, and enter it at the secure local terminal prompt (not a shell argument, chat or email). The controller only reports simulator test capabilities. On the website, check status, enable the remote permission and that verified test capability; explicitly click the test button. Confirm acknowledgement. Stop the bridge with Ctrl-C and revoke the controller in the site if no longer needed. Offline state is derived from heartbeat freshness; an offline controller cannot receive a new command.

**Home Assistant option (later, only with compatible personally inspected equipment).**
Install Home Assistant separately on your own network. Use a local HTTPS origin with a trusted certificate; HTTP is accepted solely on loopback if the bridge runs on the same host. Keep HA's token local (the program can prompt without echo; optionally environment variable `SL_HA_TOKEN`). Use only a dedicated account with the minimum permissions possible. Never paste the token into this website or chat. Review the example JSON and replace entity IDs and capability UUIDs with your own manually confirmed ordinary safe light/fan/media entities; never bind HVAC, smoke/exhaust/suppression, safety/fire, heaters, locks, irrigation or cameras. Exact domain, purpose, explicit owner verification and current HA device state are required; no automatic entity scanning.

```bash
python controller/bridge.py pair --adapter home_assistant --credentials /private/path/sun-ha.json
# Set SL_HA_URL to your local HTTPS HA origin if not on loopback.
python controller/bridge.py run --credentials /private/path/sun-ha.json --config /private/path/reviewed-ha-config.json --confirm-safe-hardware
```

Pairing alone does not enable remote control. The authenticated controller reports capabilities it can verify. Check the status, manually permit safe capability and remote access, then use a confirmed web button. Keep account authentication enabled. Voice permission in v1 is only a saved future preference; no real voice execution is implemented. Do not sign up for paid APIs or expose a network port.

## Offline checks

From this folder:
```bash
node --test tests/handler.test.mjs tests/owner-ui.test.mjs tests/schema-static.test.mjs
PYTHONPATH=controller python -m unittest discover -s tests -p 'test_bridge.py'
```

The Edge fixture checks exact CORS origin, Auth user/session checks, owner isolation, hashed one-time expiring pairing codes, wrong controller credential, forbidden kinds/actions, disabled-by-default/explicit authorization, idempotency and revoke-before-execute. Python fixture checks simulator, unsafe local config, mock ordinary HA requests/state confirmation, fire/safety class block, exact fresh lease authorization and no repeated action. UI fixture asserts unactivated controls disabled and no network, mic or camera calls. Static schema test checks private RLS tables and restricted grants. These checks **do not validate a deployed Postgres implementation or live hardware**; complete step 3 above before production.
