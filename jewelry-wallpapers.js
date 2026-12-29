/* Light of the Sun — original decorative jewelry panoramas. Access checks remain untouched. */
(()=>{
'use strict';
const previous=window.SLJewelryWallpapers;
if(previous?.destroy)previous.destroy();
const base=new URL('./assets/jewelry-wallpapers/',document.currentScript.src);
const scenes=['vault','chains','rings','diamonds'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const style=document.createElement('style');
style.id='sl-jewelry-wallpaper-style';
style.textContent=`
@media screen{
body.sl-jewelry-wallpaper-ready{isolation:isolate;background:#171018!important;}
.sl-jewelry-wallpaper{position:fixed;inset:0;overflow:hidden;z-index:-1;pointer-events:none;background:#171018}
.sl-jewelry-wallpaper img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;opacity:0;transition:opacity 1.5s ease;filter:brightness(.86);user-select:none;-webkit-user-drag:none}
.sl-jewelry-wallpaper img.is-current{opacity:1}
.sl-jewelry-wallpaper:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,9,16,.23),rgba(16,9,16,.36));pointer-events:none}
html:not([data-course-user]) body.sl-jewelry-wallpaper-ready .hero,
html:not([data-course-user]) body.sl-jewelry-wallpaper-ready .access,
html:not([data-course-user]) body.sl-jewelry-wallpaper-ready .programCard,
html:not([data-course-user]) body.sl-jewelry-wallpaper-ready .metric,
html:not([data-course-user]) body.sl-jewelry-wallpaper-ready .panel{background:linear-gradient(145deg,rgba(37,25,35,.77),rgba(25,17,26,.72));border-color:#c5a46dbe}
html:not([data-course-user]) body.sl-jewelry-wallpaper-ready .hero h1,
html:not([data-course-user]) body.sl-jewelry-wallpaper-ready .sectionHead{text-shadow:0 2px 12px #000c}
body.sl-jewelry-wallpaper-ready .top, body.sl-jewelry-wallpaper-ready nav{position:relative}
body.sl-jewelry-wallpaper-ready .top .back{background:#221821dc;border:1px solid #bd9855;border-radius:12px;padding:8px 12px}
body.sl-jewelry-wallpaper-ready .hero>.eyebrow,body.sl-jewelry-wallpaper-ready .lead,body.sl-jewelry-wallpaper-ready footer{text-shadow:0 2px 6px #000,0 0 6px #000}
body.sl-jewelry-wallpaper-ready .hero:has(>.badge){background:rgba(30,20,30,.78);padding:clamp(14px,3vw,24px);border:1px solid #b68b5088;border-radius:18px}
@media(prefers-reduced-motion: reduce){.sl-jewelry-wallpaper img{transition:none}}
}
@media print{.sl-jewelry-wallpaper{display:none!important}}
`;
document.head.append(style);
const layer=document.createElement('div');layer.className='sl-jewelry-wallpaper';layer.setAttribute('aria-hidden','true');layer.inert=true;
const images=[new Image(),new Image()];for(const img of images){img.alt='';img.decoding='async';img.draggable=false;layer.append(img)}
document.body.prepend(layer);
let start;try{start=scenes.indexOf(new URLSearchParams(location.search).get('jewelryScene'))}catch{start=-1}
let scene=start>=0?start:Math.floor(Math.random()*scenes.length),active=-1,timer=null,dead=false,token=0;
const interval=26000;
function schedule(){clearTimeout(timer);if(!dead&&!document.hidden&&!reduced.matches)timer=setTimeout(()=>show((scene+1)%scenes.length),interval)}
function show(next){
 if(dead)return;
 const slot=active===0?1:0,img=images[slot],generation=++token;
 img.onload=()=>{
  if(dead||generation!==token||!layer.isConnected)return;
  const previous=active;img.classList.add('is-current');
  if(previous>=0)images[previous].classList.remove('is-current');
  active=slot;scene=next;layer.dataset.scene=scenes[scene];document.body.classList.add('sl-jewelry-wallpaper-ready');
  schedule();
 };
 img.onerror=()=>{if(dead||generation!==token)return;scene=next;schedule()};
 img.src=new URL(scenes[next]+'.webp',base).href;
}
const visibility=()=>{clearTimeout(timer);if(!document.hidden){if(active<0)show(scene);else schedule()}};
const motion=()=>schedule();
document.addEventListener('visibilitychange',visibility);
if(reduced.addEventListener)reduced.addEventListener('change',motion);else reduced.addListener(motion);
window.SLJewelryWallpapers={destroy(){dead=true;token++;clearTimeout(timer);document.removeEventListener('visibilitychange',visibility);if(reduced.removeEventListener)reduced.removeEventListener('change',motion);else reduced.removeListener(motion);layer.remove();style.remove();document.body?.classList.remove('sl-jewelry-wallpaper-ready')}};
show(scene);
})();
