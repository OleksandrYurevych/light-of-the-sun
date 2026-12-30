/* Public market information, integrated into the protected course menu. */
(()=>{'use strict';
const css=`
#sl-jewelry-demand-section{color:#f1e2ca;margin:20px 0 28px;padding:clamp(14px,2.5vw,30px);border:1px solid #c4a06a66;background:linear-gradient(155deg,#281e28dc,#1b151eda);border-radius:12px}
#sl-jewelry-demand-section[hidden]{display:none!important}
#sl-jewelry-demand-section h2{color:#f4d598;font:400 clamp(23px,3vw,38px)/1.23 Georgia,serif;margin:8px 0 18px}
#sl-jewelry-demand-section h3{font-size:clamp(17px,2vw,22px);margin:18px 0 12px;color:#f5d79e}
#sl-jewelry-demand-section p{line-height:1.6;color:#efdfcc;margin:10px 0}
#sl-jewelry-demand-section .sl-dm-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0}
#sl-jewelry-demand-section .sl-dm-metric,#sl-jewelry-demand-section .sl-dm-panel{border:1px solid #b99a6777;background:#37292f91;border-radius:9px;padding:16px;min-width:0}
#sl-jewelry-demand-section .sl-dm-metric{display:flex;flex-direction:column;gap:9px}
#sl-jewelry-demand-section .sl-dm-num{font-size:clamp(19px,2.6vw,31px);line-height:1.12;color:#f4dba6;font-weight:650;overflow-wrap:anywhere}
#sl-jewelry-demand-section .sl-dm-period{color:#c9b8a9;font-size:12px}
#sl-jewelry-demand-section .sl-dm-panel{margin:15px 0}
#sl-jewelry-demand-section .sl-dm-bar-row{display:grid;grid-template-columns:68px minmax(0,1fr) 82px;gap:10px;align-items:center;margin:12px 0}
#sl-jewelry-demand-section .sl-dm-track{background:#100c15;border:1px solid #a485503e;border-radius:8px;overflow:hidden;height:16px}
#sl-jewelry-demand-section .sl-dm-bar{display:block;background:linear-gradient(90deg,#9e6c2a,#efce84);height:100%;border-radius:7px}
#sl-jewelry-demand-section .sl-dm-links{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
#sl-jewelry-demand-section a.sl-dm-link{color:#f4dba6;text-decoration:none;border:1px solid #b8965c;border-radius:6px;padding:9px 12px;font-size:13px}
#sl-jewelry-demand-section a:focus-visible,#sl-jewelry-demand-section input:focus-visible{outline:2px solid #ffdc9b;outline-offset:3px}
#sl-jewelry-demand-section .sl-dm-fields,#sl-jewelry-demand-section .sl-dm-rates{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
#sl-jewelry-demand-section label,#sl-jewelry-demand-section .sl-dm-rate{display:grid;gap:8px;min-width:0;align-content:start}
#sl-jewelry-demand-section input{font:inherit;color:#f6e6c7;border:1px solid #bda06d;border-radius:7px;background:#1d1521;padding:9px;width:100%;min-width:0}
#sl-jewelry-demand-section .sl-dm-rate{padding:12px;background:#201721;border-radius:7px;border:1px solid #bda06d55}
#sl-jewelry-demand-section .sl-dm-rate output{font-size:23px;color:#efd197;font-weight:650}
#sl-jewelry-demand-section .sl-dm-error{color:#f3a6a6;font-size:13px;min-height:20px}
#sl-jewelry-demand-section .sl-dm-sources{display:flex;flex-wrap:wrap;gap:12px;margin:15px 0 4px;font-size:13px}
#sl-jewelry-demand-section .sl-dm-sources a{color:#ddbd8a;text-decoration:underline}
@media(max-width:860px){#sl-jewelry-demand-section .sl-dm-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}

#sl-jewelry-demand-section .sl-dm-visuals{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0}
#sl-jewelry-demand-section .sl-dm-visual{min-width:0;border:1px solid #c4a06a66;border-radius:10px;padding:12px;background:#2b2128}
#sl-jewelry-demand-section .sl-dm-visual h3{font-size:15px;line-height:1.35;min-height:2.7em;margin:0 0 10px;color:#f5d79e}
#sl-jewelry-demand-section .sl-dm-visual figure{position:relative;margin:0;min-height:90px;background:#231922;border-radius:7px;overflow:hidden}
#sl-jewelry-demand-section .sl-dm-visual img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:contain}
#sl-jewelry-demand-section .sl-dm-visual figure:after{content:'AI';position:absolute;top:6px;inset-inline-end:6px;border-radius:6px;padding:2px 7px;background:#171017dc;color:#f5d79e;font-size:12px}
#sl-jewelry-demand-section .sl-dm-visual p{font-size:.93rem;line-height:1.5;margin:10px 0 0}
#sl-jewelry-demand-section .sl-dm-visuals[hidden]{display:none!important}
@media(max-width:700px){#sl-jewelry-demand-section .sl-dm-visuals{grid-template-columns:1fr}#sl-jewelry-demand-section .sl-dm-visual h3{min-height:0}}

@media(max-width:520px){#sl-jewelry-demand-section .sl-dm-metrics,#sl-jewelry-demand-section .sl-dm-fields,#sl-jewelry-demand-section .sl-dm-rates{grid-template-columns:1fr}#sl-jewelry-demand-section .sl-dm-bar-row{grid-template-columns:65px minmax(0,1fr) 70px;gap:7px}}
`;
const el=(tag,cl='',txt='')=>{const n=document.createElement(tag);if(cl)n.className=cl;if(txt)n.textContent=txt;return n};
const srcs=[['World Gold Council','https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-q3-2026/jewellery'],['U.S. Bureau of Labor Statistics','https://www.bls.gov/ooh/production/jewelers-and-precious-stone-and-metal-workers.htm'],['Google Trends Help','https://support.google.com/trends/answer/4365533']];
const trends=[['🌐','', 'jewelry making course,jewelry repair,jewelry design'],['🇺🇦','UA','ювелірні курси,ремонт прикрас,ювелірний дизайн'],['🇲🇩','MD','curs bijutier,reparații bijuterii,design bijuterii'],['🇵🇱','PL','kurs jubilerski,naprawa biżuterii,projektowanie biżuterii']];
function link(name,url,cls=''){let a=el('a',cls,name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
let instance;
function mount({client,state,uid,language='en',locales,employment}){
 if(!client||!uid||document.documentElement.dataset.courseUser!==uid||!(state?.admin||state?.access?.includes('jewelry')))return;
 instance?.hide();
 const L=locales||window.JEWELRY_DEMAND_LOCALES||{},E=employment||window.JEWELRY_DEMAND_EMPLOYMENT||{};if(!L.en)return;
 const cat=document.querySelector('#jewelry-catalog');if(!cat?.parentElement)return;
 const tile=el('a','jewelry-card sl-dm-tile'),icon=el('span','symbol','📊'),tileLabel=el('strong');tile.href='#jewelry-demand';icon.setAttribute('aria-hidden','true');tile.append(icon,tileLabel);cat.append(tile);
 const root=el('section');root.id='sl-jewelry-demand-section';root.hidden=true;cat.after(root);
 const style=el('style');style.textContent=css;document.head.append(style);
 let allowed=true,dead=false,lastLang='',saved=['','',''],visualHost=null,visualSeq=0,visualKey='',visualObserver=null;
 const own=()=>document.documentElement.dataset.courseUser===uid,lang=()=>{let k=(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(L,k)?k:'en'};
 function clearVisuals(){
 visualSeq++;visualKey='';visualObserver?.disconnect();visualObserver=null;
 if(visualHost){for(const img of visualHost.querySelectorAll('img'))img.removeAttribute('src');visualHost.replaceChildren();visualHost.hidden=true}
 }
 const eligible=token=>!dead&&allowed&&own()&&location.hash==='#jewelry-demand'&&!root.hidden&&token===visualSeq;
 async function ownSession(){const r=await client.auth.getSession();if(r.error||r.data?.session?.user?.id!==uid||r.data?.session?.user?.is_anonymous)throw Error('Access unavailable')}
 const artOK=v=>typeof v==='string'&&v.length>=100&&v.length<=800000&&v.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(v);
 async function loadVisualCard(figure,id,alt,token){if(!eligible(token)||!figure.isConnected||figure.dataset.loading)return;figure.dataset.loading='1';try{await ownSession();if(!eligible(token)||!figure.isConnected)return;const r=await client.from('sl_jewelry_demand_visual').select('id,art_webp_base64').eq('id',id).maybeSingle();if(!eligible(token)||!figure.isConnected||r.error||r.data?.id!==id||!artOK(r.data?.art_webp_base64))return;const img=el('img');img.alt=alt+' · AI';img.loading='lazy';img.decoding='async';img.src='data:image/webp;base64,'+r.data.art_webp_base64;figure.append(img)}catch(_){} }
 async function loadVisuals(){
 if(dead||!allowed||!own()||root.hidden||location.hash!=='#jewelry-demand'||!visualHost)return;
 const k=lang();if(visualKey===k)return;clearVisuals();visualKey=k;const token=visualSeq,host=visualHost;
 try{await ownSession();if(!eligible(token))return;const r=await client.from('sl_jewelry_demand_visual').select('id,pack:locales->'+k).order('id',{ascending:true});
 if(!eligible(token)||!host.isConnected||r.error||!Array.isArray(r.data)||r.data.length!==3||r.data.some((row,i)=>row.id!==i+1||!Array.isArray(row.pack)||row.pack.length!==2||row.pack.some(x=>typeof x!=='string'||!x.trim())))throw Error('Visual lesson unavailable');
 const records=new Map();for(const row of r.data){const [title,body]=row.pack,card=el('article','sl-dm-visual'),figure=el('figure');card.append(el('h3','',title),figure);if(row.id===1)card.append(el('p','',body));host.append(card);records.set(figure,{id:row.id,title})}
 host.hidden=false;
 if(typeof IntersectionObserver==='function'){visualObserver=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting&&eligible(token)){const rec=records.get(e.target);if(rec){visualObserver?.unobserve(e.target);loadVisualCard(e.target,rec.id,rec.title,token)}}}},{rootMargin:'160px'});for(const f of records.keys())visualObserver.observe(f)}
 else for(const [f,rec] of records)loadVisualCard(f,rec.id,rec.title,token)
 }catch(_){if(eligible(token))visualKey=''}
 }
 function render(){
 if(dead||!allowed||!own())return;
 const k=lang(),d=L[k];tileLabel.textContent=d[0];tile.hidden=false;
 if(lastLang===k)return;clearVisuals();lastLang=k;root.replaceChildren();root.dir=k==='ar'?'rtl':'ltr';
 const title=el('h2','',d[0]),lead=el('p','',d[1]),metrics=el('div','sl-dm-metrics');root.append(title,lead,metrics);
 const num=new Intl.NumberFormat(k,{maximumFractionDigits:1});
 for(const [v,n,period] of [['≈ US$130B',d[2],'2026/01–09 · +15%'],[num.format(313)+' t',d[3],'Q3 2026 · −17%'],[num.format(3700),d[4],'2025–2035 · USA'],['−3%',E[k]||E.en,'2025–2035 · USA']]){
  const card=el('article','sl-dm-metric');card.append(el('strong','sl-dm-num',v),el('span','',n),el('small','sl-dm-period',period));metrics.append(card)
 }
 const chart=el('section','sl-dm-panel'),ch=el('h3','',d[3]);chart.append(ch);for(const [year,value,percent] of [['2025 Q3',376.4,100],['2026 Q3',312.9,83.13]]){const row=el('div','sl-dm-bar-row'),track=el('span','sl-dm-track'),bar=el('span','sl-dm-bar');bar.style.width=percent+'%';bar.setAttribute('aria-hidden','true');track.append(bar);row.append(el('span','',year),track,el('strong','',num.format(value)+' t'));chart.append(row)}root.append(chart);visualHost=el('div','sl-dm-visuals');visualHost.hidden=true;root.append(visualHost);
 const info=el('section','sl-dm-panel'),links=el('div','sl-dm-links');info.append(el('p','',d[5]),el('p','',d[6]),links,el('p','',d[7]));
 for(const [flag,geo,q] of trends){const u=new URL('https://trends.google.com/trends/explore');u.searchParams.set('date','today 5-y');if(geo)u.searchParams.set('geo',geo);u.searchParams.set('q',q);links.append(link(flag+' Google Trends',u.href,'sl-dm-link'))}root.append(info);
 const calculator=el('section','sl-dm-panel'),fields=el('div','sl-dm-fields'),error=el('div','sl-dm-error'),rates=el('div','sl-dm-rates');error.setAttribute('aria-live','polite');calculator.append(el('h3','',d[8]+' → '+d[9]+' → '+d[10]),el('p','',d[11]),fields,error,rates);
 const inputs=d.slice(8,11).map((label,i)=>{const l=el('label'),input=el('input');input.type='number';input.inputMode='numeric';input.min='0';input.step='1';input.autocomplete='off';input.placeholder=String([100,10,2][i]);input.value=saved[i];l.append(el('span','',label),input);fields.append(l);return input});
 rates.setAttribute('aria-live','polite');const outputs=[[1,0],[2,0],[2,1]].map(([a,b])=>{const card=el('div','sl-dm-rate'),o=el('output','','—');card.append(el('small','',d[8+a]+' / '+d[8+b]),o);rates.append(card);return o});
 function calculate(){saved=inputs.map(i=>i.value.trim());const v=saved.map(Number),full=saved.every(x=>x!==''),valid=full&&v.every(x=>Number.isSafeInteger(x)&&x>=0)&&v[2]<=v[1]&&v[1]<=v[0];error.textContent=full&&!valid?'0 ≤ '+d[10]+' ≤ '+d[9]+' ≤ '+d[8]:'';const percent=(a,b)=>valid&&b>0?new Intl.NumberFormat(k,{style:'percent',maximumFractionDigits:1}).format(a/b):'—';outputs.forEach((o,i)=>o.textContent=[percent(v[1],v[0]),percent(v[2],v[0]),percent(v[2],v[1])][i])}
 inputs.forEach(i=>i.addEventListener('input',calculate));calculate();root.append(calculator);
 const sources=el('footer','sl-dm-sources');srcs.forEach(([n,u])=>sources.append(link(n,u)));root.append(sources);
 }
 function place(){if(dead||!allowed||!own())return;root.hidden=location.hash!=='#jewelry-demand';if(!root.hidden){cat.hidden=true;const cv=document.querySelector('#category-view');if(cv)cv.hidden=true;loadVisuals()}else if(visualKey)clearVisuals()}
 function route(){render();place();if(!root.hidden)root.scrollIntoView({block:'start',behavior:'smooth'})}
 window.addEventListener('hashchange',route);
 tile.addEventListener('click',ev=>{if(!allowed){ev.preventDefault();return}if(location.hash==='#jewelry-demand'){ev.preventDefault();route()}});
 const obs=new MutationObserver(()=>{if(!own()){hide();return}render();place()});obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-course-user']});
 function hide(){if(dead)return;clearVisuals();dead=true;allowed=false;window.removeEventListener('hashchange',route);obs.disconnect();tile.remove();root.remove();style.remove()}
 instance={hide,sync(st){if(!own()||!(st?.admin||st?.access?.includes('jewelry')))hide();else{render();place()}}};
 render();place()
}
window.SLJewelryDemandSection={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();