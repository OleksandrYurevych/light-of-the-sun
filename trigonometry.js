
const css=`
.trig-view[hidden]{display:none!important}
.trig-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.trig-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.trig-wide section{padding-inline:clamp(10px,3vw,30px)}
main.trig-wide #education-tables{padding:clamp(10px,2vw,22px)}
.trig-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.trig-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.trig-back,.trig-filter{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:7px 13px;cursor:pointer}
.trig-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.trig-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.trig-search{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0 15px}
.trig-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.trig-search input::placeholder{color:#c5b49a}
.trig-count{font-size:13px;color:#d5c4a6;white-space:nowrap;font-variant-numeric:tabular-nums}
.trig-glossary,.trig-topic{border:1px solid #80663f;border-radius:13px;background:#191622;margin:10px 0;overflow:hidden}
.trig-glossary summary,.trig-topic summary{display:flex;align-items:center;gap:10px;padding:12px 13px;cursor:pointer;color:#f4c66d;font-weight:650;list-style:none;text-align:start}
.trig-topic summary::-webkit-details-marker,.trig-glossary summary::-webkit-details-marker{display:none}
.trig-topic summary::after,.trig-glossary summary::after{content:'▾';margin-inline-start:auto;font-size:14px;color:#d8b16a;flex:none}
.trig-topic[open] summary::after,.trig-glossary[open] summary::after{content:'▴'}
.trig-topic summary:hover,.trig-glossary summary:hover{background:#332a2e}
.trig-icon{display:grid;place-items:center;border:1px solid var(--trig-color,#bf9c63);background:color-mix(in srgb,var(--trig-color,#bf9c63) 14%,#201a28);width:36px;height:36px;border-radius:9px;font-size:23px;flex:none;color:var(--trig-color,#bf9c63)}
.trig-topic-name{flex:1;overflow-wrap:anywhere}
.trig-topic-count{font-size:12px;color:#cab99c;font-weight:400;white-space:nowrap}
.trig-level{font-size:13px;color:#d8b16a;font-weight:700;letter-spacing:.02em;margin-top:22px}
.trig-scroll{overflow-x:auto;padding:0 9px 9px;overscroll-behavior-inline:contain}
.trig-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.trig-table th{font-size:12px;color:#c8b693;text-align:start;font-weight:600;padding:6px 9px}
.trig-table th:first-child{width:55%}
.trig-table td{background:#272132;vertical-align:middle;padding:10px 9px;border-block:1px solid #403548;font-size:13px}
.trig-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px}
.trig-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px;color:#d8cbb9;overflow-wrap:anywhere}
.trig-table tr:hover td{background:#352a38;border-color:#8b7149}
.trig-equation{display:block;color:#fff0c9;font:600 clamp(14px,2vw,18px)/1.5 'Cambria Math','STIX Two Math','DejaVu Sans',system-ui,sans-serif;direction:ltr;unicode-bidi:isolate;text-align:left;overflow-x:auto;white-space:nowrap;padding-bottom:2px;scrollbar-width:thin}
.trig-note{line-height:1.5;unicode-bidi:plaintext}
.trig-symbols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:6px;padding:8px 12px 14px}
.trig-symbols div{background:#292332;padding:8px;border-radius:8px;font-size:12px;color:#dcd0ba;display:flex;gap:8px;align-items:center}
.trig-symbols b{color:#f4c66d;font:700 15px 'Cambria Math',system-ui,sans-serif;direction:ltr;unicode-bidi:isolate;flex:none}
.trig-back:focus-visible,.trig-filter:focus-visible,.trig-topic summary:focus-visible,.trig-glossary summary:focus-visible,.trig-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:520px){.trig-table th:first-child{width:100%}.trig-table thead{display:none}.trig-table tr{display:block;margin:6px 0;background:#272132;border:1px solid #403548;border-radius:9px}.trig-table td{display:block;border:0!important;background:transparent!important;padding:8px 9px}.trig-table td:last-child{padding-top:0;font-size:12px}.trig-equation{font-size:16px}.trig-topic summary{padding:10px 8px;gap:7px}.trig-topic-count{font-size:11px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const palette=['#d6b56e','#8ac9c2','#b39ce1'];
export async function mountTrigonometry(select){
 const [payload,locales]=await Promise.all(['trigonometry-data.json','trigonometry-locales.json'].map(async file=>{const r=await fetch(new URL(file,import.meta.url));if(!r.ok)throw Error(file);return r.json()}));
 const {chapters,angles,sources}=payload;
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('trig-card'),view=document.getElementById('trig-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+`
.trig-angle-table{border-collapse:collapse;width:100%;min-width:560px;color:#f8efd9;font-size:13px;text-align:center;direction:ltr;font-variant-numeric:tabular-nums}
.trig-angle-table th,.trig-angle-table td{padding:8px 7px;border:1px solid #514452;white-space:nowrap}.trig-angle-table thead th{color:#f4c66d;background:#322938;white-space:normal}.trig-angle-table tbody th{color:#f4c66d}.trig-angle-table tbody tr:nth-child(even){background:#272132}.trig-angle-table tbody tr:hover{background:#3a303e}.trig-legend{color:#d8cbb9;font-size:12px;margin:6px 12px 12px}
.trig-circle-content{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:10px;align-items:center;padding:8px 14px 14px}.trig-circle-svg svg,.trig-wave-svg svg{display:block;width:100%;max-height:230px}.trig-circle-controls{grid-column:1/-1;display:grid;gap:8px;color:#d8cbb9;font-size:13px}.trig-circle-controls input{width:100%;accent-color:#e8bd69}.trig-output{direction:ltr;unicode-bidi:isolate;text-align:center;overflow-wrap:anywhere;color:#fff0c9}.trig-visuals[hidden]{display:none!important}@media(max-width:520px){.trig-circle-content{grid-template-columns:1fr}}
`;document.head.append(style);
 let opened=false,level=0,lang=select.value;const expanded=new Set(['ratios','identities']);const total=chapters.reduce((n,c)=>n+c[3].length,0);
 const head=make('div','trig-head'),title=make('h2'),back=make('button','trig-back');back.type='button';head.append(title,back);
 const filters=make('div','trig-filters'),searchRow=make('div','trig-search'),search=make('input'),count=make('span','trig-count');search.type='search';searchRow.append(search,count);
 const glossary=make('details','trig-glossary'),summary=make('summary'),symbols=make('div','trig-symbols');glossary.append(summary,symbols);
 const topics=make('div','trig-topics'),notice=make('p','trig-note'),refs=make('div','trig-note');notice.style.cssText='font-size:13px;color:#d5c4a6;line-height:1.5';for(const [label,url] of sources){const a=make('a',null,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='display:inline-block;color:#e8bd69;margin:6px 12px 6px 0;font-size:13px';refs.append(a)}const visuals=make('div','trig-visuals'),anglePanel=make('details','trig-topic'),circlePanel=make('details','trig-topic');anglePanel.open=true;circlePanel.open=true;visuals.append(circlePanel,anglePanel);view.append(head,filters,searchRow,notice,glossary,visuals,topics,refs);
 const get=()=>locales.ui[lang]||locales.ui.en;
 const dict=()=>locales.terms[lang]||locales.terms.en;
 const names=()=>locales.titles[lang]||locales.titles.en;
 const localizedNote=s=>s.replace(/@([a-z]+)/g,(_,k)=>dict()[k]||locales.terms.en[k]||k);
 const norm=s=>String(s).toLocaleLowerCase().normalize('NFKC').replace(/\s+/g,'');
 
 function renderAngles(){
  const t=dict();anglePanel.replaceChildren();anglePanel.append(make('summary',null,t.values+' · '+angles.length));
  const scroll=make('div','trig-scroll'),table=make('table','trig-angle-table'),thead=make('thead'),tr=make('tr');
  for(const k of [t.degrees,t.radians,'sin','cos','tan','cot','sec','csc']){const th=make('th',null,k);th.scope='col';tr.append(th)}
  thead.append(tr);table.append(thead);const tbody=make('tbody');
  for(const r of angles){const row=make('tr');for(const [i,v] of r.entries()){const td=make(i===0?'th':'td',null,i===0?v+'°':String(v));if(i===0)td.scope='row';if(v==='—')td.title=t.undefined;row.append(td)}tbody.append(row)}
  table.append(tbody);scroll.append(table);anglePanel.append(scroll,make('p','trig-legend','— '+t.undefined));
 }
 let theta=45;
 function renderCircle(){
  const t=dict();circlePanel.replaceChildren();circlePanel.append(make('summary',null,t.unitcircle));
  const area=make('div','trig-circle-content'),canvas=make('div','trig-circle-svg'),wave=make('div','trig-wave-svg'),controls=make('div','trig-circle-controls'),label=make('label',null,t.angle+' · '+t.degrees),slider=make('input'),out=make('output','trig-output');
  slider.type='range';slider.min='0';slider.max='360';slider.step='1';slider.value=String(theta);slider.setAttribute('aria-label',t.angle+' · '+t.degrees);
  const numeric=v=>Math.abs(v)<1e-10?'0':Number(v.toFixed(4)).toString();
  function draw(){theta=Number(slider.value);const a=theta*Math.PI/180,cs=Math.cos(a),sn=Math.sin(a),x=110+80*cs,y=110-80*sn;
   const arc=theta===0?'':theta===360?'<circle cx="110" cy="110" r="23" fill="none" stroke="#e8bd69" stroke-width="2"/>':'<path d="M133 110 A23 23 0 '+(theta>180?1:0)+' 0 '+(110+23*cs)+' '+(110-23*sn)+'" fill="none" stroke="#e8bd69" stroke-width="2"/>';
   canvas.innerHTML='<svg viewBox="0 0 220 220" role="img" aria-label="cos θ, sin θ"><circle cx="110" cy="110" r="80" fill="#252032" stroke="#e8bd69" stroke-width="1.5"/><path d="M12 110H208M110 12V208" stroke="#8b8291"/><g fill="#d8cbb9" font-size="10"><text x="199" y="104">x</text><text x="117" y="15">y</text><text x="188" y="123">1</text><text x="22" y="123">−1</text><text x="115" y="34">1</text><text x="115" y="193">−1</text></g><path d="M110 110H'+x+'" stroke="#85c9c0" stroke-width="3"/><path d="M'+x+' 110V'+y+'" stroke="#b39ce1" stroke-width="3"/><path d="M110 110L'+x+' '+y+'" stroke="#e8bd69" stroke-width="2"/>'+arc+'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#fff0c9"/><text x="110" y="216" text-anchor="middle" fill="#d8cbb9" font-size="10">x = cos θ · y = sin θ</text></svg>';
   const pts=fn=>Array.from({length:121},(_,i)=>(18+284*i/120)+','+(65-43*fn(i*Math.PI/60))).join(' ');
   wave.innerHTML='<svg viewBox="0 0 320 150" role="img" aria-label="sin θ, cos θ"><path d="M18 15V108M18 65H302" stroke="#8b8291"/><path d="M18 22H302M18 108H302" stroke="#675c70" stroke-dasharray="3 4"/><polyline points="'+pts(Math.sin)+'" fill="none" stroke="#b39ce1" stroke-width="2.2"/><polyline points="'+pts(Math.cos)+'" fill="none" stroke="#85c9c0" stroke-width="2.2"/><line x1="'+(18+284*theta/360)+'" y1="15" x2="'+(18+284*theta/360)+'" y2="108" stroke="#e8bd69" stroke-dasharray="3 3"/><g fill="#d8cbb9" font-size="10"><text x="18" y="123">0</text><text x="89" y="123" text-anchor="middle">π/2</text><text x="160" y="123" text-anchor="middle">π</text><text x="231" y="123" text-anchor="middle">3π/2</text><text x="302" y="123" text-anchor="end">2π</text></g><text x="95" y="142" fill="#b39ce1" font-size="11">sin θ</text><text x="190" y="142" fill="#85c9c0" font-size="11">cos θ</text></svg>';
   out.textContent=theta+'° · sin θ = '+numeric(sn)+' · cos θ = '+numeric(cs)+' · tan θ = '+(Math.abs(cs)<1e-10?t.undefined:numeric(sn/cs));
  }
  slider.addEventListener('input',draw);controls.append(label,slider,out);area.append(canvas,wave,controls);circlePanel.append(area);draw();
 }
 function renderFilters(){const t=get();filters.replaceChildren();for(const [i,label] of [t.all,t.basic,t.intermediate,t.advanced].entries()){const b=make('button','trig-filter',label);b.type='button';b.setAttribute('aria-pressed',String(i===level));b.onclick=()=>{level=i;renderFilters();renderTopics()};filters.append(b)}}
 function renderTopics(){const t=get(),nn=names(),q=norm(search.value),levelNames=[t.basic,t.intermediate,t.advanced];topics.replaceChildren();visuals.hidden=!!q||level>1;let hits=0,prev=0;
  for(let i=0;i<chapters.length;i++){const [key,difficulty,icon,rows]=chapters[i];if(level&&level!==difficulty)continue;const label=nn[locales.categories.indexOf(key)]||key;const whole=!q||norm(label).includes(q);const shown=whole?rows:rows.filter(([formula,note])=>norm(formula+' '+localizedNote(note)).includes(q));if(!shown.length)continue;hits+=shown.length;
   if(difficulty!==prev){topics.append(make('div','trig-level',difficulty+' · '+levelNames[difficulty-1]));prev=difficulty}
   const detail=make('details','trig-topic');detail.open=!!q||expanded.has(key);detail.addEventListener('toggle',()=>{if(search.value.trim())return;if(detail.open)expanded.add(key);else expanded.delete(key)});
   const sum=make('summary'),shape=make('span','trig-icon',icon);shape.setAttribute('aria-hidden','true');shape.style.setProperty('--trig-color',palette[difficulty-1]);sum.append(shape,make('span','trig-topic-name',label),make('span','trig-topic-count',shown.length));detail.append(sum);
   const scroll=make('div','trig-scroll'),table=make('table','trig-table'),thead=make('thead'),tr=make('tr');tr.append(make('th',null,t.formula),make('th',null,t.conditions));thead.append(tr);table.append(thead);const tbody=make('tbody');for(const [formula,note] of shown){const row=make('tr'),a=make('td'),b=make('td');const eq=make('span','trig-equation',formula);eq.dir='ltr';a.append(eq);if(note)b.append(make('span','trig-note',localizedNote(note)));else b.textContent='—';row.append(a,b);tbody.append(row)}table.append(tbody);scroll.append(table);detail.append(scroll);topics.append(detail);
  }count.textContent=hits+' / '+total;
 }
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=total+' · '+chapters.length;back.textContent='← '+t.back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);notice.textContent=dict().righttriangle;renderAngles();renderCircle();summary.textContent=t.symbols;symbols.replaceChildren();for(const [s,label] of [["θ, α, β",dict().angle],["π rad",dict().radians],["R",dict().radius],["S",dict().area],["A",dict().amplitude],["T",dict().period],["k∈ℤ",dict().integer],["x∈ℝ",dict().real],["n∈ℕ",dict().natural],["i²=−1",dict().complex],["a,b,c",dict().righttriangle]]){const item=make('div');item.append(make('b',null,s),make('span',null,label));symbols.append(item)}renderFilters();renderTopics()}
 function layout(){document.querySelector('main').classList.toggle('trig-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);search.addEventListener('input',renderTopics);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#trigonometry')open();else layout();
}
