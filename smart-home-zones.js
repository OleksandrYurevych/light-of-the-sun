/* Virtual zoning: configurable local demo rooms, heat, lighting, accent light and per-floor extraction. Never calls any device/transport. */
(function(g,d){'use strict';
 const data=g.SLSmartHomeZoneText,base=g.SLSmartHomeSunText?.locales;if(!data||!base||g.SLSmartHomeZones)return;
 const floors=['ground','first','second'],rooms=['living','bedroom','kitchen','bath','custom'],types=['heat','light','accent','extract','brightness'];
 const loc=l=>Object.hasOwn(data,l)?l:'en',pack=l=>data[loc(l)],labels=l=>base[loc(l)].ui;
 const digit=s=>String(s).normalize('NFKC').replace(/[٠-٩۰-۹०-९০-৯๐-๙]/g,c=>String(c.codePointAt(0)-[0x660,0x6f0,0x966,0x9e6,0xe50].find(n=>c.codePointAt(0)>=n&&c.codePointAt(0)<=n+9)));
 const norm=s=>digit(s).toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[\p{P}\p{S}]+/gu,'').replace(/\s/g,'');
 const cleanName=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/gu,'').trim().slice(0,40):'';
 const initial=()=>Object.fromEntries(floors.map(f=>[f,{extract:false,rooms:Object.fromEntries(rooms.map(r=>[r,{included:r!=='custom',name:'',heat:false,light:false,accent:false,brightness:100}]))}]));
 function sanitize(v){const z=initial();if(!v||typeof v!=='object'||Array.isArray(v))return z;for(const f of floors){const source=v[f];if(!source||typeof source!=='object')continue;if(typeof source.extract==='boolean')z[f].extract=source.extract;for(const r of rooms){const a=source.rooms?.[r],b=z[f].rooms[r];if(!a||typeof a!=='object')continue;if(typeof a.included==='boolean')b.included=a.included;b.name=cleanName(a.name);for(const k of ['heat','light','accent'])if(typeof a[k]==='boolean')b[k]=a[k]&&b.included;if(Number.isInteger(a.brightness)&&a.brightness>=0&&a.brightness<=100)b.brightness=a.brightness;if(b.brightness===0)b.light=false}}return z}
 const roomName=(p,z,f,r)=>z[f].rooms[r].name||p[r];
 const roomAt=(p,z,f,r)=>z[f].rooms[r].name||p[r+'At']||p[r];
 function zoneAt(p,z,f,r){return [r?roomAt(p,z,f,r):'',f?p[f+'At']:''].filter(Boolean).join(' ')}
 function phrase(l,z,t,f,r,on){const p=pack(l);const zone=zoneAt(p,z,f,r);return p[t==='brightness'?'brightnessCommand':t+(on?'On':'Off')].replace('{zone}',zone).replace('{value}',String(on)).replace(/\s+/gu,' ').trim()}
 const alias={
  en:{heatOn:['Turn on floor heating {zone}','Enable underfloor heating {zone}','Heat the floor {zone}'],heatOff:['Turn off floor heating {zone}','Disable underfloor heating {zone}'],extractOn:['Start exhaust ventilation {zone}','Turn on extraction {zone}'],extractOff:['Stop exhaust ventilation {zone}','Turn off extraction {zone}'],lightOn:['Turn on light {zone}','Turn on the light {zone}'],lightOff:['Turn off light {zone}','Turn off the light {zone}'],accentOn:['Turn on backlighting {zone}','Enable accent lights {zone}'],accentOff:['Turn off backlighting {zone}','Disable accent lights {zone}']},
  uk:{heatOn:['Увімкни теплу підлогу {zone}','Включи теплу підлогу {zone}','Включи підігрів підлоги {zone}','Увімкни обігрів підлоги {zone}'],heatOff:['Вимкни теплу підлогу {zone}','Виключи теплу підлогу {zone}','Виключи підігрів підлоги {zone}'],extractOn:['Увімкни витяжку {zone}','Включи витяжну вентиляцію {zone}','Включи витяжку {zone}'],extractOff:['Вимкни витяжку {zone}','Виключи витяжну вентиляцію {zone}'],lightOn:['Увімкни освітлення {zone}','Включи світло {zone}','Запали світло {zone}'],lightOff:['Вимкни освітлення {zone}','Виключи світло {zone}','Погаси світло {zone}'],accentOn:['Увімкни декоративну підсвітку {zone}','Включи підсвітку {zone}'],accentOff:['Вимкни декоративну підсвітку {zone}','Виключи підсвітку {zone}']},
  ru:{heatOn:['Включи подогрев пола {zone}','Включи подогрев полов {zone}','Включи подогрев теплого пола {zone}'],heatOff:['Выключи подогрев пола {zone}','Выключи подогрев полов {zone}'],extractOn:['Включи вытяжку {zone}','Запусти вытяжную вентиляцию {zone}'],extractOff:['Выключи вытяжку {zone}','Останови вытяжную вентиляцию {zone}'],lightOn:['Включи освещение {zone}','Зажги свет {zone}'],lightOff:['Выключи освещение {zone}','Погаси свет {zone}'],accentOn:['Включи декоративную подсветку {zone}','Включи фоновую подсветку {zone}'],accentOff:['Выключи декоративную подсветку {zone}','Выключи фоновую подсветку {zone}']}
 };
 const command=(type,floor,room,value)=>({type:'dashboard',key:'zone',value:{kind:type,floor,room,value}});
 const clarify=()=>({type:'dashboard',key:'zoneClarify',value:true});
 function parse(value,l='en',state){
  if(typeof value!=='string'||!value.trim()||value.length>160)return null;
  const p=pack(l),lang=loc(l),z=sanitize(state),q=norm(value).replace(/^sun(?=.)/u,''),hits=new Map();
  const add=(hit)=>hits.set(JSON.stringify(hit),hit);
  let raw=digit(value);if(/\d[.,]\d|\d\s+\d/u.test(raw))return null;
  if(lang==='uk'){const special=['Освіжи цокольний поверх','Освіжи перший поверх','Освіжи другий поверх'];const i=special.findIndex(s=>norm(s)===q);if(i>=0)return command('extract',floors[i],null,true)}
  if(lang==='ru'){const special=['Освежи цокольный этаж','Освежи первый этаж','Освежи второй этаж'];const i=special.findIndex(s=>norm(s)===q);if(i>=0)return command('extract',floors[i],null,true)}
  function test(k,zone,f,r,scope){
   if(k==='brightness'){
    if(!zone)return;const t=norm(p.brightnessCommand.replace('{zone}',zone).replace('{value}','zznumzz')),parts=t.split('zznumzz');if(parts.length!==2)return;
    if(q.startsWith(parts[0])&&q.endsWith(parts[1])){const end=parts[1].length?q.length-parts[1].length:q.length,v=q.slice(parts[0].length,end);if(/^\d{1,3}$/u.test(v)&&Number(v)<=100)add(scope==='ambiguous'?clarify():command(k,f,r,Number(v)))}
    return;
   }
   for(const turnOn of [true,false]){const key=k+(turnOn?'On':'Off');for(const template of [p[key],...(alias[lang]?.[key]||[])])if(norm(template.replace('{zone}',zone))===q){if(scope==='ambiguous')add(clarify());else add(command(k,f,r,turnOn))}}
  }
  // Whole floor commands are explicit. Heating, accent and extraction without a zone ask instead of changing anything.
  for(const k of ['heat','accent','extract'])test(k,'',null,null,'ambiguous');
  for(const f of floors){
   const fAt=p[f+'At'];for(const k of types)test(k,fAt,f,null,'floor');
   for(const r of rooms){
    const item=z[f].rooms[r];if(r==='custom'&&!item.name)continue;
    const rAt=roomAt(p,z,f,r),rName=roomName(p,z,f,r);const roomForms=[...new Set([rAt,rName])];
    for(const token of roomForms){for(const zone of [token+' '+fAt,fAt+' '+token])for(const k of ['heat','light','accent','brightness'])test(k,zone,f,r,'room')}
   }
  }
  // A bare room phrase may refer to one of several floors. Resolve only included, uniquely named locations.
  const byToken=new Map();for(const f of floors)for(const r of rooms){const item=z[f].rooms[r];if(r==='custom'&&!item.name)continue;
   for(const token of new Set([roomAt(p,z,f,r),roomName(p,z,f,r)])){const key=norm(token);if(!key)continue;if(!byToken.has(key))byToken.set(key,{token,items:[]});const a=byToken.get(key).items;if(item.included&&!a.some(x=>x[0]===f&&x[1]===r))a.push([f,r])}}
  for(const {token,items} of byToken.values()){const one=items.length===1;for(const k of ['heat','light','accent','brightness'])test(k,token,one?items[0][0]:null,one?items[0][1]:null,one?'room':'ambiguous')}
  if(hits.size===1)return [...hits.values()][0];if(hits.size>1)return clarify();return null;
 }
 function valid(cmd){if(!cmd||cmd.type!=='dashboard')return false;if(cmd.key==='zoneClarify')return cmd.value===true;
  const v=cmd.value;if(!v||typeof v!=='object'||!floors.includes(v.floor))return false;
  if(cmd.key==='zoneConfig')return rooms.includes(v.room)&&((typeof v.included==='boolean')||(typeof v.name==='string'&&v.name.length<=40));
  if(cmd.key!=='zone'||!types.includes(v.kind)||(v.room!==null&&!rooms.includes(v.room)))return false;
  if(v.kind==='extract'&&v.room!==null)return false;
  return v.kind==='brightness'?Number.isInteger(v.value)&&v.value>=0&&v.value<=100:typeof v.value==='boolean'
 }
 function reduce(state,cmd){if(!valid(cmd)||cmd.key==='zoneClarify')return state;const z=sanitize(state),v=cmd.value,f=z[v.floor];
  if(cmd.key==='zoneConfig'){const b=f.rooms[v.room];if(typeof v.name==='string')b.name=cleanName(v.name);if(typeof v.included==='boolean'){b.included=v.included;if(!b.included)b.heat=b.light=b.accent=false}return z}
  if(v.kind==='extract'){f.extract=v.value;return z}
  const targets=v.room?[v.room]:rooms;let changed=false;for(const r of targets){const b=f.rooms[r];if(!b.included)continue;b[v.kind]=v.value;changed=true;if(v.kind==='brightness')b.light=v.value>0;if(v.kind==='light'&&v.value&&b.brightness===0)b.brightness=100}return changed?z:state
 }
 const activeRooms=(z,f)=>rooms.filter(r=>z[f].rooms[r].included);
 function aggregate(z,f,key){const target=activeRooms(z,f);if(!target.length)return 'none';const values=target.map(r=>z[f].rooms[r][key]);return values.every(v=>v===values[0])?values[0]:'mixed'}
 function stateLabel(p,b,v){return v==='none'?p.none:v==='mixed'?p.mixed:v?b[10]:b[11]}
 function describe(state,l,cmd){const p=pack(l),b=labels(l),z=sanitize(state);if(cmd?.key==='zoneClarify')return p.clarify;if(!valid(cmd))return p.clarify;
  const v=cmd.value,f=z[v.floor],name=p[v.floor]+(v.room?' · '+roomName(p,z,v.floor,v.room):'');
  if(cmd.key==='zoneConfig')return name;
  if(v.kind==='extract')return name+' · '+p.extract+' — '+stateLabel(p,b,f.extract);
  if(v.room&&!f.rooms[v.room].included)return p.clarify;
  const val=v.room?f.rooms[v.room][v.kind]:aggregate(z,v.floor,v.kind),title=v.kind==='heat'?p.title:v.kind==='light'?p.lighting:v.kind==='accent'?p.accent:p.brightness;
  return name+' · '+title+' — '+(v.kind==='brightness'&&typeof val==='number'?val+'%':stateLabel(p,b,val))
 }
 function summary(state,l){const p=pack(l),b=labels(l),z=sanitize(state);return floors.map(f=>p[f]+': '+p.title+' '+stateLabel(p,b,aggregate(z,f,'heat'))+', '+p.lighting+' '+stateLabel(p,b,aggregate(z,f,'light'))+', '+p.accent+' '+stateLabel(p,b,aggregate(z,f,'accent'))+', '+p.extract+' '+stateLabel(p,b,z[f].extract)).join(' · ')}
 function eco(state){const z=sanitize(state);for(const f of floors)for(const r of rooms){const b=z[f].rooms[r];b.heat=b.light=b.accent=false}return z}
 function make(t,c='',v=''){const n=d.createElement(t);if(c)n.className=c;if(v)n.textContent=v;return n}
 function mount({results,getLocale,onCommand}){
  if(!d||!results||!onCommand||d.getElementById('smart-home-zones'))return null;
  const root=make('section','sh-zones');root.id='smart-home-zones';root.setAttribute('aria-labelledby','sh-zones-title');
  const title=make('h3'),note=make('p','sh-zone-note'),scale=make('p','sh-zone-example');title.id='sh-zones-title';root.append(title,note,scale);
  const tools=make('div','sh-zone-tools'),targetLabel=make('label'),target=make('select'),brightLabel=make('label'),bright=make('input'),brightOut=make('output'),nLabel=make('label'),rename=make('input'),applyName=make('button');
  target.id='sh-zone-target';targetLabel.htmlFor=target.id;bright.id='sh-zone-brightness';brightLabel.htmlFor=bright.id;bright.type='range';bright.min='0';bright.max='100';bright.step='1';brightOut.setAttribute('for',bright.id);rename.id='sh-zone-name';rename.type='text';rename.maxLength=40;rename.autocomplete='off';nLabel.htmlFor=rename.id;applyName.type='button';
  const field=(...ns)=>{const a=make('div','sh-zone-field');a.append(...ns);return a};const selectedPhrases=make('div','sh-zone-phrases sh-zone-selected-phrases');tools.append(field(targetLabel,target),field(brightLabel,bright,brightOut),field(nLabel,rename,applyName),selectedPhrases);root.append(tools);
  const grid=make('div','sh-zone-grid');root.append(grid);results.after(root);
  let current=initial();const refs={};
  const dispatch=(cmd,spoken='')=>onCommand(spoken,cmd);
  function group(container,k,f){const row=make('div','sh-zone-group'),label=make('span'),value=make('output'),a=make('button'),b=make('button');a.type=b.type='button';row.append(label,value,a,b);container.append(row);return {k,f,label,value,a,b}}
  for(const f of floors){const card=make('article','sh-zone-floor'),head=make('h4'),groups=make('div','sh-zone-groups');card.dataset.floor=f;card.append(head,groups);const actions=['heat','light','accent','extract'].map(k=>group(groups,k,f));const zoneList=make('div','sh-zone-rooms');card.append(zoneList);const roomRefs={};
   for(const r of rooms){const row=make('div','sh-zone-room'),id=make('label','sh-zone-room-label'),check=make('input'),name=make('strong'),heat=make('button'),light=make('button'),accent=make('button');check.type='checkbox';heat.type=light.type=accent.type='button';row.dataset.room=r;id.append(check,name);row.append(id,heat,light,accent);zoneList.append(row);roomRefs[r]={row,check,name,buttons:{heat,light,accent}}}
   const samples=make('div','sh-zone-phrases'),samplesList=['heat','light','accent','extract'].map(k=>{const e=make('small');samples.append(e);return [k,e]});card.append(samples);grid.append(card);refs[f]={head,actions,roomRefs,samplesList};
  }
  function choose(){const [f,r]=target.value.split(':');return [floors.includes(f)?f:'ground',rooms.includes(r)?r:null]}
  function syncTools(){const l=getLocale(),p=pack(l),b=labels(l),[f,r]=choose(),z=current;let included=r?z[f].rooms[r].included:activeRooms(z,f).length>0,val=r?z[f].rooms[r].brightness:aggregate(z,f,'brightness');
   bright.disabled=!included;bright.value=String(typeof val==='number'?val:100);brightOut.textContent=typeof val==='number'?val+'%':val==='none'?p.none:p.mixed;
   bright.setAttribute('aria-valuetext',brightOut.textContent);rename.disabled=!r;applyName.disabled=!r;rename.value=r?z[f].rooms[r].name:'';rename.placeholder=r?roomName(p,z,f,r):p.rename;
   selectedPhrases.replaceChildren(...['heat','light','accent',...(r?[]:['extract']),'brightness'].map(k=>make('small','','“'+phrase(l,z,k,f,r,k==='brightness'?50:true)+'”')));
  }
  target.addEventListener('change',syncTools);bright.addEventListener('input',()=>brightOut.textContent=bright.value+'%');bright.addEventListener('change',()=>{const [f,r]=choose(),v=Number(bright.value),l=getLocale();dispatch(command('brightness',f,r,v),phrase(l,current,'brightness',f,r,v))});
  applyName.addEventListener('click',()=>{const [f,r]=choose();if(!r)return;dispatch({type:'dashboard',key:'zoneConfig',value:{floor:f,room:r,name:cleanName(rename.value)}})});
  function paint(state){
   current=sanitize(state);const l=getLocale(),p=pack(l),b=labels(l);title.textContent='♨️ '+p.title+' · 💡 '+p.lighting;note.textContent=p.notice;scale.textContent=p.example+': 22 °C';
   targetLabel.textContent=p.target;brightLabel.textContent=p.brightness; nLabel.textContent=p.rename;applyName.textContent=b[7];
   const previous=target.value;target.replaceChildren();for(const f of floors){const opt=make('option','',p[f]);opt.value=f+':';target.append(opt);for(const r of rooms){const o=make('option','',p[f]+' · '+roomName(p,current,f,r));o.value=f+':'+r;target.append(o)}}target.value=previous||'ground:living';syncTools();
   for(const f of floors){const ref=refs[f];ref.head.textContent='🏠 '+p[f];
    for(const row of ref.actions){const k=row.k,v=k==='extract'?current[f].extract:aggregate(current,f,k),name=k==='heat'?p.title:k==='light'?p.lighting:k==='accent'?p.accent:p.extract;row.label.textContent=name;row.value.textContent=stateLabel(p,b,v);for(const [i,button] of [row.a,row.b].entries()){const on=i===0,spoken=phrase(l,current,k,f,null,on);button.textContent=b[on?10:11];button.disabled=k!=='extract'&&v==='none';button.setAttribute('aria-label',spoken);button.title=spoken;button.setAttribute('aria-pressed',String(v===on));button.onclick=()=>dispatch(command(k,f,null,on),spoken)}}
    for(const r of rooms){const rr=ref.roomRefs[r],v=current[f].rooms[r];rr.name.textContent=roomName(p,current,f,r);rr.check.checked=v.included;rr.check.setAttribute('aria-label',p.include+' · '+p[f]+' · '+roomName(p,current,f,r));rr.check.title=p.include;rr.check.onchange=()=>dispatch({type:'dashboard',key:'zoneConfig',value:{floor:f,room:r,included:rr.check.checked}});
     for(const [k,button] of Object.entries(rr.buttons)){const label=k==='heat'?'♨️ ':k==='light'?'💡 ':'✨ ',spoken=phrase(l,current,k,f,r,!v[k]);button.textContent=label+stateLabel(p,b,v[k]);button.disabled=!v.included;button.setAttribute('aria-pressed',String(v[k]));button.setAttribute('aria-label',spoken);button.title=spoken;button.onclick=()=>dispatch(command(k,f,r,!v[k]),spoken)}
    }
    for(const [k,node] of ref.samplesList)node.textContent='“'+phrase(l,current,k,f,k==='extract'?null:'bath',true)+'”';
   }
  }
  return Object.freeze({paint})
 }
 g.SLSmartHomeZones=Object.freeze({mode:'simulation',initial,sanitize,valid,parse,reduce,describe,summary,eco,phrase,mount})
})(window,typeof document==='undefined'?null:document);
