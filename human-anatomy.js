
const css=`
.anat-view[hidden]{display:none!important}
.anat-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.anat-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.anat-wide section{padding-inline:clamp(10px,3vw,30px)}
main.anat-wide #education-tables{padding:clamp(10px,2vw,22px)}
.anat-head,.anat-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.anat-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.anat-filter,.anat-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.anat-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.anat-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.anat-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.anat-search input::placeholder{color:#c5b49a}
.anat-count,.anat-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.anat-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.anat-group h3{margin:0;padding:13px;color:var(--anat-color);font-size:17px;text-align:start}
.anat-scroll{overflow-x:auto;padding:0 8px 8px}
.anat-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.anat-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.anat-table th:first-child{width:24%}
.anat-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.anat-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.anat-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.anat-table tr:hover td{background:#352a38;border-color:#8b7149}
.anat-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--anat-color);border-radius:9px;color:var(--anat-color);direction:ltr;unicode-bidi:isolate}
.anat-mobile-label{display:none}
.anat-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.anat-back:focus-visible,.anat-filter:focus-visible,.anat-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.anat-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.anat-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.anat-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.anat-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};

export async function mountHumanAnatomy(select){
 const [data,locales]=await Promise.all(['human-anatomy-data.json','human-anatomy-locales.json'].map(async file=>{const r=await fetch(new URL(file,import.meta.url));if(!r.ok)throw Error(file);return r.json()}));
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('anat-card'),view=document.getElementById('anat-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+`
 .anat-table th:first-child{width:34%}.anat-table th:nth-child(2){width:29%}
 .anat-latin{direction:ltr;unicode-bidi:isolate;font-style:italic;color:#d7c9b4}.anat-source{margin-inline-end:14px}
 .anat-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:12px 0}.anat-stat{display:grid;gap:4px;place-items:center;text-align:center;background:#272132;border:1px solid #80663f;border-radius:12px;color:#f4c66d;padding:10px 6px;font:inherit;cursor:pointer;overflow-wrap:anywhere}.anat-stat b{font-size:22px}.anat-stat span{font-size:12px}.anat-stat[aria-pressed=true]{border-color:#f4c66d;background:#604a2b}@media(max-width:560px){.anat-summary{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;document.head.append(style);
 const groups=['systems','organs','bones','muscles'],colors=['#e7c56b','#db969a','#8ac9c2','#b39ce1'],icons=['◎','♥','◇','↗'];
 const total=groups.reduce((n,g)=>n+data.groups[g].length,0);
 let opened=false,filter='all',lang=select.value;
 const head=make('div','anat-head'),title=make('h2'),back=make('button','anat-back');back.type='button';head.append(title,back);
 const stats=make('div','anat-summary'),filters=make('div','anat-filters'),searchRow=make('div','anat-search'),search=make('input'),count=make('span','anat-count');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,count);
 const results=make('div'),refs=make('div','anat-scroll');for(const [label,url] of data.sources){const a=make('a','anat-source',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}view.append(head,stats,filters,searchRow,results,refs);
 const get=()=>locales[lang]||locales.en;
 const norm=s=>String(s).toLocaleLowerCase().normalize('NFC').trim();
 function choose(g){filter=g;renderFilters();renderRows()}
 function renderFilters(){const t=get();filters.replaceChildren();stats.replaceChildren();for(const key of ['all',...groups]){const b=make('button','anat-filter',t[key]);b.type='button';b.setAttribute('aria-pressed',String(key===filter));b.onclick=()=>choose(key);filters.append(b)}for(const [i,g] of groups.entries()){const b=make('button','anat-stat');b.type='button';b.setAttribute('aria-pressed',String(g===filter));b.append(make('b',null,icons[i]+' '+data.groups[g].length),make('span',null,t[g]));b.onclick=()=>choose(g);stats.append(b)}}
 function renderRows(){const t=get(),q=norm(search.value);results.replaceChildren();let hits=0;
 for(const [idx,g] of groups.entries()){if(filter!=='all'&&filter!==g)continue;
 const rows=data.groups[g].map(([id,latin,...roles])=>({id,latin,name:t.names[id],roles:roles.map(k=>t.functions[k]).join(' · ')})).filter(r=>!q||norm([r.name,r.latin,locales.en.names[r.id],r.roles,t[g]].join(' ')).includes(q));if(!rows.length)continue;hits+=rows.length;
 const sec=make('div','anat-group');sec.style.setProperty('--anat-color',colors[idx]);sec.append(make('h3',null,icons[idx]+' '+t[g]+' · '+rows.length));
 const scroll=make('div','anat-scroll'),table=make('table','anat-table'),thead=make('thead'),tr=make('tr');for(const k of ['name','latin','roles']){const th=make('th',null,t[k]);th.scope='col';tr.append(th)}thead.append(tr);table.append(thead);const tbody=make('tbody');
 for(const r of rows){const tr=make('tr'),a=make('td',null,r.name),b=make('td'),c=make('td');b.append(make('span','anat-mobile-label',t.latin),make('span','anat-latin',r.latin));c.append(make('span','anat-mobile-label',t.roles),document.createTextNode(r.roles));tr.append(a,b,c);tbody.append(tr)}
 table.append(tbody);scroll.append(table);sec.append(scroll);results.append(sec)
 }count.textContent=hits+' / '+total}
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=total+' · '+groups.length;back.textContent='← '+t.back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);renderFilters();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('anat-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);search.addEventListener('input',renderRows);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#human-anatomy')open();else layout();
}
