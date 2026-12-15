
const css=`
.mineral-view[hidden]{display:none!important}
.mineral-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.mineral-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.mineral-wide section{padding-inline:clamp(10px,3vw,30px)}
main.mineral-wide #education-tables{padding:clamp(10px,2vw,22px)}
.mineral-head,.mineral-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.mineral-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.mineral-filter,.mineral-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.mineral-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.mineral-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.mineral-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.mineral-search input::placeholder{color:#c5b49a}
.mineral-count,.mineral-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.mineral-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.mineral-group h3{margin:0;padding:13px;color:var(--mineral-color);font-size:17px;text-align:start}
.mineral-scroll{overflow-x:auto;padding:0 8px 8px}
.mineral-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.mineral-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.mineral-table th:first-child{width:24%}
.mineral-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.mineral-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.mineral-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.mineral-table tr:hover td{background:#352a38;border-color:#8b7149}
.mineral-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--mineral-color);border-radius:9px;color:var(--mineral-color);direction:ltr;unicode-bidi:isolate}
.mineral-mobile-label{display:none}
.mineral-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.mineral-back:focus-visible,.mineral-filter:focus-visible,.mineral-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.mineral-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.mineral-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.mineral-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.mineral-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};


export async function mountMineralogy(select){
 const [data,locales]=await Promise.all(['mineralogy-data.json','mineralogy-locales.json'].map(async f=>{const r=await fetch(new URL(f,import.meta.url));if(!r.ok)throw Error(f);return r.json()}));
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('mineral-card'),view=document.getElementById('mineral-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+`
 .mineral-table th:first-child{width:17%}.mineral-table th:nth-child(2){width:16%}.mineral-table th:nth-child(3){width:11%}.mineral-table th:nth-child(4){width:18%}.mineral-table th:nth-child(5){width:16%}
 .mineral-table th button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;text-align:start;padding:3px 0;overflow-wrap:anywhere}
 .mineral-formula{direction:ltr;unicode-bidi:isolate;font-size:15px;color:#f8efd9}.mineral-source{margin-inline-end:12px}.mineral-name{color:#f4c66d;text-decoration:underline;text-underline-offset:3px}.mineral-sort{font:inherit;color:#f4c66d;background:#201a28;border:1px solid #9c7c45;border-radius:8px;padding:8px;max-width:100%}.mineral-bar{height:4px;border-radius:4px;background:#514452;margin-top:5px;overflow:hidden}.mineral-bar span{display:block;height:100%;background:#8ac9c2}
 `;document.head.append(style);
 const groups=['silicates','sulfates','carbonates','halides','phosphates','oxides','native','sulfides'];
 let lang=select.value,opened=false,filter='all',key='hardness',dir=1;
 const head=make('div','mineral-head'),title=make('h2'),back=make('button','mineral-back');back.type='button';head.append(title,back);
 const filters=make('div','mineral-filters'),searchRow=make('div','mineral-search'),search=make('input'),sort=make('select','mineral-sort'),count=make('span','mineral-count');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,sort,count);
 const results=make('div'),refs=make('div','mineral-scroll');for(const [label,url] of data.sources){const a=make('a','mineral-source',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}view.append(head,filters,searchRow,results,refs);
 const get=()=>locales[lang]||locales.en,loc=()=>({no:'nb',sr:'sr-Latn',zh:'zh-CN'}[lang]||lang),norm=s=>String(s).normalize('NFKC').toLocaleLowerCase().trim();
 const number=n=>new Intl.NumberFormat(loc(),{maximumFractionDigits:1}).format(n);
 const cols=['name','formula','hardness','formation','geography','history'];
 function renderFilters(){const t=get();filters.replaceChildren();for(const g of ['all',...groups]){const b=make('button','mineral-filter',t[g]);b.type='button';b.setAttribute('aria-pressed',String(g===filter));b.onclick=()=>{filter=g;renderFilters();renderRows()};filters.append(b)}}
 function renderSort(){const t=get();sort.replaceChildren();sort.setAttribute('aria-label',t.hardness+' / '+t.name);for(const k of cols)for(const d of [1,-1]){const o=make('option',null,t[k]+(d===1?' ↑':' ↓'));o.value=k+':'+d;o.selected=k===key&&d===dir;sort.append(o)}}
 function renderRows(){const t=get(),q=norm(search.value);results.replaceChildren();const rows=data.rows.filter(r=>filter==='all'||r[1]===filter).map(([id,g,formula,lo,hi,formations,countries,event,url])=>({id,g,name:t.names[id],formula,hardness:lo,hi,formation:formations.map(k=>t[k]).join(' · '),geography:countries.map(k=>t.countries[k]).join(' · '),history:[t[event[0]],...event.slice(1)].join(' · '),url})).filter(r=>!q||norm([r.name,locales.en.names[r.id],t[r.g],r.formula,r.formation,r.geography,r.history].join(' ')).includes(q));
 rows.sort((a,b)=>dir*(key==='hardness'?a.hardness-b.hardness:String(a[key]).localeCompare(String(b[key]),loc())));
 count.textContent=rows.length+' / '+data.rows.length;
 const section=make('div','mineral-group');section.style.setProperty('--mineral-color','#8ac9c2');section.append(make('h3',null,t[filter]+' · '+rows.length));
 const scroll=make('div','mineral-scroll'),table=make('table','mineral-table'),thead=make('thead'),tr=make('tr');
 for(const k of cols){const th=make('th');th.scope='col';th.setAttribute('aria-sort',key===k?(dir===1?'ascending':'descending'):'none');const b=make('button',null,t[k]+(key===k?(dir===1?' ↑':' ↓'):''));b.type='button';b.onclick=()=>{dir=key===k?-dir:1;key=k;renderSort();renderRows()};th.append(b);tr.append(th)}thead.append(tr);table.append(thead);const tbody=make('tbody');
 for(const r of rows){const tr=make('tr');for(const [i,k] of cols.entries()){const td=make('td');if(i)td.append(make('span','mineral-mobile-label',t[k]));if(k==='name'){const a=make('a','mineral-name',r.name);a.href=r.url;a.target='_blank';a.rel='noopener noreferrer';td.append(a,make('div','mineral-note',t[r.g]))}else if(k==='hardness'){td.append(make('span','mineral-formula',number(r.hardness)+(r.hi!==r.hardness?'–'+number(r.hi):'')));const bar=make('div','mineral-bar'),fill=make('span');fill.style.width=(r.hi*10)+'%';bar.setAttribute('aria-hidden','true');bar.append(fill);td.append(bar)}else td.append(make('span',k==='formula'?'mineral-formula':'',r[k]));tr.append(td)}tbody.append(tr)}table.append(tbody);scroll.append(table);section.append(scroll);results.append(section)
 }
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=data.rows.length+' · '+groups.length;back.textContent='← '+t.back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);renderFilters();renderSort();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('mineral-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 sort.addEventListener('change',()=>{const [k,d]=sort.value.split(':');key=k;dir=Number(d);renderRows()});search.addEventListener('input',renderRows);card.addEventListener('click',open);back.addEventListener('click',close);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#mineralogy')open();else layout()
}
