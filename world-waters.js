
const css=`
.water-view[hidden]{display:none!important}
.water-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.water-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.water-wide section{padding-inline:clamp(10px,3vw,30px)}
main.water-wide #education-tables{padding:clamp(10px,2vw,22px)}
.water-head,.water-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.water-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.water-filter,.water-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.water-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.water-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.water-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.water-search input::placeholder{color:#c5b49a}
.water-count,.water-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.water-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.water-group h3{margin:0;padding:13px;color:var(--water-color);font-size:17px;text-align:start}
.water-scroll{overflow-x:auto;padding:0 8px 8px}
.water-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.water-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.water-table th:first-child{width:24%}
.water-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.water-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.water-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.water-table tr:hover td{background:#352a38;border-color:#8b7149}
.water-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--water-color);border-radius:9px;color:var(--water-color);direction:ltr;unicode-bidi:isolate}
.water-mobile-label{display:none}
.water-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.water-back:focus-visible,.water-filter:focus-visible,.water-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.water-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.water-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.water-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.water-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};

export async function mountWorldWaters(select){
 const [payload,locales]=await Promise.all(['world-waters-data.json','world-waters-locales.json'].map(async file=>{const r=await fetch(new URL(file,import.meta.url));if(!r.ok)throw Error(file);return r.json()}));
 const {data,sources}=payload,root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('water-card'),view=document.getElementById('water-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+ `
 .water-table th:first-child{width:32%}.water-table th button{border:0;background:transparent;color:inherit;font:inherit;font-weight:650;cursor:pointer;padding:5px 0;text-align:start;width:100%;overflow-wrap:anywhere}
 .water-table th button:focus-visible,.water-sort:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}.water-table td:not(:first-child){font-variant-numeric:tabular-nums;unicode-bidi:plaintext}.water-sort{display:none;background:#201a28;color:#f4c66d;border:1px solid #9c7c45;border-radius:8px;padding:6px;font:inherit;margin:0 10px 6px;max-width:calc(100% - 20px)}
 .water-source{margin-inline-end:12px}.water-count{white-space:nowrap}.water-group h3{display:flex;gap:8px;align-items:center}
 @media(max-width:600px){.water-sort{display:block}.water-table th:first-child{width:auto}}
 `;document.head.append(style);
 const groups=['rivers','lakes','seas','oceans','falls'],colors=['#8ac9c2','#83bde7','#6ca8e8','#b39ce1','#e7c56b'],icons=['〰','◉','≈','🌐','💧'];
 const columns={rivers:['length','basin'],lakes:['length','area','depth'],seas:['area','depth'],oceans:['area','depth'],falls:['height']},units={length:'km',basin:'km²',area:'km²',depth:'m',height:'m'};
 const total=Object.values(data).reduce((n,r)=>n+r.length,0);
 let opened=false,filter='all',lang=select.value;const sorts={};
 for(const g of groups)sorts[g]={key:g==='rivers'?'length':g==='falls'?'height':'area',dir:-1};
 const head=make('div','water-head'),title=make('h2'),back=make('button','water-back');back.type='button';head.append(title,back);
 const filters=make('div','water-filters'),searchRow=make('div','water-search'),search=make('input'),count=make('span','water-count');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,count);
 const note=make('p','water-note'),results=make('div');view.append(head,filters,searchRow,note,results);
 const get=()=>locales[lang]||locales.en,norm=s=>String(s).toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').trim();
 const locale=()=>({uk:'uk-UA',no:'nb-NO',zh:'zh-CN',sr:'sr-Latn'}[lang]||lang);
 const number=v=>{if(v==null)return '—';try{return new Intl.NumberFormat(locale()).format(v)}catch{return String(v)}};
 function renderFilters(){const t=get();filters.replaceChildren();for(const key of ['all',...groups]){const b=make('button','water-filter',t[key]);b.type='button';b.setAttribute('aria-pressed',String(key===filter));b.onclick=()=>{filter=key;renderFilters();renderRows()};filters.append(b)}}
 function renderRows(){const t=get(),q=norm(search.value);results.replaceChildren();let hits=0;
 for(const [idx,group] of groups.entries()){if(filter!=='all'&&filter!==group)continue;const cols=columns[group],sort=sorts[group];
 const rows=data[group].map(([key,...values])=>({key,name:t.names[key]||locales.en.names[key],values})).filter(r=>!q||norm([r.name,locales.en.names[r.key],t[group]].join(' ')).includes(q));
 if(!rows.length)continue;hits+=rows.length;
 rows.sort((a,b)=>{if(sort.key==='name')return sort.dir*a.name.localeCompare(b.name,locale());const i=cols.indexOf(sort.key),x=a.values[i],y=b.values[i];if(x==null)return y==null?0:1;if(y==null)return -1;return sort.dir*(x-y)});
 const sec=make('div','water-group');sec.style.setProperty('--water-color',colors[idx]);const h=make('h3',null,icons[idx]+' '+t[group]+' · '+rows.length);sec.append(h);
 const mobileSort=make('select','water-sort');mobileSort.setAttribute('aria-label',t[group]);for(const k of ['name',...cols])for(const dir of [1,-1]){const opt=make('option',null,t[k]+(units[k]?' ('+units[k]+')':'')+(dir===1?' ↑':' ↓'));opt.value=k+':'+dir;opt.selected=k===sort.key&&dir===sort.dir;mobileSort.append(opt)}mobileSort.onchange=()=>{const [key,dir]=mobileSort.value.split(':');sorts[group]={key,dir:Number(dir)};renderRows()};sec.append(mobileSort);
 const scroll=make('div','water-scroll'),table=make('table','water-table'),thead=make('thead'),tr=make('tr');
 for(const k of ['name',...cols]){const th=make('th');th.scope='col';th.setAttribute('aria-sort',sort.key===k?(sort.dir===1?'ascending':'descending'):'none');const b=make('button',null,t[k]+(units[k]?' ('+units[k]+')':'')+(sort.key===k?(sort.dir===1?' ↑':' ↓'):''));b.type='button';b.onclick=()=>{sorts[group]={key:k,dir:sort.key===k?-sort.dir:k==='name'?1:-1};renderRows();const current=results.querySelector('[data-water-group="'+group+'"][data-water-col="'+k+'"]');if(current)current.focus({preventScroll:true})};b.dataset.waterGroup=group;b.dataset.waterCol=k;th.append(b);tr.append(th)}thead.append(tr);table.append(thead);
 const tbody=make('tbody');for(const r of rows){const row=make('tr');row.append(make('td',null,r.name));for(const [i,k] of cols.entries()){const td=make('td');td.append(make('span','water-mobile-label',t[k]),document.createTextNode(number(r.values[i])+' '+units[k]));row.append(td)}tbody.append(row)}table.append(tbody);scroll.append(table);sec.append(scroll);
 const refs=make('div','water-scroll');for(const [label,url] of sources[group]||[]){const a=make('a','water-source',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}sec.append(refs);results.append(sec);
 }count.textContent=hits+' / '+total}
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=total+' · '+groups.length;back.textContent='← '+t.back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);note.textContent=t.note;renderFilters();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('water-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);search.addEventListener('input',renderRows);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#world-waters')open();else layout();
}
