/* Silent live wallpaper for the Beauty Code welcome screen only. */
(()=>{'use strict';
if(window.BCSSalonScenes||!document.body)return;
const body=document.body, CYCLE=54_000,FADE=2800;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), portrait=matchMedia('(max-width:720px), (orientation:portrait) and (max-width:1100px)');
const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
const deck=document.createElement('div');deck.id='beauty-live-wallpaper';deck.setAttribute('aria-hidden','true');deck.setAttribute('inert','');body.prepend(deck);
let scenes=[],current=null,prepared=null,advanceTimer=0,preloadTimer=0,fadeTimer=0,generation=0,wasActive=null,failures=0;
const welcome=()=>body.dataset.beautyBackground==='welcome';
const active=()=>welcome()&&!document.hidden;
const frugal=()=>!!(connection?.saveData||/^(slow-2g|2g)$/.test(connection?.effectiveType||''));
const canMove=()=>!reduced.matches&&!frugal();
const pinned=()=>{const id=new URLSearchParams(location.search).get('salon');return scenes.findIndex(s=>s.id===id)};
const staticMode=()=>!canMove()||pinned()>=0;
function asset(p){if(typeof p!=='string'||!/^beauty-salon-scenes\/[a-zA-Z0-9_.-]+\.webp$/i.test(p)||p.includes('..'))return '';const u=new URL(p,document.baseURI);return u.origin===location.origin?u.href:''}
function clean(raw){if(!raw||typeof raw.id!=='string'||!/^[-a-zA-Z0-9]{1,80}$/.test(raw.id)||typeof raw.title!=='string')return null;const desktop=asset(raw.desktop),mobile=asset(raw.mobile);return desktop?{id:raw.id,title:raw.title.slice(0,160),desktop,mobile,position:raw.position}:null}
function descriptor(index){const s=scenes[index],mobile=portrait.matches&&!!s.mobile;let p=s.position;if(p&&typeof p==='object')p=mobile?p.mobile||p.desktop:p.desktop||p.mobile;return{index,id:s.id,src:mobile?s.mobile:s.desktop,position:typeof p==='string'&&/^[\w% .-]{1,35}$/.test(p)?p:'center'}}
function load(d,low=false){let e=new Image();e.alt='';e.draggable=false;e.className='bcs-salon-scene';e.setAttribute('aria-hidden','true');e.decoding='async';e.fetchPriority=low?'low':'high';e.style.objectPosition=d.position;return new Promise((resolve,reject)=>{let done=false;const timeout=setTimeout(()=>finish(false),18000);function finish(ok){if(done)return;done=true;clearTimeout(timeout);e.onload=e.onerror=null;ok&&e.naturalWidth?resolve({...d,el:e}):reject(Error('Salon wallpaper unavailable'))}e.onload=()=>e.decode?e.decode().then(()=>finish(true),()=>finish(!!e.naturalWidth)):finish(true);e.onerror=()=>finish(false);e.src=d.src;if(e.complete&&e.naturalWidth)e.onload?.()})}
function clearTimers(){clearTimeout(advanceTimer);clearTimeout(preloadTimer);advanceTimer=preloadTimer=0}
function removeOld(except){for(const e of Array.from(deck.children))if(e!==except)e.remove()}
function stable(){clearTimeout(fadeTimer);if(current){current.el.classList.add('bcs-visible','bcs-instant');removeOld(current.el)}}
function preload(index,g){if(g!==generation||!active()||staticMode())return;const d=descriptor(index);if(current?.src===d.src||prepared?.src===d.src)return;const p=load(d,true);prepared={src:d.src,promise:p};p.catch(()=>{if(prepared?.promise===p)prepared=null})}
async function show(index,g){if(g!==generation||!active())return false;const d=descriptor(index);if(current?.src===d.src){current.el.style.objectPosition=d.position;current.el.classList.add('bcs-visible');body.classList.add('bcs-live-salons');return true}let item;try{let p=prepared?.src===d.src?prepared.promise:null;if(p)prepared=null;item=await(p||load(d))}catch{return false}if(g!==generation||!active())return false;
const old=current?.el;clearTimeout(fadeTimer);removeOld(old);current=item;item.el.style.zIndex='2';if(old)old.style.zIndex='1';deck.append(item.el);
if(!old||!canMove()){item.el.classList.add('bcs-instant','bcs-visible');removeOld(item.el);requestAnimationFrame(()=>item.el.classList.remove('bcs-instant'))}else{requestAnimationFrame(()=>requestAnimationFrame(()=>{if(current?.el===item.el)item.el.classList.add('bcs-visible')}));fadeTimer=setTimeout(()=>{if(current?.el===item.el)removeOld(item.el)},FADE+120)}
body.classList.add('bcs-live-salons');deck.dataset.scene=item.id;deck.dataset.count=String(scenes.length);return true}
function schedule(index,g){if(g!==generation||!active()||staticMode()||scenes.length<2)return;const next=(index+1)%scenes.length;preloadTimer=setTimeout(()=>preload(next,g),CYCLE-9000);advanceTimer=setTimeout(()=>advance(next,g),CYCLE)}
async function advance(index,g){if(g!==generation||!active()||!scenes.length)return;const ok=await show(index,g);if(g!==generation||!active())return;if(ok){failures=0;schedule(index,g)}else if(!staticMode()&&++failures<Math.min(scenes.length,3)){advanceTimer=setTimeout(()=>advance((index+1)%scenes.length,g),3500)}}
function reconcile(force=false){const nowActive=active();if(!force&&nowActive===wasActive)return;wasActive=nowActive;generation++;clearTimers();prepared=null;stable();body.classList.toggle('bcs-static-salons',!canMove());if(!nowActive||!scenes.length)return;const pin=pinned(),i=pin>=0?pin:current?.index??Math.floor(Date.now()/CYCLE)%scenes.length;failures=0;advance(i,generation)}
document.addEventListener('visibilitychange',()=>reconcile());
new MutationObserver(()=>reconcile()).observe(body,{attributes:true,attributeFilter:['data-beauty-background']});
portrait.addEventListener?.('change',()=>reconcile(true));reduced.addEventListener?.('change',()=>reconcile(true));connection?.addEventListener?.('change',()=>reconcile(true));
window.BCSSalonScenes={version:1,getState:()=>({count:scenes.length,scene:current?.id||null,active:active(),static:staticMode(),cycleMs:CYCLE})};
(async()=>{try{const response=await fetch('./beauty-salon-scenes.json?v='+Date.now(),{cache:'no-store'});if(!response.ok)return;const data=await response.json(),seen=new Set();scenes=(Array.isArray(data.scenes)?data.scenes:[]).map(clean).filter(s=>{if(!s||seen.has(s.id))return false;seen.add(s.id);return true}).slice(0,60);if(scenes.length)reconcile(true)}catch{/* Original category and welcome wallpapers remain intact. */}})();
})();