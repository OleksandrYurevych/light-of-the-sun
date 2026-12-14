
const css=`
.nut-view[hidden]{display:none!important}
.nut-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.nut-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.nut-wide section{padding-inline:clamp(10px,3vw,30px)}
main.nut-wide #education-tables{padding:clamp(10px,2vw,22px)}
.nut-head,.nut-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.nut-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.nut-filter,.nut-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.nut-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.nut-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.nut-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.nut-search input::placeholder{color:#c5b49a}
.nut-count,.nut-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.nut-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.nut-group h3{margin:0;padding:13px;color:var(--nut-color);font-size:17px;text-align:start}
.nut-scroll{overflow-x:auto;padding:0 8px 8px}
.nut-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.nut-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.nut-table th:first-child{width:24%}
.nut-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.nut-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.nut-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.nut-table tr:hover td{background:#352a38;border-color:#8b7149}
.nut-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--nut-color);border-radius:9px;color:var(--nut-color);direction:ltr;unicode-bidi:isolate}
.nut-mobile-label{display:none}
.nut-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.nut-back:focus-visible,.nut-filter:focus-visible,.nut-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.nut-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.nut-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.nut-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.nut-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
export async function mountNutrients(select){
 const [data,locales,common]=await Promise.all(['nutrients-data.json','nutrients-locales.json','chemistry-formulas-locales.json'].map(async file=>{const r=await fetch(new URL(file,import.meta.url));if(!r.ok)throw Error(file);return r.json()}));
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('nut-card'),view=document.getElementById('nut-view');
 if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css;document.head.append(style);
 const groups=['vitamins','minerals','trace'],colors=['#e7c56b','#8ac9c2','#b39ce1'];
 let opened=false,filter='all',lang=select.value;
 const head=make('div','nut-head'),title=make('h2'),back=make('button','nut-back');back.type='button';head.append(title,back);
 const filters=make('div','nut-filters'),searchRow=make('div','nut-search'),search=make('input'),count=make('span','nut-count');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,count);
 const note=make('p','nut-note'),results=make('div'),source=make('a','nut-source','NIH · Office of Dietary Supplements');source.href='https://ods.od.nih.gov/factsheets/list-VitaminsMinerals/';source.target='_blank';source.rel='noopener noreferrer';view.append(head,filters,searchRow,note,results,source);
 const get=()=>locales[lang]||locales.en,ui=()=>common.ui[lang]||common.ui.en;
 const norm=s=>String(s).toLocaleLowerCase().normalize('NFKC').trim();
 function renderFilters(){const t=get();filters.replaceChildren();for(const key of ['all',...groups]){const b=make('button','nut-filter',key==='all'?ui().all:t[key]);b.type='button';b.setAttribute('aria-pressed',String(key===filter));b.onclick=()=>{filter=key;renderFilters();renderRows()};filters.append(b)}}
 function renderRows(){const t=get(),q=norm(search.value);results.replaceChildren();let hits=0;
 for(const [idx,group] of groups.entries()){if(filter!=='all'&&filter!==group)continue;
 const rows=data.filter(r=>r[0]===group).map(([g,k,s,roles,foods])=>({name:g==='vitamins'?t.vitamin+' '+k:t[k],symbol:s||k,roles:roles.map(x=>t[x]).join(' · '),foods:foods.map(x=>t[x]).join(' · ')})).filter(r=>!q||norm([t[group],r.name,r.symbol,r.roles,r.foods].join(' ')).includes(q));
 if(!rows.length)continue;hits+=rows.length;
 const sec=make('section','nut-group');sec.style.setProperty('--nut-color',colors[idx]);sec.append(make('h3',null,t[group]+' · '+rows.length));
 const scroll=make('div','nut-scroll'),table=make('table','nut-table'),thead=make('thead'),tr=make('tr');for(const k of ['nutrient','roles','sources']){const th=make('th',null,t[k]);th.scope='col';tr.append(th)}thead.append(tr);table.append(thead);const tbody=make('tbody');
 for(const r of rows){const row=make('tr'),a=make('td'),b=make('td'),c=make('td');a.append(make('span','nut-bubble',r.symbol),document.createTextNode(r.name));b.append(make('span','nut-mobile-label',t.roles),document.createTextNode(r.roles));c.append(make('span','nut-mobile-label',t.sources),document.createTextNode(r.foods));row.append(a,b,c);tbody.append(row)}
 table.append(tbody);scroll.append(table);sec.append(scroll);results.append(sec);
 }count.textContent=hits+' / '+data.length}
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent='13 + 14';back.textContent='← '+ui().back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);note.textContent=t.note;renderFilters();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('nut-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);search.addEventListener('input',renderRows);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#vitamins-minerals')open();else layout();
}
