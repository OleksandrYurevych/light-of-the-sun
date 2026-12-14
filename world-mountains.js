
const css=`
.mount-view[hidden]{display:none!important}
.mount-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.mount-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.mount-wide section{padding-inline:clamp(10px,3vw,30px)}
main.mount-wide #education-tables{padding:clamp(10px,2vw,22px)}
.mount-head,.mount-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.mount-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.mount-filter,.mount-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.mount-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.mount-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.mount-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.mount-search input::placeholder{color:#c5b49a}
.mount-count,.mount-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.mount-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.mount-group h3{margin:0;padding:13px;color:var(--mount-color);font-size:17px;text-align:start}
.mount-scroll{overflow-x:auto;padding:0 8px 8px}
.mount-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.mount-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.mount-table th:first-child{width:24%}
.mount-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.mount-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.mount-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.mount-table tr:hover td{background:#352a38;border-color:#8b7149}
.mount-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--mount-color);border-radius:9px;color:var(--mount-color);direction:ltr;unicode-bidi:isolate}
.mount-mobile-label{display:none}
.mount-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.mount-back:focus-visible,.mount-filter:focus-visible,.mount-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.mount-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.mount-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.mount-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.mount-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};


export async function mountWorldMountains(select){
 const [payload,locales]=await Promise.all(['world-mountains-data.json','world-mountains-locales.json'].map(async file=>{const r=await fetch(new URL(file,import.meta.url));if(!r.ok)throw Error(file);return r.json()}));
 const {data,sources}=payload,root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('mount-card'),view=document.getElementById('mount-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+`
 .mount-table th:first-child{width:32%}.mount-table th button{border:0;background:transparent;color:inherit;font:inherit;font-weight:650;cursor:pointer;padding:5px 0;text-align:start;width:100%;overflow-wrap:anywhere}
 .mount-table th button:focus-visible,.mount-sort:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}.mount-height{font-variant-numeric:tabular-nums;unicode-bidi:plaintext}.mount-sort{background:#201a28;color:#f4c66d;border:1px solid #9c7c45;border-radius:8px;padding:8px;font:inherit;max-width:100%}
 .mount-meter{height:4px;background:#44374a;border-radius:8px;margin-top:6px;overflow:hidden}.mount-meter span{display:block;height:100%;background:linear-gradient(90deg,#87bfc8,#e8bd69);border-radius:8px}
 .mount-source{margin-inline-end:12px}.mount-country{display:flex;flex-wrap:wrap;align-items:center;gap:5px}.mount-country img{width:20px;height:14px;object-fit:cover;border-radius:2px}
 @media(max-width:600px){.mount-table th:first-child{width:auto}}
 `;document.head.append(style);
 const regions=['asia','europe','africa','northamerica','southamerica','oceania','antarctica'];
 let opened=false,filter='all',lang=select.value,sortKey='elevation',dir=-1;
 const head=make('div','mount-head'),title=make('h2'),back=make('button','mount-back');back.type='button';head.append(title,back);
 const filters=make('div','mount-filters'),searchRow=make('div','mount-search'),search=make('input'),count=make('span','mount-count'),sort=make('select','mount-sort');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,sort,count);
 const note=make('p','mount-note'),results=make('div'),refs=make('div','mount-scroll');for(const [label,url] of sources){const a=make('a','mount-source',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}view.append(head,filters,searchRow,note,results,refs);
 const get=()=>locales[lang]||locales.en,norm=s=>String(s).toLowerCase().normalize('NFC').trim();
 const locale=()=>({uk:'uk-UA',no:'nb-NO',zh:'zh-CN',sr:'sr-Latn'}[lang]||lang);
 const number=v=>{try{return new Intl.NumberFormat(locale()).format(v)}catch{return String(v)}};
 const cols=['name','elevation','range','country'];
 const country=(t,codes)=>codes.length?codes.map(c=>t.countries[c]||c).join(' / '):t.antarctica;
 function renderFilters(){const t=get();filters.replaceChildren();for(const key of ['all','summits','eight',...regions]){const b=make('button','mount-filter',t[key]);b.type='button';b.setAttribute('aria-pressed',String(key===filter));b.onclick=()=>{filter=key;renderFilters();renderRows()};filters.append(b)}}
 function renderSort(){const t=get();sort.replaceChildren();sort.setAttribute('aria-label',t.elevation+' / '+t.name);for(const k of cols)for(const d of [1,-1]){const o=make('option',null,t[k]+(k==='elevation'?' (m)':'')+(d===1?' ↑':' ↓'));o.value=k+':'+d;o.selected=k===sortKey&&d===dir;sort.append(o)}}
 function renderRows(){const t=get(),q=norm(search.value);results.replaceChildren();
 const rows=data.filter(r=>filter==='all'||(filter==='summits'&&r[5]===1)||(filter==='eight'&&r[1]>=8000)||r[2]===filter).map(([id,elevation,region,range,codes,seven])=>({id,elevation,region,range:range?t[range]:'—',codes,country:country(t,codes),name:t.names[id],seven})).filter(r=>!q||norm([r.name,locales.en.names[r.id],t[r.region],r.range,r.country].join(' ')).includes(q));
 rows.sort((a,b)=>dir*(sortKey==='elevation'?a.elevation-b.elevation:String(a[sortKey]).localeCompare(String(b[sortKey]),locale())));
 count.textContent=rows.length+' / '+data.length;
 const sec=make('div','mount-group');sec.style.setProperty('--mount-color','#e7c56b');sec.append(make('h3',null,'⛰ '+t[filter]+' · '+rows.length));const scroll=make('div','mount-scroll'),table=make('table','mount-table'),thead=make('thead'),tr=make('tr');
 for(const k of cols){const th=make('th');th.scope='col';th.setAttribute('aria-sort',sortKey===k?(dir===1?'ascending':'descending'):'none');const b=make('button',null,t[k]+(k==='elevation'?' (m)':'')+(sortKey===k?(dir===1?' ↑':' ↓'):''));b.type='button';b.dataset.mountCol=k;b.onclick=()=>{dir=sortKey===k?-dir:k==='elevation'?-1:1;sortKey=k;renderSort();renderRows();results.querySelector('[data-mount-col="'+k+'"]')?.focus({preventScroll:true})};th.append(b);tr.append(th)}thead.append(tr);table.append(thead);
 const tbody=make('tbody');for(const r of rows){const row=make('tr'),name=make('td'),height=make('td','mount-height'),range=make('td'),place=make('td');name.append(document.createTextNode((r.seven?'★ ':'')+r.name),make('div','mount-note',t[r.region]));height.append(make('span','mount-mobile-label',t.elevation),document.createTextNode(number(r.elevation)+' m'));const meter=make('div','mount-meter'),bar=make('span');meter.setAttribute('aria-hidden','true');bar.style.width=(100*r.elevation/8849)+'%';meter.append(bar);height.append(meter);range.append(make('span','mount-mobile-label',t.range),document.createTextNode(r.range));place.append(make('span','mount-mobile-label',t.country));const cp=make('div','mount-country');if(r.codes.length){for(const code of r.codes){const item=make('span');item.textContent=t.countries[code]||code;cp.append(item)}}else cp.append(document.createTextNode(t.antarctica));place.append(cp);row.append(name,height,range,place);tbody.append(row)}table.append(tbody);scroll.append(table);sec.append(scroll);results.append(sec)}
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=data.length+' · '+regions.length;back.textContent='← '+t.back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);note.textContent='★ '+t.summits+' · '+t.note;renderFilters();renderSort();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('mount-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);search.addEventListener('input',renderRows);sort.addEventListener('change',()=>{const [k,d]=sort.value.split(':');sortKey=k;dir=Number(d);renderRows()});select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#world-mountains')open();else layout();
}
