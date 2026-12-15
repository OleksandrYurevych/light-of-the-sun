
const css=`
.astro-view[hidden]{display:none!important}
.astro-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.astro-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.astro-wide section{padding-inline:clamp(10px,3vw,30px)}
main.astro-wide #education-tables{padding:clamp(10px,2vw,22px)}
.astro-head,.astro-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.astro-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.astro-filter,.astro-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.astro-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.astro-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.astro-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.astro-search input::placeholder{color:#c5b49a}
.astro-count,.astro-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.astro-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.astro-group h3{margin:0;padding:13px;color:var(--astro-color);font-size:17px;text-align:start}
.astro-scroll{overflow-x:auto;padding:0 8px 8px}
.astro-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.astro-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.astro-table th:first-child{width:24%}
.astro-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.astro-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.astro-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.astro-table tr:hover td{background:#352a38;border-color:#8b7149}
.astro-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--astro-color);border-radius:9px;color:var(--astro-color);direction:ltr;unicode-bidi:isolate}
.astro-mobile-label{display:none}
.astro-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.astro-back:focus-visible,.astro-filter:focus-visible,.astro-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.astro-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.astro-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.astro-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.astro-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};



export async function mountAstronomy(select){
 const [data,locales]=await Promise.all(['astronomy-data.json','astronomy-locales.json'].map(async f=>{const r=await fetch(new URL(f,import.meta.url));if(!r.ok)throw Error(f);return r.json()}));
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('astro-card'),view=document.getElementById('astro-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+`
 .astro-table td,.astro-table th{font-variant-numeric:tabular-nums}.astro-value{direction:ltr;unicode-bidi:isolate}.astro-source{margin-inline-end:14px}
 .astro-table th button{background:none;color:inherit;border:0;font:inherit;cursor:pointer;text-align:start;padding:5px 0}.astro-table th button:focus-visible{outline:2px solid #e8bd69}
 .astro-planet{display:inline-block;width:21px;height:21px;border-radius:50%;margin-inline-end:8px;vertical-align:middle;border:1px solid #ffffff55;background:var(--planet);box-shadow:inset -5px -4px 7px #0005}
 .astro-orbit{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;padding:12px;color:#f8efd9}.astro-orbit button{display:grid;justify-items:center;align-items:center;gap:5px;background:#272132;color:#f8efd9;border:1px solid #80663f;border-radius:10px;padding:8px;font:inherit;font-size:12px;cursor:pointer;min-width:67px}.astro-orbit .astro-planet{margin:0}.astro-gloss{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;padding:12px;color:#d5c4a6;font-size:13px}.astro-gloss b{color:#f4c66d;direction:ltr;unicode-bidi:isolate}.astro-formulas td:first-child{font-size:15px;direction:ltr;unicode-bidi:isolate}.astro-glossary{border:1px solid #80663f;border-radius:10px;margin:12px 0;background:#201a28}.astro-glossary summary{cursor:pointer;color:#f4c66d;padding:10px}
 `;document.head.append(style);
 const groups=['planets','dwarfs','stars','formulas'],colors=['#8ac9c2','#b39ce1','#e7c56b','#a4c3e5'],planetColors=['#98918a','#e7c38e','#6399cb','#c96b48','#c2a17e','#dfca8b','#88c7ce','#426bb8'];
 let lang=select.value,opened=false,filter='all';const sorts={planets:{key:'distance',dir:1},dwarfs:{key:'distance',dir:1},stars:{key:'distanceStar',dir:1}};
 const formulaCount=data.chapters.reduce((n,c)=>n+c[1].length,0),total=data.planets.length+data.dwarfs.length+data.stars.length+formulaCount;
 const head=make('div','astro-head'),title=make('h2'),back=make('button','astro-back');back.type='button';head.append(title,back);
 const filters=make('div','astro-filters'),searchRow=make('div','astro-search'),search=make('input'),count=make('span','astro-count');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,count);
 const planetsStrip=make('div','astro-orbit'),gloss=make('details','astro-glossary'),results=make('div'),refs=make('div','astro-scroll');
 for(const [label,url] of data.sources){const a=make('a','astro-source',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}view.append(head,filters,searchRow,planetsStrip,gloss,results,refs);
 const get=()=>locales[lang]||locales.en,loc=()=>({no:'nb',sr:'sr-Latn',zh:'zh-CN'}[lang]||lang),norm=s=>String(s).normalize('NFKC').toLocaleLowerCase().trim();
 const num=v=>v==null?'—':new Intl.NumberFormat(loc(),{maximumFractionDigits:4}).format(v);
 const conditions=(s,t)=>s.replace(/@([a-z]+)/gi,(_,k)=>t[k]||k);
 function choose(g){filter=g;renderFilters();renderRows()}
 function renderFilters(){const t=get();filters.replaceChildren();for(const g of ['all',...groups]){const b=make('button','astro-filter',t[g]);b.type='button';b.setAttribute('aria-pressed',String(g===filter));b.onclick=()=>{search.value='';choose(g)};filters.append(b)}}
 function renderVisuals(){const t=get();planetsStrip.replaceChildren();for(const [i,r] of data.planets.entries()){const b=make('button');b.type='button';const orb=make('span','astro-planet');orb.style.setProperty('--planet',planetColors[i]);b.append(orb,make('span',null,t.names[r[0]]));b.onclick=()=>{search.value=t.names[r[0]];choose('planets')};planetsStrip.append(b)}
 gloss.replaceChildren(make('summary',null,t.symbols));const grid=make('div','astro-gloss');for(const [sym,term] of [['M, m','mass'],['R, r','radius'],['D','diameter'],['d','distanceStar'],['au','astrounit'],['ly','lightyear'],['yr','year'],['d (unit)','day'],['a','semimajor'],['e','eccentricity'],['P','orbit'],['p','parallax'],['v','velocity'],['T','temperature'],['λ','wavelength'],['ν','frequency'],['L','luminosity'],['m, M (mag)','magnitude'],['z','redshift'],['ρ','density']]){const cell=make('div');cell.append(make('b',null,sym+' — '),make('span',null,t[term]));grid.append(cell)}for(const value of ['c = 299 792 458 m/s','G ≈ 6.67430×10⁻¹¹ m³/(kg·s²)','h = 6.62607015×10⁻³⁴ J·s','σ ≈ 5.670374419×10⁻⁸ W/(m²·K⁴)','b ≈ 2.8977729×10⁻³ m·K'])grid.append(make('div',null,value));gloss.append(grid);
 }
 const tableCols={planets:[['name',''],['class',''],['diameter','km'],['mass','10²⁴ kg'],['distance','10⁶ km'],['orbit','d']],dwarfs:[['name',''],['distance','au'],['orbit','yr']],stars:[['name',''],['distanceStar','ly'],['spectral','']]};
 function tableRows(g,t){if(g==='planets')return data.planets.map(([id,k,diameter,mass,distance,orbit],i)=>({id,name:t.names[id],class:t[k],diameter,mass,distance,orbit,color:planetColors[i]}));if(g==='dwarfs')return data.dwarfs.map(([id,distance,orbit])=>({id,name:t.names[id],distance,orbit}));return data.stars.map(([id,distanceStar,spectral])=>({id,name:t.names[id],distanceStar,spectral}))}
 function renderRows(){const t=get(),q=norm(search.value);results.replaceChildren();let hits=0;planetsStrip.hidden=!!q||!['all','planets'].includes(filter);gloss.hidden=!!q||!['all','formulas'].includes(filter);
 for(const [idx,g] of groups.entries()){if(filter!=='all'&&filter!==g)continue;
 if(g==='formulas'){for(const [topic,items] of data.chapters){const rows=items.filter(([f,c])=>!q||norm([t.formulas,t[topic],f,conditions(c,t)].join(' ')).includes(q));if(!rows.length)continue;hits+=rows.length;const section=make('div','astro-group');section.style.setProperty('--astro-color',colors[idx]);section.append(make('h3',null,t[topic]+' · '+rows.length));const scroll=make('div','astro-scroll'),table=make('table','astro-table astro-formulas'),thead=make('thead'),h=make('tr');for(const k of ['formula','conditions']){const th=make('th',null,t[k]);th.scope='col';h.append(th)}thead.append(h);table.append(thead);const body=make('tbody');for(const [f,c] of rows){const tr=make('tr'),a=make('td',null,f),b=make('td');b.append(make('span','astro-mobile-label',t.conditions),make('span',null,conditions(c,t)||'—'));tr.append(a,b);body.append(tr)}table.append(body);scroll.append(table);section.append(scroll);results.append(section)}continue}
 const cols=tableCols[g],rows=tableRows(g,t).filter(r=>!q||norm([t[g],locales.en.names[r.id],...cols.map(([k])=>r[k])].join(' ')).includes(q));if(!rows.length)continue;hits+=rows.length;const s=sorts[g];rows.sort((a,b)=>{const x=a[s.key],y=b[s.key];if(x==null)return y==null?0:-1;if(y==null)return 1;return s.dir*(typeof x==='number'?x-y:String(x).localeCompare(String(y),loc()))});
 const section=make('div','astro-group');section.style.setProperty('--astro-color',colors[idx]);section.append(make('h3',null,t[g]+' · '+rows.length));const scroll=make('div','astro-scroll'),table=make('table','astro-table'),thead=make('thead'),h=make('tr');for(const [k,u] of cols){const th=make('th');th.scope='col';th.setAttribute('aria-sort',s.key===k?(s.dir===1?'ascending':'descending'):'none');const b=make('button',null,t[k]+(u?' ('+u+')':'')+(s.key===k?(s.dir===1?' ↑':' ↓'):''));b.type='button';b.onclick=()=>{sorts[g]={key:k,dir:s.key===k?-s.dir:1};renderRows()};th.append(b);h.append(th)}thead.append(h);table.append(thead);const body=make('tbody');for(const r of rows){const tr=make('tr');for(const [i,[k,u]] of cols.entries()){const td=make('td');if(i)td.append(make('span','astro-mobile-label',t[k]+(u?' ('+u+')':'')));if(k==='name'&&r.color){const orb=make('span','astro-planet');orb.style.setProperty('--planet',r.color);orb.setAttribute('aria-hidden','true');td.append(orb)}td.append(make('span',typeof r[k]==='number'?'astro-value':'',typeof r[k]==='number'||r[k]==null?num(r[k]):r[k]));tr.append(td)}body.append(tr)}table.append(body);scroll.append(table);section.append(scroll);results.append(section);
 }count.textContent=hits+' / '+total}
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=total+' · '+groups.length;back.textContent='← '+t.back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);renderFilters();renderVisuals();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('astro-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 search.addEventListener('input',renderRows);card.addEventListener('click',open);back.addEventListener('click',close);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#astronomy')open();else layout()
}
