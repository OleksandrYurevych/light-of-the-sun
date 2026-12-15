
const css=`
.sol-view[hidden]{display:none!important}
.sol-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.sol-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.sol-wide section{padding-inline:clamp(10px,3vw,30px)}
main.sol-wide #education-tables{padding:clamp(10px,2vw,22px)}
.sol-head,.sol-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.sol-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.sol-filter,.sol-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.sol-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.sol-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.sol-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.sol-search input::placeholder{color:#c5b49a}
.sol-count,.sol-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.sol-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.sol-group h3{margin:0;padding:13px;color:var(--sol-color);font-size:17px;text-align:start}
.sol-scroll{overflow-x:auto;padding:0 8px 8px}
.sol-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.sol-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.sol-table th:first-child{width:24%}
.sol-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.sol-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.sol-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.sol-table tr:hover td{background:#352a38;border-color:#8b7149}
.sol-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--sol-color);border-radius:9px;color:var(--sol-color);direction:ltr;unicode-bidi:isolate}
.sol-mobile-label{display:none}
.sol-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.sol-back:focus-visible,.sol-filter:focus-visible,.sol-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.sol-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.sol-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.sol-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.sol-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};





const sub=s=>String(s).replace(/\d/g,x=>'₀₁₂₃₄₅₆₇₈₉'[Number(x)]);
const sup=s=>String(s).replace(/[\d+-]/g,x=>({'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻'})[x]);
export function ion([s,q]){return sub(s)+sup((Math.abs(q)===1?'':Math.abs(q))+(q>0?'+':'-'))}
const gcd=(a,b)=>b?gcd(b,a%b):a;
export function compound(c,a){const g=gcd(c[1],-a[1]),nc=-a[1]/g,na=c[1]/g;const part=(s,n)=>n===1?s:(/^[A-Z][a-z]?$/.test(s)?s:'('+s+')')+n;return part(c[0],nc)+part(a[0],na)}
const normalize=s=>String(s).normalize('NFKC').replace(/\s+/g,'').toLowerCase();
export async function mountSolubility(select){
 const [d,locales]=await Promise.all(['solubility-data.json','solubility-locales.json'].map(async f=>{const r=await fetch(new URL(f,import.meta.url));if(!r.ok)throw Error(f);return r.json()}));
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('sol-card'),view=document.getElementById('sol-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+
 '.sol-matrix{border-collapse:separate;border-spacing:3px;width:100%;min-width:1000px;direction:ltr;font-size:12px;color:#f8efd9;text-align:center}.sol-matrix th{background:#292334;color:#f4c66d;padding:8px 4px;min-width:54px;position:sticky;top:0;z-index:1}.sol-matrix th:first-child{position:sticky;left:0;z-index:2;min-width:120px;text-align:start}.sol-matrix td{padding:0}.sol-cell{display:block;width:100%;min-height:48px;padding:5px 2px;border:1px solid #ffffff25;border-radius:5px;font:inherit;cursor:pointer;white-space:nowrap}.sol-cell b{display:block;font-size:11px;opacity:.85}.sol-cell span{display:block;font-size:12px}.sol-S{background:#204b3c;color:#d0f5d9}.sol-M{background:#58451e;color:#ffe0a1}.sol-I{background:#522c39;color:#ffd3dd}.sol-R{background:#3b3b50;color:#dedbef}.sol-cell[aria-pressed=true]{outline:2px solid #f4c66d;outline-offset:-2px}.sol-cell:disabled{opacity:.17;cursor:default}.sol-legend{display:flex;flex-wrap:wrap;gap:7px;padding:10px 0}.sol-legend button{border:1px solid #ffffff38;border-radius:7px;padding:7px 9px;font:inherit;font-size:12px;cursor:pointer}.sol-legend button[aria-pressed=true]{outline:2px solid #f4c66d}.sol-detail{padding:12px;border:1px solid #80663f;background:#272132;border-radius:9px;color:#f8efd9;line-height:1.6;margin:10px 0}.sol-detail strong{color:#f4c66d;font-size:22px;direction:ltr;unicode-bidi:isolate}.sol-formula{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}.sol-eq{padding:9px 12px;color:#f8efd9;border-bottom:1px solid #403548;overflow-wrap:anywhere}.sol-scroll{max-height:70vh;overflow:auto}.sol-source{margin-inline-end:12px}.sol-matrix th small{display:block;font-weight:400;color:#d5c4a6;white-space:normal}.sol-matrix thead th:first-child{z-index:3}';document.head.append(style);
 let lang=select.value,opened=false,filter='all',status='all',selected=[0,0];const get=()=>locales[lang]||locales.en;
 const head=make('div','sol-head'),title=make('h2'),back=make('button','sol-back');back.type='button';head.append(title,back);
 const note=make('p','sol-note'),filters=make('div','sol-filters'),searchRow=make('div','sol-search'),search=make('input'),count=make('span','sol-count');search.type='search';count.setAttribute('aria-live','polite');searchRow.append(search,count);
 const legend=make('div','sol-legend'),detail=make('div','sol-detail');detail.setAttribute('aria-live','polite');const results=make('div'),refs=make('div');for(const [label,url] of d.sources){const a=make('a','sol-source',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}view.append(head,note,filters,searchRow,legend,detail,results,refs);
 const total=d.cations.length*d.anions.length+d.acids.length;
 function renderFilters(){const t=get();filters.replaceChildren();for(const k of ['all','salts','bases','acids']){const b=make('button','sol-filter',t[k]);b.type='button';b.setAttribute('aria-pressed',String(k===filter));b.onclick=()=>{filter=k;status='all';search.value='';renderFilters();renderRows()};filters.append(b)}legend.replaceChildren();for(const k of ['all','S','M','I','R']){const b=make('button',k==='all'?'sol-filter':'sol-'+k,k==='all'?t.all:k+' · '+t[k]);b.type='button';b.setAttribute('aria-pressed',String(status===k));b.onclick=()=>{status=k;renderFilters();renderRows()};legend.append(b)}}
 function renderDetail(){const t=get();detail.replaceChildren();if(!selected){detail.hidden=true;return}const [i,j]=selected,c=d.cations[j],a=d.anions[i],s=a[3][j];detail.hidden=false;detail.append(make('strong',null,sub(compound(c,a))),make('div','sol-formula',ion(c)+' / '+ion(a)),make('div',null,s+' · '+t[s]))}
 function renderRows(){const t=get(),q=normalize(search.value);results.replaceChildren();let hits=0;legend.hidden=filter==='acids';detail.hidden=filter==='acids';if(filter!=='acids'){
 const section=make('div','sol-group');section.style.setProperty('--sol-color','#8ac9c2');section.append(make('h3',null,filter==='bases'?t.bases:t.salts+' / '+t.bases));const scroll=make('div','sol-scroll'),table=make('table','sol-matrix'),thead=make('thead'),hr=make('tr'),corner=make('th',null,t.anion+' / '+t.cation);hr.append(corner);for(const c of d.cations){const th=make('th','sol-formula',ion(c));th.scope='col';hr.append(th)}thead.append(hr);table.append(thead);const body=make('tbody');for(const [i,a] of d.anions.entries()){if(filter==='bases'&&a[2]!=='hydroxide'||filter==='salts'&&a[2]==='hydroxide')continue;const row=make('tr'),th=make('th','sol-formula',ion(a));th.scope='row';const small=make('small',null,t[a[2]]);small.dir='auto';th.append(small);row.append(th);for(const [j,c] of d.cations.entries()){const formula=compound(c,a),s=a[3][j],match=(status==='all'||status===s)&&(!q||normalize([formula,ion(c),ion(a),t[a[2]],t[s]].join(' ')).includes(q));if(match)hits++;const td=make('td'),b=make('button','sol-cell sol-'+s);b.type='button';b.disabled=!match;b.title=sub(formula)+' — '+t[s];b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(selected?.[0]===i&&selected?.[1]===j));b.append(make('span',null,sub(formula)),make('b',null,s));b.onclick=()=>{selected=[i,j];renderDetail();for(const cell of table.querySelectorAll('.sol-cell[aria-pressed=true]'))cell.setAttribute('aria-pressed','false');b.setAttribute('aria-pressed','true')};td.append(b);row.append(td)}body.append(row)}table.append(body);scroll.append(table);section.append(scroll);results.append(section);renderDetail()}
 if(filter==='all'||filter==='acids'){const rows=d.acids.filter(([f,k,s])=>!q||normalize([f,t[k],t[s]].join(' ')).includes(q));hits+=rows.length;if(rows.length){const section=make('div','sol-group');section.style.setProperty('--sol-color','#e7c56b');section.append(make('h3',null,t.acids+' · '+rows.length));const table=make('table','sol-table'),thead=make('thead'),h=make('tr');for(const k of ['formula','acids']){const th=make('th',null,t[k]);th.scope='col';h.append(th)}thead.append(h);table.append(thead);const body=make('tbody');for(const [f,k,s] of rows){const tr=make('tr'),a=make('td','sol-formula',sub(f)),b=make('td');b.append(make('div',null,t[k]),make('div','sol-note',t[s]));tr.append(a,b);body.append(tr)}table.append(body);section.append(table);results.append(section)}}
 if(filter==='all'&&!q&&status==='all'){const section=make('div','sol-group');section.style.setProperty('--sol-color','#b39ce1');section.append(make('h3',null,t.examples));for(const [eq] of d.examples)section.append(make('div','sol-eq sol-formula',eq));results.append(section)}count.textContent=hits+' / '+total}
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=d.cations.length*d.anions.length+' · '+d.acids.length;back.textContent='← '+t.back;note.textContent=t.note;search.placeholder=t.search;search.setAttribute('aria-label',t.search);renderFilters();renderRows()}
 function layout(){document.querySelector('main').classList.toggle('sol-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 search.addEventListener('input',renderRows);card.addEventListener('click',open);back.addEventListener('click',close);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#solubility')open();else layout()
}
