/* Smart Home: lightweight local image rotation, no video/network telemetry. */
(function(d,w){'use strict';
const interval=30000,fade=1000,scene='smart-home-concept.webp?v=wallpaper-20270102';
const media=w.matchMedia('(prefers-reduced-motion: reduce)'),saveData=()=>Boolean(w.navigator?.connection?.saveData);
let timer=null,active=false,loaded=false,pending=false,layer;
const eligible=()=>!d.hidden&&!media.matches&&!saveData();
function cancel(){if(timer!==null){w.clearTimeout(timer);timer=null;}}
function plan(){cancel();if(eligible())timer=w.setTimeout(next,interval);}
function show(value){active=value;layer.classList.toggle('sl-home-bg-visible',value);}
function next(){timer=null;if(!eligible()){return;}if(active){show(false);plan();return;}if(loaded){show(true);plan();return;}if(pending){plan();return;}
 pending=true;const img=new Image();img.decoding='async';img.onload=()=>{pending=false;loaded=true;layer.style.backgroundImage='linear-gradient(180deg,rgba(12,13,16,.48),rgba(18,13,10,.69)),url("'+scene+'")';if(eligible())show(true);plan();};img.onerror=()=>{pending=false;plan();};img.src=scene;
}
function sync(){if(!eligible()){cancel();if(media.matches||saveData())show(false);return;}plan();}
function init(){
 layer=d.createElement('div');layer.className='sl-home-bg-layer';layer.setAttribute('aria-hidden','true');d.body.append(layer);
 d.addEventListener('visibilitychange',sync);w.addEventListener('pagehide',cancel);w.addEventListener('pageshow',sync);if(media.addEventListener)media.addEventListener('change',sync);else media.addListener(sync);
 w.navigator?.connection?.addEventListener?.('change',sync);
 sync();
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(document,window);
