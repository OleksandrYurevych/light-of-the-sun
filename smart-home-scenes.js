/* Four always-selected local-only home scenes. No audio, surveillance, live sensor data, alarm/lock/safety changes, or device transport. */
(function(g,d){'use strict';
 const t=g.SLSmartHomeSceneText,b=g.SLSmartHomeSunText?.locales;if(!t||!b||g.SLSmartHomeScenes)return;
 const modes=['nature','quiet','party','attention'];const icons={nature:'🌿',quiet:'🌙',party:'🎉',attention:'🛡️'};
 const lang=l=>Object.hasOwn(t,l)?l:'en',pack=l=>t[lang(l)],base=l=>b[lang(l)].ui;
 const norm=s=>String(s||'').normalize('NFKC').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[\p{P}\p{S}\s]+/gu,'');
 const alias={en:{nature:['nature care mode','care mode','enable care mode','turn on care mode'],quiet:['quiet time','quiet mode','child mode','enable child mode','turn on quiet time'],party:['party mode','start party mode','turn on party mode'],attention:['heightened attention','attention mode','enable attention mode']},uk:{nature:['Режим догляду','Догляд','увімкни режим турботи'],quiet:['Тиха година','Дитячий режим','увімкни дитячий режим','включи тиху годину'],party:['Режим вечірки','Вечірка','включи режим вечірки'],attention:['Підвищена увага','режим підвищеної уваги','увімкни підвищену увагу'],lullabyOn:['Колискова','включи колискову'],lullabyOff:['виключи колискову','зупини колискову']},ru:{nature:['Режим ухода','Уход','включи режим заботы'],quiet:['Тихий час','Детский режим','включи детский режим'],party:['Режим вечеринки','Вечеринка'],attention:['Повышенное внимание','режим повышенного внимания'],lullabyOn:['Колыбельная','включи колыбельную песню'],lullabyOff:['останови колыбельную']}};
 const initial=()=>({mode:'nature',lullaby:false,volume:40});
 function sanitize(v){const s=initial();if(v&&typeof v==='object'){if(modes.includes(v.mode))s.mode=v.mode;if(typeof v.lullaby==='boolean')s.lullaby=v.lullaby&&s.mode==='quiet';if(Number.isInteger(v.volume)&&v.volume>=0&&v.volume<=100)s.volume=v.volume}return s}
 function parse(value,l='en'){if(typeof value!=='string'||value.length>160||!value.trim())return null;const p=pack(l),a=alias[lang(l)]||{},q=norm(value).replace(/^sun(?=.)/u,'');
  for(const m of modes)if([p[m+'Cmd'],...(a[m]||[])].some(v=>norm(v)===q))return {type:'dashboard',key:'scene',value:m};
  for(const [i,k] of ['lullabyOn','lullabyOff'].entries())if([p[k],...(a[k]||[])].some(v=>norm(v)===q))return {type:'dashboard',key:'lullaby',value:i===0};return null
 }
 function valid(c){return c?.type==='dashboard'&&(c.key==='scene'&&modes.includes(c.value)||c.key==='lullaby'&&typeof c.value==='boolean')}
 function reduce(state,c){if(!valid(c))return state;
  const old=sanitize(state.scenes),out={...state,scenes:{...old}};let mode=c.key==='scene'?c.value:c.value?'quiet':old.mode;out.scenes.mode=mode;if(c.key==='lullaby'&&!c.value){out.scenes.lullaby=false;return out}
  if(mode!=='quiet')out.scenes.lullaby=false;if(c.key==='lullaby')out.scenes.lullaby=c.value;
  if(mode==='quiet'){out.scenes.volume=15;out.music=false;out.vacuum=false;if(g.SLSmartHomeZones){out.zones=g.SLSmartHomeZones.sanitize(out.zones);for(const f of Object.values(out.zones))for(const r of Object.values(f.rooms))if(r.included&&r.light)r.brightness=Math.min(r.brightness,25)}}
  else if(mode==='party'){out.scenes.volume=65;out.music=true;out.light=true;if(g.SLSmartHomeZones){out.zones=g.SLSmartHomeZones.sanitize(out.zones);for(const f of Object.values(out.zones)){const r=f.rooms.living;if(r.included){r.light=true;r.accent=true;r.brightness=70}}}}
  // Care and attention are informational; no virtual or physical safety actuators are modified in any scene.
  return out
 }
 function describe(state,l,key){const p=pack(l),s=sanitize(state.scenes);return key==='lullaby'?p.lullaby+' — '+base(l)[s.lullaby?10:11]+' · '+p[s.mode]:p.title+' — '+p[s.mode]}
 function summary(state,l){const p=pack(l),s=sanitize(state.scenes);return p[s.mode]+' · '+p.volume+' '+s.volume+'% · '+p.overview+': '+p[s.mode==='party'||s.mode==='attention'?'enhanced':'calm']}
 function make(tag,c='',v=''){const n=d.createElement(tag);if(c)n.className=c;if(v)n.textContent=v;return n}
 function mount({results,getLocale,onCommand}){if(!d||!results||!onCommand||d.getElementById('sl-home-scenes'))return null;
  const root=make('section','sh-scenes');root.id='sl-home-scenes';root.setAttribute('aria-labelledby','sh-scenes-title');const title=make('h3'),note=make('p','sh-scene-note'),grid=make('div','sh-scene-options');title.id='sh-scenes-title';grid.setAttribute('role','group');grid.setAttribute('aria-labelledby',title.id);root.append(title,note,grid);results.before(root);
  const refs={};for(const m of modes){const button=make('button','sh-scene-choice'),icon=make('span','sh-scene-icon',icons[m]),label=make('span');button.type='button';icon.setAttribute('aria-hidden','true');button.append(icon,label);grid.append(button);refs[m]={button,label}}
  const info=make('div','sh-scene-info'),media=make('div','sh-scene-meter'),mediaLabel=make('span'),mediaValue=make('strong'),track=make('meter');track.min=0;track.max=100;media.append(mediaLabel,mediaValue,track);
  const lullaby=make('button','sh-scene-lullaby');lullaby.type='button';const sensor=make('div','sh-scene-sensor'),sensorLabel=make('span'),sensorValue=make('strong'),alert=make('div','sh-scene-alert'),alertTitle=make('strong'),alertNote=make('p'),farm=make('a','sh-scene-farm');farm.href='#sl-farm';sensor.append(sensorLabel,sensorValue);alert.append(alertTitle,alertNote);info.append(media,lullaby,sensor,alert,farm);root.append(info);
  function paint(state){const l=getLocale(),p=pack(l),ui=base(l),s=sanitize(state.scenes);title.textContent='☀ '+p.title;note.textContent=p.notice;
   for(const m of modes){const {button,label}=refs[m];label.textContent=p[m];button.setAttribute('aria-pressed',String(s.mode===m));button.title=p[m+'Cmd'];button.setAttribute('aria-label',p[m+'Cmd']);button.onclick=()=>onCommand(p[m+'Cmd'],{type:'dashboard',key:'scene',value:m})}
   mediaLabel.textContent=p.volume;mediaValue.textContent=s.volume+'%';track.value=s.volume;track.setAttribute('aria-label',p.volume);
   lullaby.textContent='🎵 '+p.lullaby+' · '+ui[s.lullaby?10:11];lullaby.title=p[s.lullaby?'lullabyOff':'lullabyOn'];lullaby.setAttribute('aria-label',lullaby.title);lullaby.setAttribute('aria-pressed',String(s.lullaby));lullaby.onclick=()=>onCommand(lullaby.title,{type:'dashboard',key:'lullaby',value:!s.lullaby});
   sensorLabel.textContent=p.overview;sensorValue.textContent=p[s.mode==='party'||s.mode==='attention'?'enhanced':'calm'];alertTitle.textContent=p.alertOverview;alertNote.textContent=p.noLive;farm.textContent='🌱 '+p.farm
  }
  return Object.freeze({paint})
 }
 g.SLSmartHomeScenes=Object.freeze({initial,sanitize,parse,valid,reduce,describe,summary,mount,mode:'simulation'})
})(window,typeof document==='undefined'?null:document);
