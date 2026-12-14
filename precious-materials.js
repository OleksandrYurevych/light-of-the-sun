
const css=`
.prec-view[hidden]{display:none!important}
.prec-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.prec-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.prec-wide section{padding-inline:clamp(10px,3vw,30px)}
main.prec-wide #education-tables{padding:clamp(10px,2vw,22px)}
.prec-head,.prec-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.prec-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.prec-filter,.prec-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.prec-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.prec-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.prec-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.prec-search input::placeholder{color:#c5b49a}
.prec-count,.prec-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.prec-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.prec-group h3{margin:0;padding:13px;color:var(--prec-color);font-size:17px;text-align:start}
.prec-scroll{overflow-x:auto;padding:0 8px 8px}
.prec-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.prec-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.prec-table th:first-child{width:24%}
.prec-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.prec-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.prec-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.prec-table tr:hover td{background:#352a38;border-color:#8b7149}
.prec-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--prec-color);border-radius:9px;color:var(--prec-color);direction:ltr;unicode-bidi:isolate}
.prec-mobile-label{display:none}
.prec-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.prec-back:focus-visible,.prec-filter:focus-visible,.prec-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.prec-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.prec-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.prec-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.prec-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};



export async function mountPreciousMaterials(select){
 const [d,l]=await Promise.all(['precious-materials-data.json','precious-materials-locales.json'].map(async f=>{const r=await fetch(new URL(f,import.meta.url));if(!r.ok)throw Error(f);return r.json()}));
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('prec-card'),view=document.getElementById('prec-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+`
 .prec-table th button{background:none;border:0;color:inherit;font:inherit;font-weight:650;text-align:start;cursor:pointer;padding:5px 0;width:100%;overflow-wrap:anywhere}
 .prec-sort{background:#201a28;color:#f4c66d;border:1px solid #9c7c45;border-radius:8px;padding:8px;font:inherit;max-width:100%;margin:0 10px 8px}
 .prec-table td{font-variant-numeric:tabular-nums}.prec-val{direction:ltr;unicode-bidi:isolate}.prec-swatch{display:inline-block;width:15px;height:15px;transform:rotate(45deg);border-radius:3px;border:1px solid #ffffff80;margin-inline-end:10px;vertical-align:middle}
 .prec-source{margin-inline-end:14px}.prec-table th:first-child{width:30%}
 `;document.head.append(style);
 const groups=['metals','gems','purity'],cols={metals:['name','symbol','atomic','density','melting'],gems:['name','hardness','formula'],purity:['karat','fineness','percent']};
 const units={density:'g/cm³',melting:'°C',percent:'%'},sorts={metals:{key:'name',dir:1},gems:{key:'hardness',dir:-1},purity:{key:'karat',dir:-1}};
 const total=groups.reduce((n,g)=>n+d[g].length,0);
 let opened=false,lang=select.value,filter='all';
 const head=make('div','prec-head'),title=make('h2'),back=make('button','prec-back');back.type='button';head.append(title,back);
 const filters=make('div','prec-filters'),searchRow=make('div','prec-search'),search=make('input'),count=make('span','prec-count');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,count);
 const note=make('p','prec-note'),results=make('div'),refs=make('div','prec-scroll');for(const [label,url] of d.sources){const a=make('a','prec-source',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}view.append(head,filters,searchRow,note,results,refs);
 const t=()=>l[lang]||l.en,locale=()=>({no:'nb',sr:'sr-Latn',zh:'zh-CN'}[lang]||lang);
 const num=v=>{try{return new Intl.NumberFormat(locale(),{maximumFractionDigits:2}).format(v)}catch{return String(v)}};
 const norm=s=>String(s).normalize('NFC').toLocaleLowerCase().trim();
 function renderFilters(){filters.replaceChildren();for(const g of ['all',...groups]){const b=make('button','prec-filter',t()[g]);b.type='button';b.setAttribute('aria-pressed',String(filter===g));b.onclick=()=>{filter=g;renderFilters();renderRows()};filters.append(b)}}
 function rowsFor(g){if(g==='metals')return d.metals.map(([symbol,atomic,density,melting])=>({id:symbol,name:t().names[symbol],symbol,atomic,density,melting}));if(g==='gems')return d.gems.map(([id,lo,hi,formula,color])=>({id,name:t().names[id],hardness:lo,hi,formula,color}));return d.purity.map(([karat,fineness,percent])=>({karat,fineness,percent}))}
 function display(r,k){if(k==='hardness')return num(r.hardness)+(r.hi===r.hardness?'':'–'+num(r.hi));if(typeof r[k]==='number')return num(r[k])+(units[k]?' '+units[k]:'');return r[k]}
 function renderRows(){const q=norm(search.value);results.replaceChildren();let hits=0;
 for(const g of groups){if(filter!=='all'&&filter!==g)continue;const s=sorts[g],columns=cols[g],rows=rowsFor(g).filter(r=>!q||norm([t()[g],r.id&&l.en.names[r.id],...columns.map(k=>display(r,k))].join(' ')).includes(q));if(!rows.length)continue;hits+=rows.length;
 rows.sort((a,b)=>s.dir*(typeof a[s.key]==='number'?a[s.key]-b[s.key]:String(a[s.key]).localeCompare(String(b[s.key]),locale())));
 const sec=make('div','prec-group');sec.style.setProperty('--prec-color',g==='gems'?'#a0cbd9':'#e7c56b');sec.append(make('h3',null,t()[g]+' · '+rows.length));
 const sort=make('select','prec-sort');sort.setAttribute('aria-label',t()[g]);for(const k of columns)for(const dir of [1,-1]){const o=make('option',null,t()[k]+(dir===1?' ↑':' ↓'));o.value=k+':'+dir;o.selected=s.key===k&&s.dir===dir;sort.append(o)}sort.onchange=()=>{const [key,dir]=sort.value.split(':');sorts[g]={key,dir:Number(dir)};renderRows()};sec.append(sort);
 const scroll=make('div','prec-scroll'),table=make('table','prec-table'),thead=make('thead'),tr=make('tr');
 for(const k of columns){const th=make('th');th.scope='col';th.setAttribute('aria-sort',s.key===k?(s.dir===1?'ascending':'descending'):'none');const b=make('button',null,t()[k]+(s.key===k?(s.dir===1?' ↑':' ↓'):''));b.type='button';b.onclick=()=>{sorts[g]={key:k,dir:s.key===k?-s.dir:k==='name'?1:-1};renderRows()};th.append(b);tr.append(th)}thead.append(tr);table.append(thead);
 const tbody=make('tbody');for(const r of rows){const tr=make('tr');for(const [i,k] of columns.entries()){const td=make('td');if(i)td.append(make('span','prec-mobile-label',t()[k]));if(k==='name'&&r.color){const sw=make('span','prec-swatch');sw.style.background=r.color;sw.setAttribute('aria-hidden','true');td.append(sw)}td.append(make('span',k==='name'?'':'prec-val',display(r,k)));tr.append(td)}tbody.append(tr)}table.append(tbody);scroll.append(table);sec.append(scroll);results.append(sec)
 }count.textContent=hits+' / '+total}
 function render(){lang=select.value;title.textContent=t().title;card.querySelector('strong').textContent=t().title;card.querySelector('small').textContent=total+' · 3';back.textContent='← '+t().back;note.textContent=t().note;search.placeholder=t().search;search.setAttribute('aria-label',t().search);renderFilters();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('prec-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);search.addEventListener('input',renderRows);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#precious-materials')open();else layout();
}
