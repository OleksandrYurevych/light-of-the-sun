/* Local-only Smart Home dashboard. No network, authentication, device discovery, real commands or media playback. */
(function(g,d){'use strict';
 const text=g.SLSmartHomeDashboardText,base=g.SLSmartHomeSunText?.locales;if(!text||!base||g.SLSmartHomeDashboard)return;
 const specs=Object.freeze({
  boiler:Object.freeze({icon:'♨️',kind:'water-heater',initial:false}),
  music:Object.freeze({icon:'🎵',kind:'media',initial:false,states:['playing','paused']}),
  blinds:Object.freeze({icon:'🪟',kind:'blinds',initial:true,states:['open','closed']}),
  tint:Object.freeze({icon:'🌓',kind:'window-tint',initial:false,states:['dark','clear']}),
  alarm:Object.freeze({icon:'🛡️',kind:'security-alarm',initial:false,states:['armed','disarmed']}),
  locks:Object.freeze({icon:'🔐',kind:'door-locks',initial:false,states:['locked','unlocked']}),
  eco:Object.freeze({icon:'🌱',kind:'energy-saving',initial:false}),
  vent:Object.freeze({icon:'🌀',kind:'ventilation',initial:false}),
  ac:Object.freeze({icon:'❄️',kind:'air-conditioner',initial:false}),
  air:Object.freeze({icon:'🍃',kind:'air-purifier',initial:false}),
  vacuum:Object.freeze({icon:'🤖',kind:'robot-vacuum',initial:false}),
  bedroom:Object.freeze({icon:'🛏️',kind:'room-light',initial:false}),pool:Object.freeze({icon:'🏊',kind:'pool-heater',initial:false}),fountain:Object.freeze({icon:'⛲',kind:'decorative-fountain',initial:false}),yardLight:Object.freeze({icon:'🏮',kind:'courtyard-ambient-light',initial:false}),fountainLight:Object.freeze({icon:'🌈',kind:'fountain-light',initial:false})
 });
 const colors=['warm','blue','green','purple','white'];
 const keys=Object.keys(specs),pick=l=>Object.hasOwn(text,l)?l:'en',pack=l=>text[pick(l)],basePack=l=>base[pick(l)];
 const digits=s=>String(s).normalize('NFKC').replace(/[٠-٩۰-۹०-९০-৯๐-๙]/g,c=>String(c.codePointAt(0)-[0x660,0x6f0,0x966,0x9e6,0xe50].find(n=>c.codePointAt(0)>=n&&c.codePointAt(0)<=n+9)));
 const normal=s=>digits(s).toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[\p{P}\p{S}]+/gu,' ').trim().replace(/\s+/g,' ');
 const compact=s=>normal(s).replace(/\s/g,'');
 // Exact additional common variants: no substring matching, no interpreting unrelated requests.
 const synonyms={
  en:{boiler:[['turn on water heater','turn on the water heater','heat water','start water heating'],['turn off water heater','turn off the water heater']],music:[['start music','turn on music','play the music'],['stop music','turn off music','pause the music']],blinds:[['raise the blinds','open blinds'],['lower the blinds','close blinds']],tint:[['tint the windows','dim the windows','darken windows'],['untint the windows','make windows clear']],alarm:[['arm alarm','turn on security alarm'],['disarm alarm','turn off security alarm']],locks:[['lock all locks','close all locks','lock all the doors','lock every door'],['unlock all locks','unlock all the doors']],eco:[['enable eco mode','turn on energy saving','turn on eco mode'],['disable eco mode','turn off energy saving','turn off eco mode']],vent:[['start ventilation','ventilation on'],['stop ventilation','ventilation off']],ac:[['turn on ac','start air conditioning'],['turn off ac','stop air conditioning']],air:[['start air purifier'],['stop air purifier']],vacuum:[['start the robot vacuum','turn on robot vacuum'],['stop the robot vacuum','turn off robot vacuum']],bedroom:[['turn the bedroom light on','turn on the bedroom light'],['turn the bedroom light off','turn off the bedroom light']]},
  uk:{boiler:[['увімкни бойлер','включи бойлер','підігрій воду','нагріти воду'],['вимкни бойлер','виключи бойлер','зупини нагрів води']],music:[['включи музику','запусти музику','відтвори музику'],['вимкни музику','зупини музику','пауза музики']],blinds:[['підніми жалюзі','відчини жалюзі'],['опусти жалюзі','зачини жалюзі']],tint:[['зроби вікна темними','затемнення вікон увімкни'],['освітли вікна','вимкни затемнення вікон']],alarm:[['постав дім на охорону','активуй сигналізацію','увімкни сигналізацію'],['зніми дім з охорони','деактивуй сигналізацію','вимкни сигналізацію']],locks:[['закрий усі замки','закрий всі замки','замкни всі замки','замкни усі двері','зачини всі двері'],['відкрий усі замки','відкрий всі замки','відімкни усі двері']],eco:[['увімкни екорежим','включи режим енергозбереження'],['вимкни екорежим','виключи режим енергозбереження']],vent:[['включи вентиляцію'],['виключи вентиляцію']],ac:[['включи кондиціонер'],['виключи кондиціонер']],air:[['включи очищувач повітря'],['виключи очищувач повітря']],vacuum:[['увімкни робот пилосос'],['вимкни робот пилосос']],bedroom:[['включи світло в спальні','увімкни світло в спальні'],['виключи світло в спальні','вимкни світло в спальні']]},
  ru:{boiler:[['включи бойлер','подогрей воду','нагрей горячую воду','нагрев воды включи'],['выключи бойлер','прекрати нагрев воды']],music:[['запусти музыку','воспроизведи музыку','играй музыку'],['выключи музыку','останови музыку','пауза музыки']],blinds:[['подними жалюзи'],['опусти жалюзи']],tint:[['сделай окна темными','затонируй окна'],['осветли окна','сними тонировку окон']],alarm:[['поставь дом на охрану','включи сигнализацию','активируй сигнализацию','поставь на охрану'],['сними дом с охраны','выключи сигнализацию','сними с охраны']],locks:[['закрой все замки','замкни все двери','запри все замки','закрой все двери'],['открой все замки','разблокируй все двери']],eco:[['включи режим энергосбережения','включи эко режим','экономия энергии'],['выключи режим энергосбережения','выключи эко режим']],vent:[['запусти вентиляцию'],['останови вентиляцию']],ac:[['запусти кондиционер'],['останови кондиционер']],air:[['запусти очиститель воздуха'],['останови очиститель воздуха']],vacuum:[['включи робот пылесос','запусти пылесос'],['выключи робот пылесос','останови пылесос']],bedroom:[['зажги свет в спальне'],['погаси свет в спальне']]}
 };
 const tempSyn={en:['set the water temperature to','set boiler temperature to','set boiler temperature','set water temperature'],uk:['встанови температуру води на','встанови температуру бойлера','встанови температуру бойлера на','задати температуру води'],ru:['установи температуру воды на','установи температуру бойлера','установи температуру бойлера на','задай температуру воды']};
 const suffix=/^(?:\s*(?:c|°c|degrees? celsius|degrees?|градусів цельсія|градусів|градуса|градуси|градусов цельсия|градусов|градус|度|도|درجة))?$/iu;
 function parse(value,l='en',zoneState){
  const zone=g.SLSmartHomeZones?.parse(value,l,zoneState);if(zone)return zone;const scene=g.SLSmartHomeScenes?.parse(value,l);if(scene)return scene;const farm=g.SLSmartHomeFarm?.parse(value,l);if(farm)return farm;
  if(typeof value!=='string'||!value.trim()||value.length>160)return null;
  const lang=pick(l),p=pack(lang),q=normal(value).replace(/^sun\s+/u,''),match=compact(q);
  for(const color of colors){const phrase=p.fountainColorCommand.replace('{color}',p.fountainColors[color]);if(compact(phrase)===match)return {type:'dashboard',key:'fountainColor',value:color}}
  for(const key of keys){const def=p.devices[key];for(const i of [1,2])if([def[i],...(synonyms[lang]?.[key]?.[i-1]||[])].some(x=>compact(x)===match))return {type:'dashboard',key,value:i===1}}
  // Numeric target only: one two-digit integer within the simulated 35–60°C range.
  for(const [raw,key,min,max] of [[p.poolTemp,'poolTarget',24,32],...[p.boilerTemp,...(tempSyn[lang]||[])].map(v=>[v,'boilerTarget',35,60])]){
   const prefix=normal(raw);if(!q.startsWith(prefix))continue;
   const tail=q.slice(prefix.length).trim(),m=/^(\d{2})(.*)$/u.exec(tail);
   if(m&&suffix.test(m[2])){const target=Number(m[1]);if(target>=min&&target<=max)return {type:'dashboard',key,value:target}}
  }
  return null;
 }
 function initial(){return Object.assign({boilerTarget:45,poolTarget:28,fountainColor:'warm',...(g.SLSmartHomeZones?{zones:g.SLSmartHomeZones.initial()}: {}),...(g.SLSmartHomeScenes?{scenes:g.SLSmartHomeScenes.initial()}: {})},Object.fromEntries(keys.map(k=>[k,specs[k].initial])))}
 function valid(cmd){if(g.SLSmartHomeZones?.valid(cmd)||g.SLSmartHomeScenes?.valid(cmd))return true;if(g.SLSmartHomeFarm&&cmd?.type==='dashboard'&&cmd.key==='farm'&&['sensors','irrigation-start','irrigation-stop'].includes(cmd.value))return true;return !!cmd&&cmd.type==='dashboard'&&(keys.includes(cmd.key)&&typeof cmd.value==='boolean'||cmd.key==='boilerTarget'&&Number.isInteger(cmd.value)&&cmd.value>=35&&cmd.value<=60||cmd.key==='poolTarget'&&Number.isInteger(cmd.value)&&cmd.value>=24&&cmd.value<=32||cmd.key==='fountainColor'&&colors.includes(cmd.value))}
 function reduce(state,cmd){
  if(!valid(cmd))return state;
  if(g.SLSmartHomeZones?.valid(cmd))return {...state,zones:g.SLSmartHomeZones.reduce(state.zones,cmd)};if(g.SLSmartHomeScenes?.valid(cmd))return g.SLSmartHomeScenes.reduce(state,cmd);if(cmd.key==='farm')return state;
  const out={...state,[cmd.key]:cmd.value};
  // The eco scene virtually stops these simulated loads only. Never restores them automatically.
  if(cmd.key==='eco'&&cmd.value){for(const k of ['light','bedroom','boiler','pool','music','ac','vacuum','fountain','yardLight','fountainLight'])out[k]=false;if(g.SLSmartHomeZones)out.zones=g.SLSmartHomeZones.eco(out.zones)}
  return out;
 }
 const storageKey='sl-smart-home-demo-dashboard-v1'; // Demo-only tab session. No account or physical state.
 function sanitize(raw){const out={light:false,temperature:20,...initial()};if(raw&&typeof raw==='object'&&!Array.isArray(raw)){for(const k of ['light',...keys])if(typeof raw[k]==='boolean')out[k]=raw[k];if(Number.isInteger(raw.temperature)&&raw.temperature>=16&&raw.temperature<=28)out.temperature=raw.temperature;if(Number.isInteger(raw.boilerTarget)&&raw.boilerTarget>=35&&raw.boilerTarget<=60)out.boilerTarget=raw.boilerTarget;if(g.SLSmartHomeZones)out.zones=g.SLSmartHomeZones.sanitize(raw.zones);if(g.SLSmartHomeScenes)out.scenes=g.SLSmartHomeScenes.sanitize(raw.scenes);if(Number.isInteger(raw.poolTarget)&&raw.poolTarget>=24&&raw.poolTarget<=32)out.poolTarget=raw.poolTarget;if(colors.includes(raw.fountainColor))out.fountainColor=raw.fountainColor}return out}
 function restore(){try{return sanitize(JSON.parse(g.sessionStorage.getItem(storageKey)||'null'))}catch{return sanitize(null)}}
 function persist(state){try{g.sessionStorage.setItem(storageKey,JSON.stringify(sanitize(state)));return true}catch{return false}}
 function stateLabel(state,l,key){
  const p=pack(l),b=basePack(l),s=specs[key];if(!s)return '';
  const label=s.states?p[s.states[state[key]?0:1]]:b.ui[state[key]?10:11];return key==='boiler'?label+' · '+state.boilerTarget+' °C':key==='pool'?label+' · '+state.poolTarget+' °C':key==='fountainLight'?label+' · '+p.fountainColors[state.fountainColor||'warm']:label;
 }
 function describe(state,l,key,cmd){if(g.SLSmartHomeZones&&['zone','zoneConfig','zoneClarify'].includes(key))return g.SLSmartHomeZones.describe(state.zones,l,cmd);if(g.SLSmartHomeScenes&&['scene','lullaby'].includes(key))return g.SLSmartHomeScenes.describe(state,l,key);if(key==='farm')return g.SLSmartHomeFarm?.describe(cmd,l)||'';const p=pack(l);if(key==='boilerTarget')key='boiler';if(key==='poolTarget')key='pool';if(key==='fountainColor')key='fountainLight';return specs[key]?p.devices[key][0]+' — '+stateLabel(state,l,key):''}
 function summary(state,l){return keys.map(k=>describe(state,l,k)).concat(g.SLSmartHomeZones?.summary(state.zones,l)||[],g.SLSmartHomeScenes?.summary(state,l)||[]).join(' · ')}
 // Safe future-adapter metadata, NOT a transport or verified capability. No browser/device mapping is exposed.
 const schema=Object.freeze(Object.fromEntries(keys.map(k=>[k,Object.freeze({kind:specs[k].kind,mode:'simulation',value:'boolean'})])));
 const api={mode:'simulation',schema,parse,initial,valid,reduce,restore,persist,describe,summary,mount};g.SLSmartHomeDashboard=Object.freeze(api);
 function make(tag,cls='',copy=''){const n=d.createElement(tag);if(cls)n.className=cls;if(copy)n.textContent=copy;return n}
 function mount({results,onCommand,getLocale}){
  if(!d||!results||!onCommand||results.dataset.dashboardMounted)return null;
  results.dataset.dashboardMounted='true';results.classList.add('sh-dashboard-grid');
  const heading=make('div','sh-dash-heading'),title=make('h3'),notice=make('p');title.id='smart-home-dashboard-title';heading.append(title,notice);results.before(heading);results.setAttribute('aria-labelledby',title.id);
  const original=[...results.querySelectorAll(':scope > .sun-device')];if(original.length!==2)return null;
  const [light,temp]=original;light.classList.add('sh-dash-card');temp.classList.add('sh-dash-card');
  const buttons=(container, count=2)=>{const actions=make('div','sh-dash-actions');const list=[];for(let i=0;i<count;i++){const b=make('button','sh-dash-action');b.type='button';actions.append(b);list.push(b)}container.append(actions);return list};
  const lightButtons=buttons(light),tempButtons=buttons(temp);
  const cards={};
  for(const k of keys){const n=make('article','sh-dash-card'),icon=make('span','sun-device-icon',specs[k].icon),copy=make('div','sh-dash-copy'),name=make('strong'),value=make('output');icon.setAttribute('aria-hidden','true');value.setAttribute('aria-live','polite');copy.append(name,value);n.append(icon,copy);n.dataset.demoControl=k;const pair=buttons(n);let setpoint=null;
   if(k==='boiler'||k==='pool'){const row=make('div','sh-dash-actions sh-dash-setpoint'),delta=k==='pool'?1:5,down=make('button','sh-dash-step','− '+delta+'°'),up=make('button','sh-dash-step','+ '+delta+'°');down.type=up.type='button';row.append(down,up);n.append(row);setpoint=[down,up]}
   let colorSelect=null,swatch=null,note=null;
   if(k==='fountain'){note=make('small','sh-dash-note');n.append(note)}
   if(k==='fountainLight'){const line=make('div','sh-dash-actions sh-dash-color'),label=make('label');colorSelect=make('select');colorSelect.id='smart-home-fountain-color';label.htmlFor=colorSelect.id;swatch=make('span','sh-dash-swatch');swatch.setAttribute('aria-hidden','true');line.append(label,colorSelect,swatch);n.append(line);colorSelect._label=label}
   results.append(n);cards[k]={n,name,value,pair,setpoint,colorSelect,swatch,note};
  }
  const scenes=g.SLSmartHomeScenes?.mount({results,getLocale,onCommand})||null;const zones=g.SLSmartHomeZones?.mount({results,getLocale,onCommand})||null;
  const chip=(b,label,phrase,current=false,forced=null)=>{b.textContent=label;b.title=phrase;b.setAttribute('aria-label',phrase);b.setAttribute('aria-pressed',String(current));b.onclick=()=>onCommand(phrase,forced)};
  const increment=(pair,old,min,max,prefix,step=5)=>{const nums=[Math.max(min,old-step),Math.min(max,old+step)]; // boiler step; caller supplies separate temperature increments.
   pair.forEach((b,i)=>{const phrase=prefix+' '+nums[i];b.disabled=nums[i]===old;b.title=phrase;b.setAttribute('aria-label',phrase);b.onclick=()=>onCommand(phrase)})};
  function paint(state){
   const l=getLocale(),p=pack(l),b=basePack(l),on=b.ui[10],off=b.ui[11];title.textContent=p.title;notice.textContent=p.notice;
   light.dataset.on=String(state.light);temp.dataset.on='true';chip(lightButtons[0],b.commands[0],b.commands[0],state.light);chip(lightButtons[1],b.commands[1],b.commands[1],!state.light);
   for(const [i,step] of [-1,1].entries()){const btn=tempButtons[i],value=Math.max(16,Math.min(28,state.temperature+step));btn.textContent=(step<0?'−':'+')+' 1°';btn.disabled=value===state.temperature;const phrase=b.commands[2]+' '+value;btn.title=phrase;btn.setAttribute('aria-label',phrase);btn.onclick=()=>onCommand(phrase)}
   for(const k of keys){const {n,name,value,pair,setpoint,colorSelect,swatch,note}=cards[k],def=p.devices[k];n.dataset.on=String(state[k]);name.textContent=def[0];value.textContent=stateLabel(state,l,k);
    chip(pair[0],def[1],def[1],!!state[k],{type:'dashboard',key:k,value:true});chip(pair[1],def[2],def[2],!state[k],{type:'dashboard',key:k,value:false});
    if(setpoint&&k==='boiler')increment(setpoint,state.boilerTarget,35,60,p.boilerTemp);if(setpoint&&k==='pool')increment(setpoint,state.poolTarget,24,32,p.poolTemp,1);if(note)note.textContent=p.fountainNote;
    if(colorSelect){colorSelect._label.textContent=p.fountainColorLabel;colorSelect.replaceChildren();for(const c of colors){const opt=make('option','',p.fountainColors[c]);opt.value=c;colorSelect.append(opt)}colorSelect.value=state.fountainColor||'warm';swatch.dataset.color=colorSelect.value;swatch.dataset.on=String(state[k]);colorSelect.onchange=()=>{const c=colorSelect.value;if(!colors.includes(c))return;const phrase=p.fountainColorCommand.replace('{color}',p.fountainColors[c]);onCommand(phrase,{type:'dashboard',key:'fountainColor',value:c})}}
   }
   zones?.paint(state.zones);scenes?.paint(state);
  }
  return Object.freeze({paint});
 }
})(window,typeof document==='undefined'?null:document);
