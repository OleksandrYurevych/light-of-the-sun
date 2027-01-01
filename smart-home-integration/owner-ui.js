/* Real-controller integration surface; demo dashboard is completely independent.
 * The committed production deployment cannot activate. A separate disposable HTTPS test origin may use explicit deployment config. */
(()=>{'use strict';
 if(window.SLSmartHomeIntegration)return;
 const PROD='https://dodueoapkduhgwtuanrq.supabase.co',PROD_ORIGIN='https://oleksandryurevych.github.io';
 const cfg=window.SLSmartHomeDeployment||{};
 // No localStorage, location query or runtime override on production. Only an explicitly
 // configured, separate disposable project and test HTTPS origin may activate.
 const DEPLOYMENT_READY=cfg.environment==='test'&&cfg.ready===true&&typeof location!=='undefined'&&location.protocol==='https:'&&location.origin!==PROD_ORIGIN&&cfg.ownerOrigin===location.origin&&typeof cfg.projectUrl==='string'&&/^https:\/\/[a-z0-9]{20}\.supabase\.co$/i.test(cfg.projectUrl)&&cfg.projectUrl!==PROD&&typeof cfg.publishableKey==='string'&&/^sb_publishable_[A-Za-z0-9_-]{16,150}$/.test(cfg.publishableKey);
 const PROJECT=DEPLOYMENT_READY?cfg.projectUrl:PROD;
 const API=PROJECT+'/functions/v1/sl-smart-home-v1';
 const PUB=DEPLOYMENT_READY?cfg.publishableKey:'';
 const SIGNIN=DEPLOYMENT_READY?location.origin+'/':PROD_ORIGIN+'/light-of-the-sun/';
 const words={...window.SLSmartHomeOwnerLocalesA,...window.SLSmartHomeOwnerLocalesB,
  en:{heading:'Real device connection',demo:'The dashboard above is a simulation. No physical device is connected or controlled by the site. This version only permits a separate disposable-project simulator after review; physical Home Assistant is disabled.',unavailable:'Backend not activated · physical controls disabled',unpaired:'No paired controller',connected:'Controller online',offline:'Controller offline',check:'Check connection',signin:'Open Light of the Sun account to sign in',auth:'Sign in to the project account, then check again.',device:'Controller name',pair:'Create one-time pairing code',pairNote:'Copy the code into your local controller terminal. Never share it with another person. Expires in 5 minutes.',guide:'Local controller setup and safety guide',remote:'Allow remote control (safe verified household devices only)',voice:'Allow future voice commands (preference only; v1 does not dispatch voice)',local:'Prefer local recognition/processing (planned; no biometric data collected)',apply:'Save permissions',revoke:'Revoke controller',revokeAsk:'Revoke this controller and cancel pending commands?',enable:'Enable this capability',notify:'Subscribe to status (preference only; no alerts sent yet)',on:'On',off:'Off',pause:'Pause',test:'Run simulator test',confirm:'Send this explicit command to your verified device?',sent:'Command queued; refresh for acknowledgement.',state:'Reported state',room:'Room',floor:'Floor',unsupported:'Fire suppression, smoke-alarm mute/disable, security, locks, heaters, boilers, floor heating, HVAC and safety/combustion ventilation are not controllable here. Certified independent systems must stay independent.',biometric:'Future face/speaker recognition is optional local-only enrollment, not account authentication. No image, voice recording or face template is collected here.',error:'Connection unavailable. Action not confirmed; refresh status before retrying.',wait:'Checking…',saved:'Permissions updated.',verified:'Reported by local bridge; not proof of physical safety.',commands:'Recent commands',expired:'Pairing code expired.',backend:'Connection backend',controller:'Controller',capability:'Capability',outcomeUnknown:'Outcome unknown — check state, do not repeat automatically',simulator:'Simulator',unknown:'Unknown'},
  uk:{heading:'Підключення реального обладнання',demo:'Панель вище є симуляцією. Сайт не підключений до фізичних пристроїв і не керує ними. Ця версія дозволяє лише симулятор окремого тестового проєкту після перевірки; реальне керування Home Assistant заблоковано.',unavailable:'Сервер інтеграції ще не активовано · реальні кнопки заблоковані',unpaired:'Контролер не підключено',connected:'Контролер онлайн',offline:'Контролер офлайн',check:'Перевірити підключення',signin:'Увійти в акаунт «Світло Сонця»',auth:'Увійдіть в акаунт проєкту, а потім повторіть перевірку.',device:'Назва контролера',pair:'Створити одноразовий код підключення',pairNote:'Введіть код у терміналі локального контролера. Не передавайте його іншим. Дійсний 5 хвилин.',guide:'Інструкція підключення та безпеки',remote:'Дозволити віддалене керування (лише перевірені безпечні побутові пристрої)',voice:'Дозволити майбутні голосові команди (налаштування; v1 не надсилає голосові команди)',local:'Надавати перевагу локальному розпізнаванню (план; біометрія не збирається)',apply:'Зберегти дозволи',revoke:'Відключити контролер',revokeAsk:'Відключити контролер і скасувати очікувані команди?',enable:'Дозволити цю можливість',notify:'Підписка на стан (налаштування; сповіщення ще не надсилаються)',on:'Увімкнути',off:'Вимкнути',pause:'Пауза',test:'Тест симулятора',confirm:'Надіслати цю явну команду вашому перевіреному пристрою?',sent:'Команду поставлено в чергу; оновіть стан для підтвердження.',state:'Повідомлений стан',room:'Кімната',floor:'Поверх',unsupported:'Пожежогасіння, вимкнення чи приглушення датчиків диму, охорона, замки, обігрівачі, бойлери, тепла підлога, HVAC і пожежна/димова або пов’язана з горінням вентиляція тут заблоковані. Сертифіковані системи безпеки мають діяти незалежно.',biometric:'Майбутнє розпізнавання обличчя/голосу — лише добровільне локальне навчання, не автентифікація акаунта. Фото, голосові записи й шаблони обличчя тут не збираються.',error:'Підключення недоступне. Дію не підтверджено; оновіть стан перед повтором.',wait:'Перевіряємо…',saved:'Дозволи оновлено.',verified:'Стан від локального контролера; не гарантія фізичної безпеки.',commands:'Останні команди',expired:'Код підключення прострочено.',backend:'Сервер підключення',controller:'Контролер',capability:'Можливість',outcomeUnknown:'Результат невідомий — перевірте стан, не повторюйте автоматично',simulator:'Симулятор',unknown:'Невідомо'},
  ru:{heading:'Подключение реального оборудования',demo:'Панель выше — симуляция. Физические устройства не подключены и не управляются сайтом. Эта версия допускает только симулятор отдельного тестового проекта после проверки; реальное управление Home Assistant заблокировано.',unavailable:'Сервер интеграции ещё не активирован · реальные кнопки заблокированы',unpaired:'Контроллер не подключён',connected:'Контроллер онлайн',offline:'Контроллер офлайн',check:'Проверить подключение',signin:'Войти в аккаунт «Свет Солнца»',auth:'Войдите в аккаунт проекта и повторите проверку.',device:'Имя контроллера',pair:'Создать одноразовый код подключения',pairNote:'Введите код в терминале локального контроллера. Не передавайте его другим. Действует 5 минут.',guide:'Инструкция по подключению и безопасности',remote:'Разрешить удалённое управление (только проверенные безопасные бытовые устройства)',voice:'Разрешить будущие голосовые команды (настройка; v1 не отправляет голосовые команды)',local:'Предпочитать локальное распознавание (план; биометрия не собирается)',apply:'Сохранить разрешения',revoke:'Отключить контроллер',revokeAsk:'Отключить контроллер и отменить ожидающие команды?',enable:'Разрешить эту возможность',notify:'Подписка на состояние (настройка; уведомления ещё не отправляются)',on:'Включить',off:'Выключить',pause:'Пауза',test:'Тест симулятора',confirm:'Отправить эту явную команду вашему проверенному устройству?',sent:'Команда в очереди; обновите состояние для подтверждения.',state:'Сообщённое состояние',room:'Комната',floor:'Этаж',unsupported:'Пожаротушение, отключение или приглушение датчиков дыма, охрана, замки, обогреватели, бойлеры, тёплый пол, HVAC и пожарная/дымовая или связанная с горением вентиляция здесь заблокированы. Сертифицированные системы безопасности должны действовать независимо.',biometric:'Будущее распознавание лица/голоса — добровольное локальное обучение, не аутентификация аккаунта. Фото, записи голоса и шаблоны лиц здесь не собираются.',error:'Подключение недоступно. Действие не подтверждено; обновите состояние перед повтором.',wait:'Проверяем…',saved:'Разрешения обновлены.',verified:'Состояние от локального контроллера; не гарантия физической безопасности.',commands:'Последние команды',expired:'Срок кода подключения истёк.',backend:'Сервер подключения',controller:'Контроллер',capability:'Возможность',outcomeUnknown:'Результат неизвестен — проверьте состояние, не повторяйте автоматически',simulator:'Симулятор',unknown:'Неизвестно'}
 };
 const allowed={light:['on','off'],fan:['on','off'],media:['pause'],test:['test']};
 const lang=()=>String(document.documentElement.lang||navigator.language||'en').toLowerCase().split('-')[0].replace(/^nb$/,'no').replace(/^tl$/,'fil');
 const t=()=>Object.hasOwn(words,lang())?words[lang()]:words.en;
 const create=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text)n.textContent=text;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n};
 const section=create('section','',{id:'sl-smart-home-integration','aria-labelledby':'sl-sh-heading',class:'panel','data-mode':'unavailable'});
 let client,sdkPromise,working=false,snapshot=null,codeTimer=null,statusNode,results,form,codeNode,refresh,pairBtn,deviceName,signin;
 function note(message,mode){statusNode.textContent=message;if(mode)section.dataset.mode=mode;}
 function action(label,fn,disabled=false){const b=create('button',label,{type:'button'});b.disabled=disabled;b.onclick=fn;return b;}
 function checkbox(label,checked,disabled=false){const l=create('label');l.className='sl-sh-check';const c=create('input','',{type:'checkbox'});c.checked=checked===true;c.disabled=disabled;l.append(c,create('span',label));return {label:l,control:c}}
 async function authClient(){
   if(client)return client;
   if(window.SLGlobeAuthClient?.auth?.getSession&&window.SLGlobeAuthClient.supabaseUrl===PROJECT)return client=window.SLGlobeAuthClient;
   if(window.slCourseAccountClient?.auth?.getSession&&window.slCourseAccountClient.supabaseUrl===PROJECT)return client=window.slCourseAccountClient;
   if(!window.supabase?.createClient){
     if(!sdkPromise)sdkPromise=new Promise((resolve,reject)=>{const s=create('script','',{src:'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0',async:'true'});s.onload=resolve;s.onerror=reject;document.head.append(s)});
     await sdkPromise;
   }
   if(!window.supabase?.createClient)throw Error('auth unavailable');
   return client=window.supabase.createClient(PROJECT,PUB,{auth:{persistSession:true,autoRefreshToken:false,detectSessionInUrl:false,flowType:'pkce'}});
 }
 async function send(action,extra={}){
   if(!DEPLOYMENT_READY)throw Error('backend inactive');
   const c=await authClient(),r=await c.auth.getSession();
   const token=r.data?.session?.access_token;if(r.error||!token)throw Error('sign_in_required');
   // The server independently verifies this token and live session. Never trust browser metadata.
   const response=await fetch(API,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',
     headers:{apikey:PUB,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({action,...extra}),signal:AbortSignal.timeout(10000)});
   const data=await response.json();if(!response.ok)throw Error(data?.error||'backend_unavailable');return data;
 }
 function clearCode(){if(codeTimer!==null)clearTimeout(codeTimer);codeTimer=null;if(codeNode)codeNode.replaceChildren();}
 function controlsDisabled(disabled){refresh.disabled=disabled||!DEPLOYMENT_READY;pairBtn.disabled=disabled||!DEPLOYMENT_READY;}
 async function check(){
   if(working||!DEPLOYMENT_READY)return false;working=true;controlsDisabled(true);note(t().wait);
   try{const r=await send('status');if(r.backend!=='ready'||!Array.isArray(r.controllers))throw Error('backend_unavailable');snapshot=r;renderControllers();note(r.controllers.length?(r.controllers.some(c=>c.online)?t().connected:t().offline):t().unpaired,r.controllers.some(c=>c.online)?'connected':r.controllers.length?'offline':'unpaired');return true;}
   catch(e){snapshot=null;renderControllers();note(e.message==='sign_in_required'?t().auth:t().error,'unavailable');return false;}
   finally{working=false;controlsDisabled(false);}
 }
 async function change(actionName,extra,message){
   if(working||!DEPLOYMENT_READY)return;working=true;controlsDisabled(true);note(t().wait);
   try{await send(actionName,extra);working=false;if(await check())note(message);}
   catch(_){snapshot=null;renderControllers();note(t().error,'unavailable');}
   finally{working=false;controlsDisabled(false);}
 }
 function renderControllers(){
   results.replaceChildren();
   if(!snapshot)return;
   const w=t();
   for(const c of snapshot.controllers){
     const card=create('article','',{class:'sl-sh-card'});card.append(create('h3',String(c.name||w.controller)),create('p',(c.online?w.connected:w.offline)+' · '+String(c.adapter==='simulator'?w.simulator:'Home Assistant')));
     const r=checkbox(w.remote,c.remote_enabled,!c.online&&!c.remote_enabled),v=checkbox(w.voice,c.voice_enabled),loc=checkbox(w.local,c.local_processing);
     card.append(r.label,v.label,loc.label,action(w.apply,()=>change('settings',{controller_id:c.id,remote_enabled:r.control.checked,voice_enabled:v.control.checked,local_processing:loc.control.checked},w.saved)),
       action(w.revoke,()=>{if(window.confirm(w.revokeAsk))change('revoke',{controller_id:c.id},w.saved)}));
     for(const cap of Array.isArray(c.capabilities)?c.capabilities:[]){
       if(!Object.hasOwn(allowed,cap.kind))continue;
       const row=create('div','',{class:'sl-sh-capability'});row.append(create('h4',String(cap.label||w.capability)),create('p',w.state+': '+String(cap.state||w.unknown)+(cap.room?' · '+w.room+': '+String(cap.room):'')+(cap.floor?' · '+w.floor+': '+String(cap.floor):'')));
       const bindingKnown=typeof cap.binding_hash==='string'&&/^[0-9a-f]{64}$/.test(cap.binding_hash);
       const enabled=checkbox(w.enable,cap.enabled,!bindingKnown||!c.online&&!cap.enabled||!cap.present&&!cap.enabled),notify=checkbox(w.notify,cap.notify,!bindingKnown);
       row.append(enabled.label,notify.label,action(w.apply,()=>change('capability',{controller_id:c.id,capability_id:cap.id,expected_binding_hash:cap.binding_hash,enabled:enabled.control.checked,notify:notify.control.checked},w.saved),!bindingKnown));
       const bindingValid=typeof cap.binding_hash==='string'&&/^[0-9a-f]{64}$/.test(cap.binding_hash);
       const canAct=bindingValid&&c.online===true&&c.remote_enabled===true&&cap.enabled===true&&cap.present===true&&
         (c.adapter==='simulator'&&cap.kind==='test');
       for(const op of allowed[cap.kind])row.append(action(w[op],()=>{if(!canAct)return;if(c.adapter!=='simulator'&&!window.confirm(w.confirm))return;change('command',{controller_id:c.id,capability_id:cap.id,expected_binding_hash:cap.binding_hash,operation:op,request_id:crypto.randomUUID(),source:'manual'},w.sent)},!canAct));
       card.append(row);
     }
     results.append(card);
   }
   if(Array.isArray(snapshot.commands)&&snapshot.commands.length){const h=create('details');h.append(create('summary',w.commands));for(const c of snapshot.commands.slice(0,20))h.append(create('p',String(c.operation)+' · '+(c.status==='outcome_unknown'?w.outcomeUnknown:String(c.status))+(c.result?' · '+String(c.result):'')));results.append(h);}
 }
 async function makePair(){
   if(working||!DEPLOYMENT_READY)return;clearCode();working=true;controlsDisabled(true);
   try{const name=deviceName.value.trim();if(!name||name.length>80){deviceName.focus();return;}const r=await send('pair',{name});if(typeof r.pair_code!=='string'||!r.pair_code.match(/^[A-Za-z0-9_-]{24}$/))throw Error('backend_unavailable');
     codeNode.append(create('p',t().pairNote),create('code',r.pair_code));
     codeTimer=setTimeout(()=>{clearCode();codeNode.textContent=t().expired;},Math.max(0,Math.min(300000,Date.parse(r.expires_at)-Date.now())));
   }catch(e){note(e.message==='sign_in_required'?t().auth:t().error,'unavailable');}
   finally{working=false;controlsDisabled(false);}
 }
 function render(){
   clearCode();section.replaceChildren();const w=t();
   const style=create('style');style.textContent='#sl-smart-home-integration{border:1px solid #8eaaaf;border-radius:16px;padding:clamp(12px,3vw,22px);margin:20px 0;background:#10242b;color:#f6f5ef}#sl-smart-home-integration h2,#sl-smart-home-integration h3,#sl-smart-home-integration h4{margin:.4em 0}#sl-smart-home-integration p{overflow-wrap:anywhere}#sl-smart-home-integration button,#sl-smart-home-integration input[type=text]{font:inherit;min-height:44px;margin:4px;padding:8px 12px;border:1px solid #9bd2c2;border-radius:8px;color:inherit;background:#1e4245;max-width:100%}#sl-smart-home-integration button:disabled{opacity:.45;cursor:not-allowed}#sl-smart-home-integration a{color:#b8f1d7;text-decoration:underline}#sl-smart-home-integration .sl-sh-check{display:flex;align-items:flex-start;gap:8px;margin:10px 0}#sl-smart-home-integration .sl-sh-check input{width:20px;height:20px;flex:none;accent-color:#9bd2c2}#sl-smart-home-integration .sl-sh-card,#sl-smart-home-integration .sl-sh-capability{border:1px solid #557f7d;padding:12px;margin:10px 0;border-radius:10px}#sl-smart-home-integration [role=status]{font-weight:700;color:#ffe6aa}#sl-smart-home-integration code{display:block;user-select:all;overflow-wrap:anywhere}#sl-smart-home-integration :focus-visible{outline:3px solid #ffe6aa;outline-offset:2px}';
   statusNode=create('p',DEPLOYMENT_READY?w.unpaired:w.unavailable,{role:'status','aria-live':'polite'});
   refresh=action(w.check,check,!DEPLOYMENT_READY);signin=create('a',w.signin,{href:SIGNIN});
   deviceName=create('input','',{type:'text',maxlength:'80',placeholder:w.device,'aria-label':w.device});
   deviceName.disabled=!DEPLOYMENT_READY;pairBtn=action(w.pair,makePair,!DEPLOYMENT_READY);codeNode=create('div','',{role:'status','aria-live':'polite'});
   form=create('div');form.append(deviceName,pairBtn,codeNode);
   results=create('div');section.append(style,create('h2',w.heading,{id:'sl-sh-heading'}),create('p',w.demo),statusNode,refresh,signin,form,results,create('p',w.verified),create('p',w.biometric),create('p',w.unsupported),create('a',w.guide,{href:'https://github.com/oleksandryurevych/light-of-the-sun/blob/main/smart-home-integration/README.md',rel:'noopener noreferrer'}));renderControllers();
 }
 function mount(){const main=document.querySelector('main.shell')||document.querySelector('main');if(!main||document.getElementById(section.id))return;const tiles=main.querySelector('#tiles');if(tiles)tiles.insertAdjacentElement('afterend',section);else main.append(section);render();}
 window.addEventListener('pagehide',clearCode);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')clearCode()});
 const observer=new MutationObserver(()=>{if(section.isConnected&&!working)render()});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 window.SLSmartHomeIntegration=Object.freeze({deploymentReady:DEPLOYMENT_READY});
})();