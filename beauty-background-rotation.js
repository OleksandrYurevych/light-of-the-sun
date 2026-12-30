/* Beauty Code Sun — timed, category-aware rotation of the existing Beauty background art.
   The welcome area's separate BCSSalonScenes remains untouched. */
(()=>{'use strict';
if(window.BCSRubricScenes||!document.body)return;
const body=document.body,CYCLE=30_000,FADE=2200;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const portrait=matchMedia('(max-width:720px), (orientation:portrait) and (max-width:1100px)');
const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
const primary={8:'hygiene',9:'skin',10:'hair',11:'body',12:'makeup',13:'grooming',14:'procedures',15:'cosmetics',16:'brands',17:'gifts',18:'nails',19:'perfume',20:'courses',21:'surgery',favorites:'favorites'};
/* Each list starts with the original rubric photograph. Alternatives remain relevant to its subject. */
const alternatives={
 8:['salon:daylight-studio','salon:skincare','base:skin'],
 9:['salon:skincare','salon:spa-massage','base:hygiene'],
 10:['salon:luxury-hair','salon:hair-color','salon:barbershop'],
 11:['salon:spa-massage','base:skin','salon:skincare'],
 12:['salon:makeup-studio','salon:brow-lash','base:cosmetics','salon:daylight-studio'],
 13:['salon:barbershop','base:hygiene','salon:luxury-hair'],
 14:['salon:skincare','base:skin','salon:spa-massage'],
 15:['salon:makeup-studio','base:makeup','salon:skincare'],
 16:['salon:marble-luxury','base:cosmetics','salon:art-deco'],
 17:['base:perfume','base:cosmetics','salon:art-deco'],
 18:['salon:manicure-pedicure','base:hygiene','salon:daylight-studio'],
 19:['base:brands','salon:marble-luxury','base:gifts'],
 20:['salon:manicure-pedicure','salon:brow-lash','salon:makeup-studio','salon:daylight-studio','salon:luxury-hair','salon:spa-massage'],
 21:['base:procedures','base:skin'],
 favorites:['salon:art-deco','salon:daylight-studio','salon:makeup-studio','salon:manicure-pedicure']
};
const courseAlternatives={nails:['salon:manicure-pedicure','base:nails','salon:daylight-studio','base:hygiene'],brows:['salon:brow-lash','salon:makeup-studio','base:makeup','salon:daylight-studio']};
const style=document.createElement('style');style.id='beauty-rubric-rotation-css';
style.textContent=`
/* The fixed, inert layer has no layout footprint, no listeners on content, and no scrolling effects. */
#beauty-rubric-wallpaper{display:none;position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:-1;background:#43152a}
body[data-beauty-background]:not([data-beauty-background="welcome"]).bcs-rubric-wallpaper{isolation:isolate;background-image:none!important;background-color:#43152a!important}
body[data-beauty-background]:not([data-beauty-background="welcome"]).bcs-rubric-wallpaper>#beauty-rubric-wallpaper{display:block}
#beauty-rubric-wallpaper .bcs-rubric-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;opacity:0;transition:opacity 2.2s ease-in-out;pointer-events:none}
#beauty-rubric-wallpaper .bcs-rubric-image.bcs-rubric-visible{opacity:1}
#beauty-rubric-wallpaper .bcs-rubric-image.bcs-rubric-instant{transition:none}
#beauty-rubric-wallpaper::after{content:"";position:absolute;inset:0;z-index:5;background:linear-gradient(105deg,#381020a8,#5b1a33a0);pointer-events:none}
@media(max-width:720px){#beauty-rubric-wallpaper::after{background:linear-gradient(110deg,#381020ac,#5b1a33a5)}}
@media(prefers-reduced-motion:reduce){#beauty-rubric-wallpaper .bcs-rubric-image{transition:none!important}}
`;
document.head.append(style);
const deck=document.createElement('div');deck.id='beauty-rubric-wallpaper';deck.setAttribute('aria-hidden','true');deck.setAttribute('inert','');body.prepend(deck);
let routeKey='',generation=0,running=false,destroyed=false,current=null,prepared=null;
let cycleTimer=0,preloadTimer=0,fadeTimer=0,failureIds=new Set();
const route=()=>{const k=body.dataset.beautyBackground||'';return Object.hasOwn(primary,k)?k:''};
const frugal=()=>!!(connection?.saveData||/^(slow-2g|2g)$/.test(connection?.effectiveType||''));
const enabled=()=>!reduced.matches&&!frugal();
const active=()=>!destroyed&&!!routeKey&&route()===routeKey&&!document.hidden&&enabled();
function course(){try{return new URLSearchParams(location.search).get('course')||''}catch(_){return ''}}
function pool(){if(!routeKey)return [];const alternativesNow=routeKey==='20'?(courseAlternatives[course()]||alternatives[routeKey]):alternatives[routeKey];return ['base:'+primary[routeKey],...alternativesNow]}
function descriptor(id){const [kind,name]=id.split(':');if(!/^[a-z-]+$/.test(name)||!['base','salon'].includes(kind))return null;
 const path=kind==='base'?'beauty-backgrounds/'+name+'.webp?v=1':'beauty-salon-scenes/'+name+(portrait.matches?'-mobile':'')+'.webp';
 const u=new URL(path,document.baseURI);if(u.origin!==location.origin)return null;return{id,src:u.href}}
function next(){const sequence=pool(),start=sequence.indexOf(current?.id);for(let n=1;n<=sequence.length;n++){const i=((Math.max(0,start)+n)%sequence.length),id=sequence[i];if(id!==current?.id&&!failureIds.has(id))return descriptor(id)}return null}
function load(item,low=false){return new Promise((resolve,reject)=>{
 if(!item){reject(Error('Unknown background'));return}
 const im=new Image();im.className='bcs-rubric-image';im.alt='';im.draggable=false;im.decoding='async';im.fetchPriority=low?'low':'auto';im.setAttribute('aria-hidden','true');
 let done=false;const timer=setTimeout(()=>finish(false),15000);
 function finish(ok){if(done)return;done=true;clearTimeout(timer);im.onload=im.onerror=null;if(ok&&im.naturalWidth)resolve({...item,el:im});else reject(Error('Background unavailable'))}
 im.onload=()=>{if(typeof im.decode==='function')im.decode().then(()=>finish(true),()=>finish(!!im.naturalWidth));else finish(true)};
 im.onerror=()=>finish(false);im.src=item.src;if(im.complete&&im.naturalWidth)im.onload?.()
 })}
function clearTimers(){clearTimeout(cycleTimer);clearTimeout(preloadTimer);clearTimeout(fadeTimer);cycleTimer=preloadTimer=fadeTimer=0}
function removeOld(keep){for(const n of Array.from(deck.children))if(n!==keep)n.remove()}
function stabilize(){if(current){current.el.classList.add('bcs-rubric-visible','bcs-rubric-instant');removeOld(current.el)}}
function resetLayer(){body.classList.remove('bcs-rubric-wallpaper');deck.replaceChildren();delete deck.dataset.scene;delete deck.dataset.count;current=null}
function stop(reset=false){generation++;running=false;clearTimers();prepared=null;if(reset)resetLayer();else stabilize()}
function preload(item,g){if(!item||g!==generation||!active()||item.src===current?.src||prepared?.src===item.src)return;
 const promise=load(item,true);prepared={src:item.src,promise};promise.catch(()=>{if(prepared?.promise===promise)prepared=null})}
async function show(item,g){
 if(!item||g!==generation||!active())return false;
 if(item.src===current?.src){body.classList.add('bcs-rubric-wallpaper');current.el.classList.add('bcs-rubric-visible');return true}
 let loaded;try{const cached=prepared?.src===item.src?prepared.promise:null;prepared=null;loaded=await(cached||load(item))}catch(_){return false}
 if(g!==generation||!active())return false;
 clearTimeout(fadeTimer);const previous=current?.el;removeOld(previous);
 if(previous){previous.classList.add('bcs-rubric-visible','bcs-rubric-instant');previous.style.zIndex='1'}
 current=loaded;loaded.el.style.zIndex='2';deck.append(loaded.el);
 body.classList.add('bcs-rubric-wallpaper');deck.dataset.scene=loaded.id;deck.dataset.count=String(pool().length);
 if(!previous){loaded.el.classList.add('bcs-rubric-visible','bcs-rubric-instant');requestAnimationFrame(()=>loaded.el.classList.remove('bcs-rubric-instant'))}
 else{requestAnimationFrame(()=>requestAnimationFrame(()=>{if(current?.el===loaded.el&&g===generation)loaded.el.classList.add('bcs-rubric-visible')}));fadeTimer=setTimeout(()=>{if(current?.el===loaded.el&&g===generation)removeOld(loaded.el)},FADE+100)}
 return true
}
function schedule(g,delay=CYCLE){
 clearTimeout(cycleTimer);clearTimeout(preloadTimer);
 if(g!==generation||!active())return;
 preloadTimer=setTimeout(()=>preload(next(),g),Math.max(500,delay-6000));
 cycleTimer=setTimeout(()=>{const item=next();if(item)advance(item,g);else{failureIds.clear();schedule(g,CYCLE)}},delay)
}
async function advance(item,g){if(!item||!active()||g!==generation)return;const ok=await show(item,g);if(g!==generation||!active())return;
 if(ok){failureIds.clear();schedule(g)}
 else{failureIds.add(item.id);schedule(g,next()?6000:CYCLE)}}
function reconcile(force=false){
 const key=route(),changed=key!==routeKey;
 if(changed){stop(true);routeKey=key;failureIds.clear()}
 if(!key||!enabled()){stop(true);return}
 if(document.hidden){if(running)stop(false);return}
 if(!force&&!changed&&running)return;
 if(!changed){stop(false)}
 running=true;failureIds.clear();const g=generation;
 // Original photograph is shown first on each rubric. Orientation changes reselect the mobile crop of the current scene.
 const item=descriptor(current?.id||'base:'+primary[key]);advance(item,g)
}
const observer=new MutationObserver(()=>reconcile());observer.observe(body,{attributes:true,attributeFilter:['data-beauty-background']});
const visibility=()=>reconcile();document.addEventListener('visibilitychange',visibility);
const mode=()=>reconcile(true);reduced.addEventListener?.('change',mode);portrait.addEventListener?.('change',mode);connection?.addEventListener?.('change',mode);
window.BCSRubricScenes={version:1,getState:()=>({route:routeKey,scene:current?.id||null,active:active(),static:!enabled(),count:pool().length,cycleMs:CYCLE,fadeMs:FADE}),destroy(){destroyed=true;stop(true);observer.disconnect();document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener?.('change',mode);portrait.removeEventListener?.('change',mode);connection?.removeEventListener?.('change',mode);deck.remove();style.remove();delete window.BCSRubricScenes}};
reconcile(true);
})();
