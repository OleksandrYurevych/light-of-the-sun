/* Protected realistic image refresh. Exact existing core card mappings; decorative diagrams hidden only once a corresponding accurate photo has loaded; original source data retained. */
(()=>{'use strict';
const table='sl_jewelry_realistic_refresh_art';
const introIds={rings:['solitaire','band','halo','signet'],earrings:['stud','hoop','drop','ear-cuff'],bracelets:['chain-bracelet','bangle','tennis','open-cuff'],necklaces:['pendant','choker','layered','pearl-strand'],other:['brooch','cufflinks','charm','tie-clip'],gemstones:['diamond','corundum','emerald','amethyst']};
const introFallback=new Set(['halo','stud','ear-cuff','chain-bracelet','bangle','choker','layered','cufflinks','charm','tie-clip']);
const chainMap=new Map([['Cable','cable'],['Rolo (Belcher)','rolo'],['Curb','curb'],['Figaro 3+1','figaro'],['Box (Venetian)','box'],['Rope','rope'],['Franco','franco'],['Byzantine','byzantine'],['Snake','snake'],['Herringbone','herringbone'],['Ball (bead)','ball']]);
const claspMap=new Map([["Lobster clasp","lobster"],["Spring ring","spring-ring"],["Box and tongue clasp","box"],["Toggle (T-bar)","toggle"],["S-hook clasp","s-hook"],["Fishhook clasp","fishhook"],["Screw barrel clasp","barrel"],["Magnetic clasp","magnetic"],["Multi-strand slide clasp","slide"],["Fold-over clasp","foldover"],["Leverback (English lock)","leverback"],["Hoop latch-back","latchback"],["Hinged huggie clasp","huggie"],["Butterfly friction back","butterfly"],["Threaded screw back","screwback"],["Omega / French clip","omega"],["French hook ear wire","frenchhook"],["Kidney wire clasp","kidney"],["Clip-on earring clasp","clipon"],["Figure-eight safety catch","figure8"]]);
const workshopNew=new Set([1,2,3,5,6,7]),refiningNew=new Set([0,2,3]);
const uncertainExternal=new Set(['chain-herringbone','clasp-screwback','clasp-butterfly','clasp-spring-ring','clasp-frenchhook','clasp-clipon']);
const artOK=x=>typeof x==='string'&&x.length>=100&&x.length<=800000&&x.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(x);
const loaded=im=>im&&im.complete&&im.naturalWidth>0&&!im.closest('figure')?.hidden;
const ownData=src=>typeof src==='string'&&src.startsWith('data:image/webp;base64,');
let instance;
function mount({client,state,uid}){
 if(!uid||!client||document.documentElement.dataset.courseUser!==uid)return;
 instance?.destroy();const host=document.querySelector('#category-view');if(!host)return;
 const css=document.createElement('style');css.textContent='.sl-real-refresh{min-width:0;margin:8px 0;width:100%;max-width:760px}.sl-real-refresh .jewelry-photo-trigger{width:100%;position:relative;display:block;padding:0}.sl-real-refresh img{display:block;width:100%;height:auto;max-height:440px;object-fit:contain;border-radius:10px}.sl-real-refresh .jewelry-photo-zoom{position:absolute;inset-inline-end:8px;bottom:8px}.sl-real-refresh[hidden],.sl-real-old-hidden[hidden],.sl-real-schematic-hidden[hidden]{display:none!important}.sl-real-ai{position:absolute;top:5px;inset-inline-start:5px;background:#17111fcc;color:#f9d99b;font-size:10px;padding:3px 5px;border-radius:4px}.sl-real-extra-hidden[hidden]{display:none!important}.sl-real-optional>summary{cursor:pointer}.sl-real-dialog{max-width:min(96vw,960px);max-height:92vh;color:#f8e1ac;background:#211c27;border:1px solid #d4ad66;border-radius:12px}.sl-real-dialog img{display:block;max-width:100%;max-height:76vh;object-fit:contain}';document.head.append(css);
 let dead=false,allowed=false,epoch=0,scheduled=false,dialog=null,attempts=new WeakMap(),watched=new WeakSet(),folded=new WeakSet();
 const cache=new Map(),pending=new Map(),hidden=new Map(),wrappers=new Set();
 const own=()=>document.documentElement.dataset.courseUser===uid;
 const active=gen=>allowed&&!dead&&own()&&gen===epoch;
 const current=()=>active(epoch);
 const photoFigures=card=>[...card.querySelectorAll('figure.intro-jewelry-photo')];
 const photos=card=>photoFigures(card).flatMap(f=>[...f.querySelectorAll('img')]);
 const source=im=>im?.getAttribute('src')||'';
 const setHidden=(node,cls)=>{if(!hidden.has(node))hidden.set(node,{hidden:node.hidden,cls});node.classList.add(cls);node.hidden=true};
 const localeLabel=title=>{try{const k=(document.documentElement.lang||'en').split('-')[0];return introJewelryDiagramLabels[k]||introJewelryDiagramLabels.en}catch(_){return '▤ '+title}};
 const reuse=(key,extra=false)=>{try{return extra?jewelryExtraArt[key]?.[0]:jewelryRealisticArt[key]?.src}catch(_){return null}};
 async function ownSession(){const {data:s,error}=await client.auth.getSession();if(error||s?.session?.user?.id!==uid||s.session.user.is_anonymous||!own())throw Error('access')}
 function fetchArt(id){if(!current())return Promise.resolve(null);if(cache.has(id))return Promise.resolve(cache.get(id));if(pending.has(id))return pending.get(id);const gen=epoch;
 const job=(async()=>{await ownSession();if(!active(gen))return null;const r=await client.from(table).select('art_webp_base64').eq('id',id).maybeSingle();if(!active(gen)||r.error||!artOK(r.data?.art_webp_base64))return null;const src='data:image/webp;base64,'+r.data.art_webp_base64;cache.set(id,src);return src})().catch(()=>null).finally(()=>{if(pending.get(id)===job)pending.delete(id)});pending.set(id,job);return job}
 function restoreHidden(node){const prev=hidden.get(node);if(!prev)return;node.hidden=prev.hidden;node.classList.remove(prev.cls);hidden.delete(node)}
 function restoreSchematic(card){for(const d of card.querySelectorAll('.sl-real-schematic-hidden'))restoreHidden(d);folded.delete(card)}
 function fold(card,title){if(card.classList.contains('clasp-card')||card.classList.contains('setting-card')){restoreSchematic(card);return}if(!current()||folded.has(card)||!photos(card).some(im=>loaded(im)&&(!uncertainExternal.has(attempts.get(card))||ownData(source(im)))))return;
 // Decorative diagrams, including their summary label, are not shown beside a correct real photograph.
 // Only their display state changes: the original technical drawing/source remains intact.
 for(const d of card.querySelectorAll('details.intro-jewelry-diagram'))setHidden(d,'sl-real-schematic-hidden');
 const bare=[...card.querySelectorAll('canvas')].filter(c=>!c.closest('details')).map(c=>c.closest('button.chain-visual')||c);
 for(const n of new Set(bare))if(n.isConnected)setHidden(n,'sl-real-schematic-hidden');
 folded.add(card)
 }
 function cleanupDuplicate(src,card){if(!src)return;for(const im of host.querySelectorAll('.jewelry-category-real-extras .jewelry-realistic-gallery img')){if(source(im)===src&&!card.contains(im)){const f=im.closest('figure');if(f)setHidden(f,'sl-real-extra-hidden')}}}
 function observeExisting(card,title){const ims=photos(card);for(const im of ims){if(im.closest('.sl-real-refresh')||watched.has(im))continue;watched.add(im);im.addEventListener('load',()=>{if(current()&&card.isConnected)refreshCard(card,title)},{once:true});im.addEventListener('error',()=>{Promise.resolve().then(()=>{if(current()&&card.isConnected)refreshCard(card,title)})},{once:true})}refreshCard(card,title)}
 function refreshCard(card,title){if(!current()||!card.isConnected)return;const ims=photos(card).filter(loaded);if(!ims.length||!ims.some(im=>!uncertainExternal.has(attempts.get(card))||ownData(source(im)))){restoreSchematic(card);return}fold(card,title);
 const embedded=ims.filter(i=>ownData(source(i))&&!i.closest('.sl-real-refresh'));if(!embedded.length)return;
 // Existing locally embedded correct card artwork is preferable to duplicated third-party photographs.
 for(const im of photos(card)){const f=im.closest('figure');if(f&&!ownData(source(im))&&!f.closest('.sl-real-refresh'))setHidden(f,'sl-real-old-hidden')}
 const seen=new Set();for(const im of embedded){const src=source(im);if(seen.has(src)){const f=im.closest('figure');if(f)setHidden(f,'sl-real-old-hidden')}seen.add(src);cleanupDuplicate(src,card)}
 }
 function fallbackDialog(src,title){if(!current())return;if(!dialog){dialog=document.createElement('dialog');dialog.className='sl-real-dialog';const close=document.createElement('button'),h=document.createElement('h3'),im=document.createElement('img');close.type='button';close.textContent='×';close.setAttribute('aria-label','×');close.onclick=()=>dialog.close();dialog.append(close,h,im);dialog.addEventListener('close',()=>im.removeAttribute('src'));document.body.append(dialog)}dialog.querySelector('h3').textContent=title;const im=dialog.querySelector('img');im.src=src;im.alt=title;if(!dialog.open)dialog.showModal()}
 function install(card,id,title,src,gen){if(!active(gen)||!card.isConnected||card.querySelector('.sl-real-refresh')||!ownData(src)||(id.startsWith('clasp-')&&location.hash!=='#clasps'))return;
 const existing=photos(card).find(im=>source(im)===src);if(existing){observeExisting(card,title);return}
 const fig=document.createElement('figure'),btn=document.createElement('button'),im=document.createElement('img'),zoom=document.createElement('span'),ai=document.createElement('span');fig.className='intro-jewelry-photo sl-real-refresh';fig.dataset.artId=id;fig.hidden=true;btn.type='button';btn.className='jewelry-photo-trigger';btn.setAttribute('aria-label',title);im.alt=title;im.decoding='async';im.loading='eager';im.draggable=false;zoom.className='jewelry-photo-zoom';zoom.textContent='+';zoom.setAttribute('aria-hidden','true');ai.className='sl-real-ai';ai.textContent='AI';ai.setAttribute('aria-hidden','true');btn.append(im,zoom,ai);fig.append(btn);
 btn.onclick=()=>{if(!current())return;if(typeof window.openJewelryVisual==='function')window.openJewelryVisual(btn);else fallbackDialog(src,title)};
 const prior=photoFigures(card).filter(f=>!f.classList.contains('sl-real-refresh'));const anchor=prior[0]||card.querySelector('details.intro-jewelry-diagram,canvas,.chain-visual');
 if(anchor)anchor.before(fig);else card.prepend(fig);
 im.addEventListener('load',()=>{if(!active(gen)||!fig.isConnected||!im.naturalWidth)return;fig.hidden=false;for(const f of prior){const old=f.querySelector('img');if(f.isConnected&&!ownData(source(old)))setHidden(f,'sl-real-old-hidden')}fold(card,title);cleanupDuplicate(src,card)},{once:true});
 im.addEventListener('error',()=>{fig.remove();if(!active(gen)||!card.isConnected)return;for(const f of prior)restoreHidden(f);refreshCard(card,title)},{once:true});im.src=src;
 }
 function handle(card,id,title,embedded){if(!card||!title)return;const prior=attempts.get(card);if(id&&!prior)attempts.set(card,id);observeExisting(card,title);if(!id||prior===id)return;const gen=epoch;
 if(embedded&&ownData(embedded)){install(card,id,title,embedded,gen);return}
 // Prefer correct existing protected photo over unnecessary replacement.
 if(!id.startsWith('clasp-')&&photos(card).some(im=>loaded(im)&&ownData(source(im))))return;
 fetchArt(id).then(src=>{if(src)install(card,id,title,src,gen);else attempts.delete(card)})
 }
 function scan(){scheduled=false;if(!current())return;for(const n of hidden.keys())if(!n.isConnected)hidden.delete(n);for(const d of wrappers)if(!d.isConnected)wrappers.delete(d);const k=location.hash.slice(1);
 // Each current DOM card is regenerated by the core renderer on language/search change.
 if(Object.hasOwn(introIds,k)){const list=[...host.querySelectorAll('#intro-jewelry-panel .intro-jewelry-card')];list.forEach((card,i)=>{const id=introIds[k][i];if(!id)return;handle(card,introFallback.has(id)?'intro-'+id:null,card.querySelector('h3')?.textContent?.trim())})}
 if(k==='settings')for(const card of host.querySelectorAll('#setting-panel .setting-card'))handle(card,null,card.querySelector('.setting-name')?.textContent?.trim());
 if(k==='chains')for(const card of host.querySelectorAll('#chain-panel .chain-card')){const title=card.querySelector('.chain-info h3')?.textContent?.trim(),en=card.querySelector('.chain-international')?.textContent?.trim()||title,id=chainMap.get(en);handle(card,id?'chain-'+id:null,title)}
 if(k==='clasps')for(const card of host.querySelectorAll('#clasp-panel .clasp-card')){const title=card.querySelector('.clasp-name')?.textContent?.trim(),en=card.querySelector('.clasp-en')?.textContent?.trim()||title,id=claspMap.get(en);handle(card,id?'clasp-'+id:null,title)}
 if(k==='workshop'){[...host.querySelectorAll('#workshop-panel .workshop-lesson')].forEach((block,i)=>{const card=block.querySelector('.workshop-visuals'),title=block.querySelector('h3')?.textContent?.trim();if(i===0)handle(card,'workshop-0',title,reuse('workshop-bench'));else if(i===4)handle(card,'workshop-4',title,reuse('rhino',true));else if(workshopNew.has(i))handle(card,'workshop-'+i,title)})}
 if(k==='refining'){[...host.querySelectorAll('#refining-panel .refining-flow > figure')].forEach((card,i)=>{const title=card.querySelector(':scope > figcaption')?.textContent?.trim()||card.querySelector('canvas')?.getAttribute('aria-label');if(i===1)handle(card,'refining-1',title,reuse('metal-inventory'));else if(refiningNew.has(i))handle(card,'refining-'+i,title)})}
 }
 function schedule(){if(!current()||scheduled)return;scheduled=true;Promise.resolve().then(scan)}
 function hide(){allowed=false;epoch++;scheduled=false;if(dialog?.open)dialog.close();dialog?.querySelector('img')?.removeAttribute('src');const modal=document.querySelector('.jewelry-visual-dialog');if(modal?.open){modal.close();modal.querySelector('.jewelry-visual-picture')?.removeAttribute('src')}
 for(const f of host.querySelectorAll('.sl-real-refresh')){f.querySelector('img')?.removeAttribute('src');f.remove()}
 for(const [node,prev] of hidden){if(node.isConnected){node.hidden=prev.hidden;node.classList.remove(prev.cls)}}hidden.clear();
 for(const d of wrappers){if(d.isConnected){const n=[...d.children].find(x=>x.tagName!=='SUMMARY');if(n)d.before(n);d.remove()}}wrappers.clear();attempts=new WeakMap();watched=new WeakSet();folded=new WeakSet();cache.clear();pending.clear()}
 function sync(st){if(dead)return;if(!own()||!(st?.admin||st?.access?.includes('jewelry')||st?.roles?.includes('teacher'))){hide();return}allowed=true;schedule()}
 const observer=new MutationObserver(schedule);observer.observe(host,{childList:true,subtree:true});const langObserver=new MutationObserver(()=>{if(!own())hide();else schedule()});langObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-course-user']});window.addEventListener('hashchange',schedule);
 instance={sync,hide,destroy(){hide();dead=true;observer.disconnect();langObserver.disconnect();window.removeEventListener('hashchange',schedule);dialog?.remove();css.remove()}};sync(state)
}
window.SLJewelryRealisticRefresh={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();
/* Protected scrap identification and responsible handover atlas; no chemical procedures. */
(()=>{'use strict';
const previous=window.SLJewelryRealisticRefresh,table='sl_jewelry_refining_atlas';
const langs=new Set(['en','uk','ru','pl','de','fr','es','it','pt','nl','ro','cs','sk','hu','bg','sr','hr','sl','el','tr','sv','no','da','fi','et','lv','lt','ka','hy','az','kk','zh','ja','ko','ar','hi','id','vi','th','ms']);
const make=(tag,cls='',txt='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
const artOK=s=>typeof s==='string'&&s.length>=100&&s.length<=800000&&s.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(s);let instance;
function mount({client,state,uid}={}){
 instance?.destroy();instance=null;const panel=document.getElementById('refining-panel');if(!client||!uid||!panel||document.documentElement.dataset.courseUser!==uid)return;
 const css=make('style');css.textContent='.sl-ref-atlas{margin:18px 0;padding:14px;border:1px solid #bb9255;border-radius:14px;background:#211b29;color:#ebdcc0;text-align:start;min-width:0}.sl-ref-atlas h3,.sl-ref-atlas h4{margin:0 0 8px;color:#f2cc87;overflow-wrap:anywhere}.sl-ra-note{background:#302733;border-inline-start:3px solid #d7ad64;border-radius:7px;padding:9px}.sl-ra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}.sl-ra-card{padding:12px;border:1px solid #906f45;border-radius:12px;background:#2c2431;min-width:0;overflow-wrap:anywhere}.sl-ra-card h4{font-size:clamp(16px,2.5vw,20px)}.sl-ra-card p{margin:8px 0 0;color:#e5d7bd}.sl-ra-card figure{position:relative;margin:0}.sl-ra-card img{width:100%;aspect-ratio:1;display:block;object-fit:cover;border-radius:9px}.sl-ra-card img:not([src]){visibility:hidden}.sl-ra-ai{position:absolute;inset-inline-start:5px;top:5px;background:#19131fdd;color:#ffe3a8;border-radius:5px;padding:3px 5px;font-size:11px}.sl-ra-card[data-kind=hazard]{border-color:#ce7d65}.sl-ra-ref{margin-top:12px;font-size:13px;overflow-wrap:anywhere}.sl-ra-ref a{display:block}#refining-panel .refining-flow>figure>figcaption:first-child{margin:0 0 7px;text-align:center;font-weight:700;color:#f3cc85}@media(max-width:500px){.sl-ra-grid{grid-template-columns:minmax(0,1fr)}}';document.head.append(css);
 let dead=false,allowed=false,epoch=0,scheduled=false,root=null,io=null,key='',pending=false;
 const own=()=>document.documentElement.dataset.courseUser===uid;
 const active=g=>allowed&&!dead&&own()&&epoch===g&&location.hash==='#refining'&&!panel.hidden;
 const lang=()=>{const l=(document.documentElement.lang||'en').toLowerCase().split('-')[0];return langs.has(l)?l:'en'};
 async function ownSession(){const {data,error}=await client.auth.getSession();if(error||data?.session?.user?.id!==uid||data.session.user.is_anonymous||!own())throw Error('access')}
 function clear(){epoch++;io?.disconnect();io=null;if(root){for(const im of root.querySelectorAll('img'))im.removeAttribute('src');root.remove()}root=null;key='';pending=false}
 function hide(){allowed=false;clear()}
 async function load(id,im,g){try{await ownSession();if(!active(g)||!im.isConnected)return;const r=await client.from(table).select('art_webp_base64').eq('id',id).maybeSingle();if(active(g)&&im.isConnected&&!r.error&&artOK(r.data?.art_webp_base64))im.src='data:image/webp;base64,'+r.data.art_webp_base64}catch(_){}}
 function captions(){for(const f of panel.querySelectorAll('.refining-flow > figure')){const c=f.querySelector(':scope > figcaption');if(c&&f.firstElementChild!==c)f.prepend(c)}}
 async function render(){scheduled=false;if(!allowed||dead||!own())return;if(location.hash!=='#refining'||panel.hidden){if(root||pending)clear();return}captions();const l=lang();if(l===key&&(pending||root?.isConnected))return;clear();key=l;pending=true;const g=epoch;
 try{await ownSession();if(!active(g))return;const r=await client.from(table).select('id,position,lesson:locales->'+l+',meta:ui->'+l+',source_urls').order('position');if(!active(g)||lang()!==l)return;pending=false;if(r.error||r.data?.length!==6||r.data.some(x=>!x.lesson?.title||!x.lesson?.body))throw Error('content');const t=r.data.find(x=>x.meta?.heading)?.meta;if(!t)throw Error('locale');
 root=make('section','sl-ref-atlas');root.dir=l==='ar'?'rtl':'ltr';root.append(make('h3','',t.heading),make('p','sl-ra-note',t.notice));const grid=make('div','sl-ra-grid'),lazy=[];
 for(const row of r.data){const card=make('article','sl-ra-card');card.dataset.kind=row.id;card.append(make('h4','',row.lesson.title));const fig=make('figure'),im=make('img'),badge=make('span','sl-ra-ai','AI');badge.setAttribute('aria-hidden','true');im.alt=row.lesson.title;im.loading='lazy';im.decoding='async';im.dataset.id=row.id;fig.append(im,badge);card.append(fig,make('p','',row.lesson.body));grid.append(card);lazy.push(im)}
 root.append(grid);const refs=make('details','sl-ra-ref');refs.append(make('summary','',t.sources));for(const u of new Set(r.data.flatMap(x=>x.source_urls||[]))){if(typeof u!=='string'||!u.startsWith('https://'))continue;const a=make('a','',new URL(u).hostname);a.href=u;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}root.append(refs);panel.append(root);io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){io?.unobserve(e.target);void load(e.target.dataset.id,e.target,g)}},{rootMargin:'180px'}):null;for(const im of lazy)if(io)io.observe(im);else void load(im.dataset.id,im,g)
 }catch(_){if(active(g))clear()}}
 function schedule(){if(!allowed||dead||scheduled)return;scheduled=true;Promise.resolve().then(render)}
 function sync(st){if(dead)return;if(!own()||!(st?.admin||st?.access?.includes('jewelry')||st?.roles?.includes('teacher'))){hide();return}allowed=true;schedule()}
 const mo=new MutationObserver(()=>{if(!own())hide();else schedule()});mo.observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-course-user']});mo.observe(panel,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});window.addEventListener('hashchange',schedule);
 instance={sync,hide,destroy(){hide();dead=true;mo.disconnect();window.removeEventListener('hashchange',schedule);css.remove()}};sync(state)
}
window.SLJewelryRealisticRefresh={mount(opts){previous?.mount(opts);mount(opts)},sync(st){previous?.sync(st);instance?.sync(st)},hide(){previous?.hide();instance?.hide()}};
})();