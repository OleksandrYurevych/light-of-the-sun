/* Independent Smart Home Sun copy. No IoT, account, network discovery or device control. */
(function(g,d){'use strict';
const data=g.SLSmartHomeSunText;if(!data||g.SLSmartHomeSun)return;
const locales=data.locales,names=data.names;
const language=l=>Object.hasOwn(locales,l)?l:'en';
const normalized=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[٠-٩۰-۹०-९০-৯๐-๙]/g,c=>String(c.codePointAt(0)-[0x660,0x6f0,0x966,0x9e6,0xe50].find(n=>c.codePointAt(0)>=n&&c.codePointAt(0)<=n+9))).normalize('NFKD').replace(/\p{M}/gu,'').replace(/[\p{P}\p{S}]+/gu,' ').trim().replace(/\s+/g,' ');
const compact=v=>normalized(v).replace(/\s/g,'');
const pack=l=>locales[language(l)];
const setWords={en:['sixteen','seventeen','eighteen','nineteen','twenty','twenty one','twenty two','twenty three','twenty four','twenty five','twenty six','twenty seven','twenty eight'],uk:['шістнадцять','сімнадцять','вісімнадцять','дев’ятнадцять','двадцять','двадцять один','двадцять два','двадцять три','двадцять чотири','двадцять п’ять','двадцять шість','двадцять сім','двадцять вісім'],ru:['шестнадцать','семнадцать','восемнадцать','девятнадцать','двадцать','двадцать один','двадцать два','двадцать три','двадцать четыре','двадцать пять','двадцать шесть','двадцать семь','двадцать восемь']};
const aliases={en:[['turn the light on','turn lights on','light on'],['turn the light off','turn lights off','light off'],['set temperature to','set the temperature to','set temperature','set the temperature'],['show room status','home status','what is the status'],['reset simulation']],uk:[['включи світло','увімкнути світло','включити світло','запали світло'],['виключи світло','вимкнути світло','виключити світло'],['встановити температуру','встанови температуру на','задати температуру'],['стан дому','покажи статус дому','який стан дому','стан кімнати'],['скинути демо']],ru:[['включить свет','зажги свет'],['выключить свет','погаси свет'],['установить температуру','установи температуру на','поставь температуру','постав температуру'],['состояние дома','покажи статус дома','какое состояние дома','состояние комнаты'],['сбросить демо']]};
const tempSuffix=['degrees celsius','degrees','degree','celsius','c','градусів цельсія','градусів','градуси','градус','градусов цельсия','градуса','градусов','度','度にして','도','درجة','درجه','grad','graden','gradus'];
function helloSun(q,l){const t=pack(l),v=compact(q);if(!v)return false;const greetings=[...new Set([t.wake[0],...t.wake[3].split('|'),...locales.en.wake[3].split('|'),...locales.uk.wake[3].split('|'),...locales.ru.wake[3].split('|')])];return greetings.some(h=>names.some(n=>v===compact(h+' '+n)))}
function stripName(v){const s=normalized(v);for(const n of names.map(normalized).sort((a,b)=>b.length-a.length)){if(s.startsWith(n+' '))return s.slice(n.length+1).trim()}return s}
function parseCommand(value,l='en',state){
 if(typeof value!=='string'||value.length>160||!value.trim())return null;
 if(helloSun(value,l))return {type:'greet'};
 const raw=stripName(value),q=compact(raw),p=pack(l),c=p.commands;
 for(const i of [0,1,3,4])if([c[i],...(aliases[language(l)]?.[i]||[])].some(x=>q===compact(x)))return {type:['light-on','light-off','temperature','status','reset'][i]};
 // Allow only a listed temperature command prefix followed by an integer setpoint or the shown spoken number.
 const prefixes=[c[2],...(aliases[language(l)]?.[2]||[])].map(compact).sort((a,b)=>b.length-a.length);
 for(const prefix of prefixes){if(!q.startsWith(prefix))continue;let tail=q.slice(prefix.length);if(!tail)continue;
  for(const suffix of tempSuffix.map(compact).sort((a,b)=>b.length-a.length))if(tail.endsWith(suffix)&&tail.length>suffix.length){tail=tail.slice(0,-suffix.length);break}
  let n=/^\d{2}$/.test(tail)?Number(tail):tail===compact(c[5])?22:null;
  if(n===null&&setWords[language(l)]){const i=setWords[language(l)].map(compact).indexOf(tail);if(i>=0)n=i+16}
  if(Number.isInteger(n)&&n>=16&&n<=28)return {type:'temperature',value:n};
 }
 return g.SLSmartHomeDashboard?.parse(value,l,state?.zones)||g.SLSmartHomeDashboard?.parse(raw,l,state?.zones)||null;
}
function commandExamples(l){const c=pack(l).commands;return [c[0],c[1],c[2]+' 22',c[3],c[4]]}
function initial(){return {light:false,temperature:20,...(g.SLSmartHomeDashboard?.initial()||{})}}
function reduce(state,command){if(!command)return state;switch(command.type){case'light-on':return {...state,light:true};case'light-off':return {...state,light:false};case'temperature':return Number.isInteger(command.value)&&command.value>=16&&command.value<=28?{...state,temperature:command.value}:state;case'reset':return initial();case'dashboard':return g.SLSmartHomeDashboard?.reduce(state,command)||state;case'status':case'greet':return state;default:return state}}
const publicApi={parseCommand,commandExamples,helloSun,reduce,initial,locales:Object.freeze(Object.keys(locales))};
g.SLSmartHomeSun=Object.freeze(publicApi);
if(!d)return;
const el=(tag,cls='',text='')=>{const e=d.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
function mount(){
 const hero=d.querySelector('main .hero');if(!hero||d.getElementById('smart-home-sun'))return;
 const style=el('style');style.id='smart-home-sun-style';style.textContent=`
#smart-home-sun{isolation:isolate;min-width:0;border-color:#e8bf7270;background:linear-gradient(145deg,rgba(46,35,24,.96),rgba(27,22,18,.96))}
#smart-home-sun .sun-heading{display:flex;gap:12px;align-items:center;margin-bottom:10px;min-width:0}
#smart-home-sun .sl-sun-assistant-mark{flex:none;font-size:42px;text-align:center;color:#ffd062;text-shadow:0 0 20px #ffcc77;line-height:1.2;margin:0}
#smart-home-sun .sun-copy{min-width:0}#smart-home-sun .sun-copy h2{margin:0 0 4px}#smart-home-sun .sun-sim{display:inline-block;padding:5px 10px;border:1px solid #dcb36c80;border-radius:9px;background:#44321e;color:#ffe4af;font-size:13px;font-weight:700;line-height:1.4;overflow-wrap:anywhere}
#smart-home-sun .sun-command-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;margin:15px 0 6px;align-items:stretch;min-width:0}
#smart-home-sun .sun-command-row input{width:100%;min-width:0;min-height:44px;padding:8px 12px;border-radius:12px;border:1px solid #d9ba72;background:#15130f;color:#ffe7aa;box-sizing:border-box;font:14px/1.4 system-ui}
#smart-home-sun .sl-country-voice-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:44px;max-width:min(128px,39vw);min-height:44px;border:1px solid #d9ba72;border-radius:12px;background:linear-gradient(145deg,#614216,#221e24);color:#ffe6a4;padding:8px 10px;font:700 13px/1.2 system-ui;white-space:normal;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
#smart-home-sun .sl-country-voice-btn svg{width:19px;height:19px;flex:0 0 19px}#smart-home-sun .sl-country-voice-btn[aria-pressed=true]{background:#8d362a;color:#fff7e4;border-color:#ffb17f}#smart-home-sun .sl-country-voice-btn:disabled{opacity:.56;cursor:default}
#smart-home-sun .sun-run{min-height:44px;max-width:100%;border:1px solid #ffe1a2;border-radius:12px;background:linear-gradient(135deg,#f3d390,#dbaa57);color:#24190d;padding:7px 12px;font:700 13px/1.2 system-ui;overflow-wrap:anywhere;cursor:pointer}
#smart-home-sun .sl-sun-wake-toggle{display:block;border:1px solid #d5b46b;border-radius:9px;margin-top:9px;padding:8px 9px;width:100%;min-height:44px;background:#312a23;color:#ffe7aa;font:650 12px/1.4 system-ui;overflow-wrap:anywhere;cursor:pointer}
#smart-home-sun .sl-sun-wake-toggle[aria-pressed=true]{background:#7b3025;color:#fff7e4}#smart-home-sun .sl-sun-wake-toggle:disabled{opacity:.56;cursor:default}
#smart-home-sun .sun-privacy,#smart-home-sun .sun-status{font:400 12px/1.45 system-ui;color:#e2d4ba;overflow-wrap:anywhere;margin:8px 0}
#smart-home-sun .sun-status{font-weight:700;color:#ffdfa0;min-height:1.45em}#smart-home-sun .sun-status:empty{display:none}
#smart-home-sun .sun-results{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}
#smart-home-sun .sun-device{border:1px solid #b8955c80;border-radius:14px;padding:13px;display:grid;grid-template-columns:42px minmax(0,1fr);align-items:center;gap:10px;min-width:0;background:#1b1711}
#smart-home-sun .sun-device .sun-device-icon{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#3a3023;font-size:23px;border:1px solid #b8955c70}
#smart-home-sun .sun-device[data-on=true] .sun-device-icon{background:#795426;color:#ffde75;box-shadow:0 0 20px #e7bd7377}
#smart-home-sun .sun-device strong{display:block;overflow-wrap:anywhere;color:#ffe2a5;font-size:14px}#smart-home-sun .sun-device output{display:block;font-size:18px;font-weight:750;color:#f7e9cc}
#smart-home-sun .sun-example-heading{font-size:15px;margin:13px 0 4px;color:#f4d6a0}
#smart-home-sun .sl-sun-command-list{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}
#smart-home-sun .sl-sun-command-list button{min-height:44px;border:1px solid #d5b46b66;border-radius:8px;background:#312a23;color:#ffe7aa;padding:7px 10px;font:650 13px/1.35 system-ui;cursor:pointer;overflow-wrap:anywhere;max-width:100%}
#smart-home-sun .sun-instructions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
#smart-home-sun .sun-instruction{min-width:0;padding:13px;border-radius:12px;border:1px solid #b8955c65;background:#201b15}
#smart-home-sun .sun-instruction h3{margin:0 0 6px;color:#f4d6a0;font-size:16px}#smart-home-sun .sun-instruction p{margin:0;font-size:13px;overflow-wrap:anywhere}
#smart-home-sun .sun-connect{border-top:1px solid var(--line);margin-top:18px;padding-top:15px;display:grid;gap:8px}
#smart-home-sun .sun-connect button{display:block;width:100%;min-height:44px;border:1px solid #d9ba72;border-radius:12px;background:linear-gradient(145deg,#614216,#221e24);color:#ffe6a4;padding:12px 14px;font:700 14px/1.4 system-ui;cursor:pointer;overflow-wrap:anywhere}
#smart-home-sun .sun-connect .status{justify-self:start}#smart-home-sun .sun-connect-status{margin:0;color:#f6dba2;font-weight:650;overflow-wrap:anywhere}
#smart-home-sun button:focus-visible,#smart-home-sun input:focus-visible{outline:2px solid #ffe6a4;outline-offset:2px}
#smart-home-sun-concepts{min-width:0;overflow-wrap:anywhere;border-color:#e8bf7270}
#smart-home-sun-concepts h2,#smart-home-sun-concepts h3{color:#f4d6a0;margin:13px 0 8px}
#smart-home-sun-concepts .sun-concept-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:10px;margin:12px 0;padding:0;list-style:none}
#smart-home-sun-concepts .sun-concept-grid li,#smart-home-sun-concepts .sun-concept-card{min-width:0;border:1px solid #b8955c65;background:#201b15;border-radius:12px;padding:12px;line-height:1.55}
#smart-home-sun-concepts .sun-concept-flow{border:1px solid #b8955c80;background:#30261a;color:#ffe4af;border-radius:10px;padding:14px;text-align:center;font-weight:650}
#smart-home-sun-concepts .sun-concept-card p{margin:4px 0}#smart-home-sun-concepts .sun-order{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:16px;justify-content:center}
#smart-home-sun-concepts .sun-order button{min-height:44px;max-width:100%;border:1px solid #be9b63;color:#ffe0a4;background:#473628;border-radius:12px;padding:10px 16px;font:700 14px/1.4 system-ui;white-space:normal;cursor:default;overflow-wrap:anywhere}
#smart-home-sun-concepts .sun-order span{max-width:100%;overflow-wrap:anywhere}
@media(max-width:560px){#smart-home-sun .sun-command-row{grid-template-columns:minmax(0,1fr) auto;gap:6px}#smart-home-sun .sun-run{grid-column:1/-1}#smart-home-sun .sun-results,#smart-home-sun .sun-instructions{grid-template-columns:1fr}#smart-home-sun .sun-heading{gap:8px}#smart-home-sun .sl-sun-assistant-mark{font-size:36px}}
@media(max-width:390px){#smart-home-sun .sl-country-voice-btn{font-size:12px;padding:7px 6px;max-width:112px}#smart-home-sun .sl-country-voice-btn svg{width:17px;height:17px;flex-basis:17px}}
`;d.head.append(style);
 const root=el('section','panel');root.id='smart-home-sun';root.setAttribute('aria-labelledby','smart-home-sun-title');hero.after(root);
 const head=el('div','sun-heading'),mark=el('div','sl-sun-assistant-mark','☀'),titleWrap=el('div','sun-copy'),h=el('h2'),sim=el('span','sun-sim');mark.setAttribute('aria-hidden','true');h.id='smart-home-sun-title';titleWrap.append(h,sim);head.append(mark,titleWrap);
 const form=el('form','sun-command-row'),input=el('input');input.type='text';input.maxLength=300;input.autocomplete='off';input.dir='auto';input.id='smart-home-sun-command';
 const mic=el('button','sl-country-voice-btn'),micText=el('span');mic.type='button';mic.id='smart-home-sun-mic';mic.setAttribute('aria-pressed','false');
 // Exact globe microphone path and presentation.
 const svg=d.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');svg.setAttribute('aria-hidden','true');const path=d.createElementNS(svg.namespaceURI,'path');path.setAttribute('d','M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6');svg.append(path);mic.append(svg,micText);
 const run=el('button','sun-run');run.type='submit';form.append(input,mic,run);
 const wake=el('button','sl-sun-wake-toggle');wake.type='button';wake.id='smart-home-sun-wake';wake.setAttribute('aria-pressed','false');
 const privacy=el('p','sun-privacy'),status=el('p','sun-status');privacy.id='smart-home-sun-privacy';status.id='smart-home-sun-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');mic.setAttribute('aria-describedby',privacy.id+' '+status.id);
 const results=el('div','sun-results'),light=el('div','sun-device'),climate=el('div','sun-device'),lightIcon=el('span','sun-device-icon','💡'),tempIcon=el('span','sun-device-icon','🌡️'),lightCopy=el('div'),tempCopy=el('div'),lightLabel=el('strong'),lightVal=el('output'),tempLabel=el('strong'),tempVal=el('output');lightIcon.setAttribute('aria-hidden','true');tempIcon.setAttribute('aria-hidden','true');lightCopy.append(lightLabel,lightVal);tempCopy.append(tempLabel,tempVal);light.append(lightIcon,lightCopy);climate.append(tempIcon,tempCopy);results.append(light,climate);
 const exampleHead=el('h3','sun-example-heading'),examples=el('div','sl-sun-command-list');
 const instructions=el('div','sun-instructions'),i1=el('article','sun-instruction'),i2=el('article','sun-instruction'),ih1=el('h3'),ip1=el('p'),ih2=el('h3'),ip2=el('p');i1.append(ih1,ip1);i2.append(ih2,ip2);instructions.append(i1,i2);
 const connection=el('div','sun-connect'),planned=el('span','status'),connect=el('button'),connectStatus=el('p','sun-connect-status');connect.type='button';connect.id='smart-home-sun-connect';connectStatus.id='smart-home-sun-connect-status';connectStatus.setAttribute('role','status');connectStatus.setAttribute('aria-live','polite');connect.setAttribute('aria-describedby',connectStatus.id);connection.append(planned,connect,connectStatus);
 root.append(head,form,wake,privacy,status,results,exampleHead,examples,instructions,connection);
 const concepts=el('section','panel');concepts.id='smart-home-sun-concepts';const conceptAfter=d.querySelector('main #tiles')||root;conceptAfter.after(concepts);
 function paintConcepts(){const p=current(),plannedLabel=hero.querySelector('.status')?.textContent||'';concepts.replaceChildren();
 const head=el('h2','',p.equipment[0]);head.id='smart-home-sun-concepts-title';concepts.setAttribute('aria-labelledby',head.id);concepts.append(head,el('span','status',plannedLabel));
 function list(items){const ul=el('ul','sun-concept-grid');for(const item of items)ul.append(el('li','',item));concepts.append(ul)}
 function card(title,body){const a=el('article','sun-concept-card');a.append(el('h3','',title),el('p','',body));concepts.append(a)}
 list(p.equipment.slice(1,6));concepts.append(el('p','sun-concept-flow',p.equipment[6]));list(p.equipmentExtra);concepts.append(el('h2','',p.future[0]),el('span','status',plannedLabel));list(p.architecture.slice(0,5));card(p.future[8],p.architecture[5]);list(p.future.slice(1,8));card(p.scenarios[0],p.scenarios[1]);card(p.scenarios[2],p.scenarios[3]);
 const order=el('div','sun-order'),orderBtn=el('button','',p.scenarios[4]),email=el('span','','iurewicza@outlook.com');orderBtn.type='button';orderBtn.disabled=true;orderBtn.id='smart-home-sun-order';email.dir='ltr';order.append(orderBtn,email);concepts.append(order);
 }

 let selected=language(d.documentElement.lang),state=g.SLSmartHomeDashboard?.restore()||initial(),lastDemoCommand=null,active=null,wakeEnabled=false,wakeUntil=0,wakeRetry=0,deadline=0,commandTimer=0,followTimer=0,notice='none',connectionClicked=false;
 const current=()=>pack(selected),T=i=>current().ui[i],R=()=>g.SpeechRecognition||g.webkitSpeechRecognition;
 const dashboard=g.SLSmartHomeDashboard?.mount({results,getLocale:()=>selected,onCommand:(phrase,forced)=>{stop();if(phrase)input.value=phrase;execute(phrase,false,forced)}})||null;
 const extension=g.SLSmartHomeAssistant?.mount({root,input,getLocale:()=>selected,getSpeech:()=>current().speech,getSpeak:()=>({en:'Speak answer',uk:'Озвучити відповідь',ru:'Озвучить ответ'}[selected]||'🔊'),getGreeting:()=>current().wake[1],runCommand:q=>{stop();execute(q,false)}})||null;
 function displayState(){light.dataset.on=String(state.light);lightLabel.textContent=T(8);lightVal.textContent=T(state.light?10:11);tempLabel.textContent=T(9);tempVal.textContent=state.temperature+' °C';results.setAttribute('aria-label',T(12));dashboard?.paint(state)}
 function stateText(){const basics=T(12)+': '+T(8)+' — '+T(state.light?10:11)+' · '+T(9)+' — '+state.temperature+' °C',dash=g.SLSmartHomeDashboard;if(!dash)return basics;if(lastDemoCommand?.type==='dashboard')return dash.describe(state,selected,lastDemoCommand.key,lastDemoCommand)+(lastDemoCommand.key==='eco'?' · '+basics:'');if(lastDemoCommand?.type==='status'||lastDemoCommand?.type==='reset')return basics+' · '+dash.summary(state,selected);return basics}
 function paintStatus(){status.textContent=notice==='listen'?current().globe[2]:notice==='error'?T(15):notice==='unknown'?T(14):notice==='greet'?current().wake[1]:notice==='state'?stateText():notice==='updated'?T(17)+' · '+stateText():'';displayState();micText.textContent=current().globe[active||wakeEnabled?1:0];mic.setAttribute('aria-pressed',String(!!active||wakeEnabled));wake.textContent=(wakeEnabled?current().globe[1]:current().wake[2])+' · '+current().wake[0]+', Sun'+(wakeEnabled?'':' · 3 min');wake.setAttribute('aria-pressed',String(wakeEnabled));mic.disabled=!R();wake.disabled=!R()}
 function paintLocale(){h.textContent=T(0);sim.textContent=T(1);input.placeholder=T(6);input.setAttribute('aria-label',T(6));run.textContent=T(7);privacy.textContent=current().globe[3];exampleHead.textContent=T(16);ih1.textContent=T(2);ip1.textContent=T(3);ih2.textContent=T(4);ip2.textContent=T(5);planned.textContent=hero.querySelector('.status')?.textContent||'';connect.textContent=current().connect;connectStatus.textContent=connectionClicked?current().notConnected:'';examples.replaceChildren();for(const phrase of commandExamples(selected)){const b=el('button','',phrase);b.type='button';b.addEventListener('click',()=>{stop();input.value=phrase;execute(phrase,false)});examples.append(b)}paintConcepts();paintStatus();extension?.paint()}
 function stop(showError=false){wakeEnabled=false;clearTimeout(wakeRetry);clearTimeout(deadline);clearTimeout(commandTimer);clearTimeout(followTimer);wakeRetry=deadline=commandTimer=followTimer=0;const r=active;active=null;if(r)try{r.abort()}catch{}notice=showError?'error':'none';paintStatus()}
 function execute(text,fromVoice,forced=null){extension?.clear();if(!forced&&g.SLTransportPlan){const planned=g.SLTransportPlan.apply(text);if(planned){notice='none';paintStatus();status.textContent=planned.message;if(fromVoice)extension?.speak(planned.message);return planned.ok}}const cmd=forced&&g.SLSmartHomeDashboard?.valid(forced)?forced:parseCommand(text,selected,state);if(!cmd){if(extension?.command(text,fromVoice)){notice='none';paintStatus();return true}notice='unknown';paintStatus();return false}if(cmd.type==='greet'){notice='greet';paintStatus();if(fromVoice&&!d.hidden&&R())followTimer=g.setTimeout(()=>{followTimer=0;if(!d.hidden&&!active)listenCommand()},350);return true}
 if((cmd.key==='farm'||cmd.type==='reset')&&g.SLSmartHomeFarm&&typeof g.CustomEvent==='function'){try{g.dispatchEvent(new g.CustomEvent('sl-farm-demo-command',{detail:{action:cmd.type==='reset'?'reset':cmd.value}}))}catch{}}state=reduce(state,cmd);lastDemoCommand=cmd;g.SLSmartHomeDashboard?.persist(state);notice=cmd.type==='status'||cmd.key==='zoneClarify'?'state':'updated';paintStatus();if(fromVoice)extension?.speak(stateText());return true}
 function transcript(e){let v='';for(let i=e.resultIndex||0;i<e.results.length;i++){if(e.results[i].isFinal===false)continue;v+=e.results[i][0]?.transcript||''}return v.trim().slice(0,300)}
 function listenCommand(){extension?.silence();if(d.hidden||!R()){stop(true);return}if(active||wakeEnabled){stop();return}try{const C=R(),r=new C();active=r;r.lang=current().speech;r.continuous=false;r.interimResults=false;r.maxAlternatives=1;notice='listen';paintStatus();r.onresult=e=>{if(active!==r)return;const q=transcript(e);if(!q)return;stop();input.value=q;execute(q,true)};r.onerror=e=>{if(active===r)stop(e.error!=='aborted')};r.onend=()=>{if(active===r)stop(true)};r.start();commandTimer=g.setTimeout(()=>{if(active===r)stop(true)},12000)}catch{stop(true)}}
 function listenWake(){extension?.silence();if(!wakeEnabled||d.hidden||Date.now()>=wakeUntil){stop();return}try{const C=R();if(!C){stop(true);return}const r=new C();active=r;r.lang=current().speech;r.continuous=false;r.interimResults=false;r.maxAlternatives=1;notice='listen';paintStatus();r.onresult=e=>{if(active!==r||!wakeEnabled)return;const q=transcript(e);if(helloSun(q,selected)){stop();input.value=q;execute(q,true)}};r.onerror=e=>{if(active===r&&e.error!=='no-speech'&&e.error!=='aborted')stop(true)};r.onend=()=>{if(active!==r)return;active=null;if(wakeEnabled&&!d.hidden&&Date.now()<wakeUntil){wakeRetry=g.setTimeout(listenWake,400);paintStatus()}else stop()};r.start()}catch{stop(true)}}
 function toggleWake(){if(wakeEnabled){stop();return}stop();if(d.hidden||!R()){stop(true);return}wakeEnabled=true;wakeUntil=Date.now()+180000;deadline=g.setTimeout(()=>{if(wakeEnabled)stop()},180000);listenWake()}
 form.addEventListener('submit',e=>{e.preventDefault();stop();extension?.enableAudio();execute(input.value.trim(),false)});mic.addEventListener('click',()=>{extension?.enableAudio();if(active||wakeEnabled||followTimer)stop();else listenCommand()});wake.addEventListener('click',()=>{extension?.enableAudio();toggleWake()});
 connect.addEventListener('click',()=>{connectionClicked=true;connectStatus.textContent=current().notConnected});
 d.addEventListener('visibilitychange',()=>{if(d.hidden&&(active||wakeEnabled||followTimer))stop()});g.addEventListener('pagehide',()=>{if(active||wakeEnabled||followTimer)stop()});new MutationObserver(()=>{const next=language(d.documentElement.lang);if(next!==selected){stop();extension?.clear();extension?.silence();selected=next;input.value='';paintLocale()}}).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
 if(!R())notice='error';paintLocale();
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})(window,typeof document==='undefined'?null:document);