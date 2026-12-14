
const css=`
.fin-view[hidden]{display:none!important}
.fin-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.fin-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.fin-wide section{padding-inline:clamp(10px,3vw,30px)}
main.fin-wide #education-tables{padding:clamp(10px,2vw,22px)}
.fin-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.fin-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.fin-back,.fin-filter{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:7px 13px;cursor:pointer}
.fin-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.fin-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.fin-search{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0 15px}
.fin-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.fin-search input::placeholder{color:#c5b49a}
.fin-count{font-size:13px;color:#d5c4a6;white-space:nowrap;font-variant-numeric:tabular-nums}
.fin-glossary,.fin-topic{border:1px solid #80663f;border-radius:13px;background:#191622;margin:10px 0;overflow:hidden}
.fin-glossary summary,.fin-topic summary{display:flex;align-items:center;gap:10px;padding:12px 13px;cursor:pointer;color:#f4c66d;font-weight:650;list-style:none;text-align:start}
.fin-topic summary::-webkit-details-marker,.fin-glossary summary::-webkit-details-marker{display:none}
.fin-topic summary::after,.fin-glossary summary::after{content:'▾';margin-inline-start:auto;font-size:14px;color:#d8b16a;flex:none}
.fin-topic[open] summary::after,.fin-glossary[open] summary::after{content:'▴'}
.fin-topic summary:hover,.fin-glossary summary:hover{background:#332a2e}
.fin-icon{display:grid;place-items:center;border:1px solid var(--fin-color,#bf9c63);background:color-mix(in srgb,var(--fin-color,#bf9c63) 14%,#201a28);width:36px;height:36px;border-radius:9px;font-size:23px;flex:none;color:var(--fin-color,#bf9c63)}
.fin-topic-name{flex:1;overflow-wrap:anywhere}
.fin-topic-count{font-size:12px;color:#cab99c;font-weight:400;white-space:nowrap}
.fin-level{font-size:13px;color:#d8b16a;font-weight:700;letter-spacing:.02em;margin-top:22px}
.fin-scroll{overflow-x:auto;padding:0 9px 9px;overscroll-behavior-inline:contain}
.fin-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.fin-table th{font-size:12px;color:#c8b693;text-align:start;font-weight:600;padding:6px 9px}
.fin-table th:first-child{width:55%}
.fin-table td{background:#272132;vertical-align:middle;padding:10px 9px;border-block:1px solid #403548;font-size:13px}
.fin-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px}
.fin-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px;color:#d8cbb9;overflow-wrap:anywhere}
.fin-table tr:hover td{background:#352a38;border-color:#8b7149}
.fin-equation{display:block;color:#fff0c9;font:600 clamp(14px,2vw,18px)/1.5 'Cambria Math','STIX Two Math','DejaVu Sans',system-ui,sans-serif;direction:ltr;unicode-bidi:isolate;text-align:left;overflow-x:auto;white-space:nowrap;padding-bottom:2px;scrollbar-width:thin}
.fin-note{line-height:1.5;unicode-bidi:plaintext}
.fin-symbols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:6px;padding:8px 12px 14px}
.fin-symbols div{background:#292332;padding:8px;border-radius:8px;font-size:12px;color:#dcd0ba;display:flex;gap:8px;align-items:center}
.fin-symbols b{color:#f4c66d;font:700 15px 'Cambria Math',system-ui,sans-serif;direction:ltr;unicode-bidi:isolate;flex:none}
.fin-back:focus-visible,.fin-filter:focus-visible,.fin-topic summary:focus-visible,.fin-glossary summary:focus-visible,.fin-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:520px){.fin-table th:first-child{width:100%}.fin-table thead{display:none}.fin-table tr{display:block;margin:6px 0;background:#272132;border:1px solid #403548;border-radius:9px}.fin-table td{display:block;border:0!important;background:transparent!important;padding:8px 9px}.fin-table td:last-child{padding-top:0;font-size:12px}.fin-equation{font-size:16px}.fin-topic summary{padding:10px 8px;gap:7px}.fin-topic-count{font-size:11px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const palette=['#d6b56e','#8ac9c2','#b39ce1'];
export async function mountFinancialFormulas(select){
 const [payload,locales]=await Promise.all(['financial-formulas-data.json','financial-formulas-locales.json'].map(async file=>{const r=await fetch(new URL(file,import.meta.url));if(!r.ok)throw Error(file);return r.json()}));
 const {chapters,sources}=payload;
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('fin-card'),view=document.getElementById('fin-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css;document.head.append(style);
 let opened=false,level=0,lang=select.value;const expanded=new Set(['percent','compound']);const total=chapters.reduce((n,c)=>n+c[3].length,0);
 const head=make('div','fin-head'),title=make('h2'),back=make('button','fin-back');back.type='button';head.append(title,back);
 const filters=make('div','fin-filters'),searchRow=make('div','fin-search'),search=make('input'),count=make('span','fin-count');search.type='search';searchRow.append(search,count);
 const glossary=make('details','fin-glossary'),summary=make('summary'),symbols=make('div','fin-symbols');glossary.append(summary,symbols);
 const topics=make('div','fin-topics'),notice=make('p','fin-note'),refs=make('div','fin-note');notice.style.cssText='font-size:13px;color:#d5c4a6;line-height:1.5';for(const [label,url] of sources){const a=make('a',null,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='display:inline-block;color:#e8bd69;margin:6px 12px 6px 0;font-size:13px';refs.append(a)}view.append(head,filters,searchRow,notice,glossary,topics,refs);
 const get=()=>locales.ui[lang]||locales.ui.en;
 const dict=()=>locales.terms[lang]||locales.terms.en;
 const names=()=>locales.titles[lang]||locales.titles.en;
 const localizedNote=s=>s.replace(/@([a-z]+)/g,(_,k)=>dict()[k]||locales.terms.en[k]||k);
 const norm=s=>String(s).toLocaleLowerCase().normalize('NFKC').replace(/\s+/g,'');
 function renderFilters(){const t=get();filters.replaceChildren();for(const [i,label] of [t.all,t.basic,t.intermediate,t.advanced].entries()){const b=make('button','fin-filter',label);b.type='button';b.setAttribute('aria-pressed',String(i===level));b.onclick=()=>{level=i;renderFilters();renderTopics()};filters.append(b)}}
 function renderTopics(){const t=get(),nn=names(),q=norm(search.value),levelNames=[t.basic,t.intermediate,t.advanced];topics.replaceChildren();let hits=0,prev=0;
  for(let i=0;i<chapters.length;i++){const [key,difficulty,icon,rows]=chapters[i];if(level&&level!==difficulty)continue;const label=nn[locales.categories.indexOf(key)]||key;const whole=!q||norm(label).includes(q);const shown=whole?rows:rows.filter(([formula,note])=>norm(formula+' '+localizedNote(note)).includes(q));if(!shown.length)continue;hits+=shown.length;
   if(difficulty!==prev){topics.append(make('div','fin-level',difficulty+' · '+levelNames[difficulty-1]));prev=difficulty}
   const detail=make('details','fin-topic');detail.open=!!q||expanded.has(key);detail.addEventListener('toggle',()=>{if(search.value.trim())return;if(detail.open)expanded.add(key);else expanded.delete(key)});
   const sum=make('summary'),shape=make('span','fin-icon',icon);shape.setAttribute('aria-hidden','true');shape.style.setProperty('--fin-color',palette[difficulty-1]);sum.append(shape,make('span','fin-topic-name',label),make('span','fin-topic-count',shown.length));detail.append(sum);
   const scroll=make('div','fin-scroll'),table=make('table','fin-table'),thead=make('thead'),tr=make('tr');tr.append(make('th',null,t.formula),make('th',null,t.conditions));thead.append(tr);table.append(thead);const tbody=make('tbody');for(const [formula,note] of shown){const row=make('tr'),a=make('td'),b=make('td');const eq=make('span','fin-equation',formula);eq.dir='ltr';a.append(eq);if(note)b.append(make('span','fin-note',localizedNote(note)));else b.textContent='—';row.append(a,b);tbody.append(row)}table.append(tbody);scroll.append(table);detail.append(scroll);topics.append(detail);
  }count.textContent=hits+' / '+total;
 }
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent=total+' · '+chapters.length;back.textContent='← '+t.back;search.placeholder=t.search;search.setAttribute('aria-label',t.search);notice.textContent=dict().note;summary.textContent=t.symbols;symbols.replaceChildren();for(const [s,label] of [["PV",dict().present],["FV",dict().future],["r",dict().rate],["j",dict().annual],["t",dict().time],["n",dict().periodcount],["m",dict().frequency],["A",dict().payment],["I",dict().interest],["B",dict().balance],["g",dict().growth],["τ",dict().taxes],["CF",dict().flow],["σ",dict().volatility],["w",dict().weights],["pₖ",dict().probability],["NPV",dict().npv],["IRR",dict().irr],["ROI",dict().roi],["CAGR",dict().cagr],["EAR",dict().ear],["WACC",dict().wacc],["P",dict().price],["C",dict().coupon],["F",dict().face],["D",dict().dividend],["y",dict().yield],["CY, DY",dict().yield],["Pₖ",dict().principal],["π",dict().inflation]]){const item=make('div');item.append(make('b',null,s),make('span',null,label));symbols.append(item)}renderFilters();renderTopics()}
 function layout(){document.querySelector('main').classList.toggle('fin-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);search.addEventListener('input',renderTopics);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#financial-formulas')open();else layout();
}
