
const css=`
#education-tables{min-width:0}
.pt-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin-top:18px}
.pt-card{font:inherit;cursor:pointer;min-width:0}
.pt-card .symbol{display:grid;place-items:center;width:52px;height:52px;color:#f4c66d}
.pt-card strong{overflow-wrap:anywhere}
.pt-card:focus-visible,.pt-back:focus-visible,.pt-cell:focus-visible,.pt-filter:focus-visible{outline:2px solid #ffde98;outline-offset:2px}
.pt-view[hidden],.pt-cards[hidden]{display:none!important}
main.pt-wide{width:min(100%,1560px);padding-inline:clamp(10px,2vw,30px)}
main.pt-wide section{padding-inline:clamp(10px,2vw,28px)}
main.pt-wide #education-tables{padding:clamp(10px,2vw,24px)}
.pt-view{text-align:start;margin-top:18px;min-width:0}
.pt-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.pt-back,.pt-filter{border:1px solid #957443;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;cursor:pointer;padding:7px 13px}
.pt-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.pt-search{display:flex;align-items:center;gap:10px;margin:14px 0;flex-wrap:wrap}
.pt-search input{flex:1;min-width:min(220px,100%);background:#14111c;border:1px solid #9c7c45;border-radius:12px;color:#fff3d9;font:inherit;padding:10px 12px}
.pt-search input::placeholder{color:#baa98e}
.pt-count{color:#c7b99d;font-size:13px;font-variant-numeric:tabular-nums}
.pt-legend{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 14px}
.pt-filter{font-size:12px;padding:5px 10px;display:flex;align-items:center;gap:7px}
.pt-filter[aria-pressed=true]{border-color:#f7d481;box-shadow:0 0 0 1px #f7d481}
.pt-dot{width:10px;height:10px;border-radius:3px;background:var(--pt-color);flex:none}
.pt-detail{border:1px solid #9c7c45;border-radius:14px;background:linear-gradient(115deg,#272132,#17131e);padding:12px 16px;display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:12px 0 16px;min-height:86px}
.pt-detail-badge{min-width:76px;height:76px;border:1px solid var(--pt-color);border-radius:12px;background:color-mix(in srgb,var(--pt-color) 20%,#17131e);display:grid;place-items:center;color:#fff3d9;font-size:32px;font-weight:800;direction:ltr}
.pt-detail-name{color:#f4c66d;font-size:21px;font-weight:700;margin-bottom:2px;overflow-wrap:anywhere}
.pt-detail-family{font-size:13px;color:#d2c5ad}
.pt-detail dl{display:flex;flex:1;gap:12px 22px;flex-wrap:wrap;margin:0}
.pt-detail dl div{min-width:85px;max-width:200px}
.pt-detail dt{font-size:12px;color:#d2c5ad;line-height:1.35}
.pt-detail dd{margin:4px 0 0;color:#fff3d9;font-weight:700;font-variant-numeric:tabular-nums}
.pt-scroll{overflow:auto;max-width:100%;padding:4px 4px 12px;overscroll-behavior-inline:contain;direction:ltr;scrollbar-color:#b08b4d #18141f}
.pt-grid{display:grid;grid-template-columns:24px repeat(18,minmax(58px,1fr));grid-template-rows:22px repeat(7,minmax(73px,auto)) 12px repeat(2,minmax(73px,auto));gap:4px;min-width:1140px}
.pt-grid-number{display:grid;place-items:center;font-size:11px;color:#c9b68d}
.pt-cell{display:flex;flex-direction:column;align-items:center;justify-content:space-between;min-width:0;min-height:73px;padding:5px 2px;background:color-mix(in srgb,var(--pt-color) 19%,#16131f);border:1px solid color-mix(in srgb,var(--pt-color) 74%,#453b4b);border-radius:7px;color:#fdf4e5;font:inherit;cursor:pointer;line-height:1.1;transition:transform .12s,opacity .12s,box-shadow .12s}
.pt-cell:hover{transform:translateY(-2px);box-shadow:0 0 13px color-mix(in srgb,var(--pt-color) 55%,transparent);z-index:1}
.pt-cell[aria-pressed=true]{border:2px solid #ffe3a0;box-shadow:0 0 10px #f4c66d77}
.pt-cell.pt-muted{opacity:.17}
.pt-z{font-size:10px;align-self:flex-start;margin-inline-start:4px;color:#e2d6c6}
.pt-symbol{font-size:clamp(18px,2vw,24px);font-weight:800;color:#fff;direction:ltr}
.pt-name{font-size:9px;line-height:1.1;max-width:100%;overflow-wrap:anywhere;text-align:center}
.pt-mass{font-size:9px;color:#d4c9ba;font-variant-numeric:tabular-nums;direction:ltr}
.pt-series{display:grid;place-items:center;border:1px dashed #92764c;border-radius:7px;color:#d6bb87;font-size:10px}
.pt-source{display:flex;justify-content:flex-end;gap:12px;margin-top:8px;font-size:12px}
@media(prefers-reduced-motion:reduce){.pt-cell{transition:none}.pt-cell:hover{transform:none}}
`;
const colors=['#ed936c','#eac75d','#73aedb','#83c99b','#dba1ed','#86cfd7','#d7a371','#e98da9','#98bbef'];
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
function position(n){
 if(n===1)return [1,1,8];if(n===2)return [1,18,5];
 if(n>=57&&n<=71)return [6,null,6];if(n>=89&&n<=103)return [7,null,7];
 let p,g;if(n<=10){p=2;g=n<=4?n-2:n+8}else if(n<=18){p=3;g=n<=12?n-10:n}else if(n<=36){p=4;g=n-18}else if(n<=54){p=5;g=n-36}else if(n<=86){p=6;g=n<=56?n-54:n-68}else{p=7;g=n<=88?n-86:n-100}
 return [p,g,g===1?0:g===2?1:g<=12?2:g===17?4:g===18?5:3];
}
export async function mountPeriodicTable(select){
 const [d,labels]=await Promise.all(['periodic-table-data.json','periodic-table-labels.json'].map(async file=>{const r=await fetch(new URL(file,import.meta.url));if(!r.ok)throw Error(file);return r.json()}));
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('pt-card'),view=document.getElementById('pt-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css;document.head.append(style);
 let lang=select.value,selected=1,family=-1,opened=false;
 const head=make('div','pt-head'),title=make('h2'),back=make('button','pt-back');back.type='button';head.append(title,back);
 const searchRow=make('div','pt-search'),search=make('input'),count=make('span','pt-count');search.type='search';searchRow.append(search,count);
 const legend=make('div','pt-legend'),detail=make('div','pt-detail');detail.setAttribute('aria-live','polite');
 const scroll=make('div','pt-scroll'),grid=make('div','pt-grid');scroll.append(grid);
 const source=make('div','pt-source'),iupac=make('a',null,'IUPAC'),wiki=make('a',null,'Wikidata');iupac.href='https://iupac.org/what-we-do/periodic-table-of-elements/';iupac.target='_blank';iupac.rel='noopener';wiki.target='_blank';wiki.rel='noopener';source.append(iupac,wiki);view.append(head,searchRow,legend,detail,scroll,source);
 const rows=d.symbols.map((symbol,i)=>({n:i+1,symbol,mass:d.weights[i],pos:position(i+1)}));
 const cells=[];
 function place(el,row,col){el.style.gridRow=String(row);el.style.gridColumn=String(col);grid.append(el)}
 for(let g=1;g<=18;g++)place(make('div','pt-grid-number',g),1,g+1);
 for(let p=1;p<=7;p++)place(make('div','pt-grid-number',p),p+1,1);
 place(make('div','pt-series','57–71'),7,4);place(make('div','pt-series','89–103'),8,4);
 for(const e of rows){const [p,g,c]=e.pos,b=make('button','pt-cell');b.type='button';b.style.setProperty('--pt-color',colors[c]);b.append(make('span','pt-z',e.n),make('span','pt-symbol',e.symbol),make('span','pt-name'),make('span','pt-mass',e.mass));b.addEventListener('click',()=>{selected=e.n;paintDetail();updateCells()});cells.push(b);place(b,g===null?(p===6?10:11):p+1,g===null?(p===6?e.n-57:e.n-89)+4:g+1)}
 const get=()=>labels[lang]||labels.en;
 const names=()=>d.names[lang]||d.names.en;
 const familyName=c=>c===2?get()[5]+' 3–12':get()[9+c];
 function paintDetail(){const e=rows[selected-1],t=get(),n=names()[selected-1];detail.replaceChildren();const badge=make('div','pt-detail-badge',e.symbol);badge.style.setProperty('--pt-color',colors[e.pos[2]]);const meta=make('div');meta.append(make('div','pt-detail-name',n),make('div','pt-detail-family',familyName(e.pos[2])));const dl=make('dl');for(const [key,value] of [[t[3],e.n],[t[4],e.mass],[t[5],e.pos[1]??'—'],[t[6],e.pos[0]]]){const item=make('div');item.append(make('dt',null,key),make('dd',null,value));dl.append(item)}detail.append(badge,meta,dl);wiki.href='https://www.wikidata.org/wiki/'+d.wikidata[selected-1]}
 function updateCells(){let hits=0;const q=search.value.trim().toLocaleLowerCase(),nn=names();rows.forEach((e,i)=>{const b=cells[i],match=(family<0||family===e.pos[2])&&(!q||nn[i].toLocaleLowerCase().includes(q)||d.names.en[i].toLowerCase().includes(q)||e.symbol.toLowerCase()===q||String(e.n)===q);if(match)hits++;b.classList.toggle('pt-muted',!match);b.setAttribute('aria-pressed',String(selected===e.n));b.children[2].textContent=nn[i];b.children[2].dir=lang==='ar'?'rtl':'auto';b.setAttribute('aria-label',e.n+' '+e.symbol+' '+nn[i]+' '+e.mass);b.title=nn[i]+' · '+e.mass});count.textContent=hits+' / 118'}
 function renderLegend(){legend.replaceChildren();for(let c=-1;c<colors.length;c++){const b=make('button','pt-filter');b.type='button';if(c>=0){const dot=make('span','pt-dot');dot.style.setProperty('--pt-color',colors[c]);b.append(dot)}b.append(make('span',null,c<0?get()[2]:familyName(c)));b.setAttribute('aria-pressed',String(c===family));b.onclick=()=>{family=c;renderLegend();updateCells()};legend.append(b)}}
 function render(){lang=select.value;const t=get();title.textContent=t[0];card.querySelector('strong').textContent=t[0];card.querySelector('small').textContent='118 · '+t[2];back.textContent='← '+t[7];search.placeholder=t[1];search.setAttribute('aria-label',t[1]);grid.setAttribute('aria-label',t[0]);renderLegend();updateCells();paintDetail()}
 function layout(){document.querySelector('main').classList.toggle('pt-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.onclick=open;back.onclick=close;search.addEventListener('input',updateCells);select.addEventListener('change',render);
 document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);
 render();if(location.hash==='#periodic-table'){open()}else layout();
}
