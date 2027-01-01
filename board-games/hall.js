/* Local hall shell. No network fetch, account, wagers, points or telemetry. */
(function(w,d){'use strict';const I=w.SLBoardGameText;if(!I)return;const U=new URLSearchParams(location.search),games=['chess','checkers','backgammon','longBackgammon'],p=d.getElementById('bg-language'),board=d.getElementById('bg-board'),status=d.getElementById('bg-status');let state={game:games.includes(U.get('game'))?U.get('game'):'chess',level:U.get('difficulty')==='easy'?'easy':'strong',lang:I.normalize(U.get('lang'))||I.normalize(d.documentElement.lang)||'en'},handle=null,mountId=0,hand=null,ghost=null,mirrorMap=new Map(),mirrorFrame=0,motionFrame=0,animating=false,animationSeq=0;const mirror=d.getElementById('bg-opponent-board');
const get=id=>d.getElementById(id),set=(id,value)=>{get(id).textContent=value},reduced=w.matchMedia('(prefers-reduced-motion:reduce)');
function clearMotion(){animationSeq++;animating=false;if(motionFrame){cancelAnimationFrame(motionFrame);motionFrame=0}if(hand){hand.remove();hand=null}if(ghost){ghost.remove();ghost=null}}function dispose(){clearMotion();if(mirrorFrame){cancelAnimationFrame(mirrorFrame);mirrorFrame=0}mirrorMap.clear();mirror?.replaceChildren();try{handle?.destroy?.()}catch(e){}handle=null;board.replaceChildren()}
function box(o){if(!o)return null;try{const b=typeof o.getBoundingClientRect==='function'?o.getBoundingClientRect():o;if(b.width>0&&b.height>0&&Number.isFinite(b.left)&&Number.isFinite(b.top))return b}catch(_){}return null}
function mirrorRender(){
 if(!mirror||animating)return;mirrorMap.clear();
 const root=board.querySelector('.sl-chess,.sun-draughts,.sl-bg'),src=root?.querySelector('.ch-board,.sun-draughts__board,.bg-board');
 if(!root||!src){mirror.replaceChildren();return}
 const wrap=d.createElement('div');wrap.className=root.className+' bg-mirror-wrap';wrap.dir='ltr';
 function clonePart(part){const c=part.cloneNode(true),old=Array.from(part.querySelectorAll('button')),copy=Array.from(c.querySelectorAll('button'));
 old.forEach((e,i)=>{if(copy[i])mirrorMap.set(e,copy[i])});
 for(const e of [c,...c.querySelectorAll('*')]){for(const name of ['id','role','aria-label','aria-pressed','aria-live','data-square','data-index','tabindex'])e.removeAttribute(name);if(e.tagName==='BUTTON')e.tabIndex=-1;for(const cl of ['selected','legal','target','last','bg-selected','bg-last','bg-source','bg-target','sun-draughts__selected','sun-draughts__target','sun-draughts__last'])e.classList.remove(cl)}
 wrap.append(c)}
 const counters=root.querySelector('.bg-counters');if(counters)clonePart(counters);clonePart(src);mirror.replaceChildren(wrap)
}
function scheduleMirror(){if(animating||mirrorFrame)return;mirrorFrame=requestAnimationFrame(()=>{mirrorFrame=0;mirrorRender()})}
const observer=new MutationObserver(scheduleMirror);observer.observe(board,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','aria-label']});
const armSvgMarkup='<defs><linearGradient id="bg-sleeve" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f4f4f3"/><stop offset=".26" stop-color="#dedede"/><stop offset=".66" stop-color="#b5b5b4"/><stop offset="1" stop-color="#777776"/></linearGradient><linearGradient id="bg-cuff" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fafafa"/><stop offset="1" stop-color="#9b9b9a"/></linearGradient><linearGradient id="bg-skin" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#dddddc"/><stop offset=".35" stop-color="#bfbfbd"/><stop offset="1" stop-color="#767675"/></linearGradient><filter id="bg-arm-shadow" x="-50%" y="-40%" width="200%" height="220%"><feDropShadow dx="1.3" dy="3" stdDeviation="2.3" flood-color="#000" flood-opacity=".7"/></filter></defs><g filter="url(#bg-arm-shadow)"><path class="bg-arm-upper" fill="url(#bg-sleeve)" stroke="#555" stroke-width="1.1" stroke-linejoin="round"/><path class="bg-arm-lower" fill="url(#bg-sleeve)" stroke="#666" stroke-width="1" stroke-linejoin="round"/><path class="bg-arm-crease" fill="none" stroke="#777" stroke-width="1.2" stroke-linecap="round" opacity=".6"/><path class="bg-arm-cuff" fill="url(#bg-cuff)" stroke="#777" stroke-width="1.15" stroke-linejoin="round"/><path class="bg-arm-cuff-seam" fill="none" stroke="#777" stroke-width="1.1" stroke-linecap="round"/><circle class="bg-arm-button" r="1.7" fill="#444" stroke="#bbb" stroke-width=".45"/><g class="bg-arm-hand"><path d="M0 -7 C5 -8 8 -10 12 -9 C16 -8 20 -9 24 -7 L31 -4 Q35 -2 33 0 Q32 2 28 0 L24 -2 Q23 0 25 2 L32 4 Q35 6 32 8 Q29 9 24 6 L19 3 Q15 8 10 8 L3 7 L0 6Z" fill="url(#bg-skin)" stroke="#575757" stroke-width=".8" stroke-linejoin="round"/><path d="M11 -7 C15 -3 16 1 19 3 M22 -3 L26 -3 M14 6 L18 3" fill="none" stroke="#797978" stroke-width=".65" stroke-linecap="round"/><path d="M29 -4 L32 -2 M29 5 L32 6" stroke="#e5e5e4" stroke-width=".85" stroke-linecap="round"/></g></g>';
const clamp01=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp01(v);return v*v*(3-2*v)},mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
function unit(a,b){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return{x:dx/l,y:dy/l}}
function perpendicular(u){return{x:-u.y,y:u.x}}
function shifted(p,n,v){return{x:p.x+n.x*v,y:p.y+n.y*v}}
const xy=p=>p.x.toFixed(2)+' '+p.y.toFixed(2);
function tube(a,b,wa,wb){const u=unit(a,b),n=perpendicular(u),ap=shifted(a,n,wa),am=shifted(a,n,-wa),bp=shifted(b,n,wb),bm=shifted(b,n,-wb),ahead=shifted(b,u,wb*.32),behind=shifted(a,u,-wa*.32);return 'M'+xy(ap)+' L'+xy(bp)+' Q'+xy(ahead)+' '+xy(bm)+' L'+xy(am)+' Q'+xy(behind)+' '+xy(ap)+' Z'}
function animateMove(move,id){
 if(id!==mountId||!move)return;
 clearMotion();mirrorRender();
 if(reduced.matches||document.hidden)return;
 const panel=mirror?.closest('.bg-opponent'),panelBox=box(panel),photo=panel?.querySelector('.bg-photo img'),photoBox=box(photo);
 if(!panelBox||!photoBox)return;
 const originalPath=Array.isArray(move.path)&&move.path.length>=2?move.path:[move.from,move.to],path=originalPath.map(e=>mirrorMap.get(e));
 if(path.some(x=>!x))return;const boxes=path.map(box);if(boxes.some(x=>!x))return;
 const from=path[0],pieces=Array.from(from.querySelectorAll('.ch-piece,.sun-draughts__piece,.bg-checker')),piece=pieces[pieces.length-1],pieceBox=box(piece);if(!piece||!pieceBox)return;
 const local=(x,y)=>({x:x-panelBox.left,y:y-panelBox.top}),sequence=++animationSeq;animating=true;
 const clone=piece.cloneNode(true),computed=w.getComputedStyle(piece);piece.style.visibility='hidden';
 const g=d.createElement('div');ghost=g;g.className='bg-move-piece bg-articulated-piece';g.setAttribute('aria-hidden','true');g.style.width=pieceBox.width+'px';g.style.height=pieceBox.height+'px';
 for(const k of ['background','backgroundColor','backgroundImage','border','borderRadius','boxShadow','color','fontSize','fontFamily','fontWeight','lineHeight','textShadow','display','alignItems','justifyContent','boxSizing','padding'])clone.style[k]=computed[k];
 for(const [k,v] of Object.entries({position:'static',inset:'auto',margin:'0',width:'100%',height:'100%',transform:'none',visibility:'visible',opacity:'1'}))clone.style.setProperty(k,v,'important');
 if(clone.classList.contains('bg-checker'))clone.replaceChildren();if(clone.classList.contains('ch-piece'))clone.style.fontSize=Math.min(parseFloat(computed.fontSize)||pieceBox.height,pieceBox.height*1.08)+'px';g.append(clone);panel.append(g);
 const svg=d.createElementNS('http://www.w3.org/2000/svg','svg');hand=svg;svg.setAttribute('class','bg-hand bg-articulated');svg.setAttribute('viewBox','0 0 '+panelBox.width+' '+panelBox.height);svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.innerHTML=armSvgMarkup;panel.append(svg);
 const q=sel=>svg.querySelector(sel),upper=q('.bg-arm-upper'),lower=q('.bg-arm-lower'),crease=q('.bg-arm-crease'),cuff=q('.bg-arm-cuff'),seam=q('.bg-arm-cuff-seam'),button=q('.bg-arm-button'),handGroup=q('.bg-arm-hand');
 const p0=local(pieceBox.left+pieceBox.width/2,pieceBox.top+pieceBox.height/2),centers=boxes.map(b=>local(b.left+b.width/2,b.top+b.height/2));centers[0]=p0;
 const last=centers[centers.length-1],s=Math.max(.58,Math.min(1.2,panelBox.width/440)),nw=photo.naturalWidth||904,nh=photo.naturalHeight||1600,imgRatio=Math.min(photoBox.width/nw,photoBox.height/nh),iw=nw*imgRatio,ih=nh*imgRatio,imgLeft=photoBox.left+(photoBox.width-iw)/2,imgTop=photoBox.top+(photoBox.height-ih)/2;
 const side=p0.x>panelBox.width*.5?1:-1,shoulder=local(imgLeft+iw*(side>0?.73:.27),imgTop+ih*.36),idle=local(imgLeft+iw*(side>0?.57:.43),imgTop+ih*.45);
 const duration=Math.min(8500,Math.max(350,Number(move.duration)||850));
 const pieceAt=(p,scale=1)=>'translate('+(p.x-pieceBox.width/2)+'px,'+(p.y-pieceBox.height/2)+'px) scale('+scale+')';
 function track(a){const count=centers.length-1,at=clamp01(a)*count,i=Math.min(count-1,Math.floor(at));return mix(centers[i],centers[i+1],smooth(at-i))}
 function drawArm(grip){
   const delta={x:grip.x-shoulder.x,y:grip.y-shoulder.y},elbow={x:shoulder.x+delta.x*.38+side*25*s,y:shoulder.y+delta.y*.50+10*s},u=unit(elbow,grip),n=perpendicular(u),wrist=shifted(grip,u,-28*s),cuffStart=shifted(wrist,u,-12*s),angle=Math.atan2(u.y,u.x)*180/Math.PI;
   upper.setAttribute('d',tube(shoulder,elbow,23*s,18*s));lower.setAttribute('d',tube(elbow,cuffStart,18*s,12*s));
   const cn=shifted(elbow,n,12*s),wn=shifted(cuffStart,n,8*s);crease.setAttribute('d','M'+xy(cn)+' Q'+xy(shifted(mix(elbow,cuffStart,.48),n,4*s))+' '+xy(wn));
   cuff.setAttribute('d',tube(cuffStart,wrist,12*s,9*s));seam.setAttribute('d','M'+xy(shifted(cuffStart,n,10*s))+' L'+xy(shifted(cuffStart,n,-10*s)));
   const cb=shifted(mix(cuffStart,wrist,.55),n,5*s);button.setAttribute('cx',cb.x);button.setAttribute('cy',cb.y);button.setAttribute('r',1.65*s);
   handGroup.setAttribute('transform','translate('+xy(wrist)+') rotate('+angle.toFixed(2)+') scale('+s+')');
 }
 let startTime=0;
 function frame(now){if(sequence!==animationSeq||id!==mountId)return;if(!startTime)startTime=now;const t=clamp01((now-startTime)/duration);let p=p0,grip=idle,lift=0;
  if(t<.22){grip=mix(idle,p0,smooth(t/.22));}
  else if(t<.78){const a=(t-.22)/.56;p=track(a);lift=Math.sin(a*Math.PI)*5*s;p={x:p.x,y:p.y-lift};grip=p;}
  else{p=last;grip=mix(last,idle,smooth((t-.78)/.22))}
  g.style.transform=pieceAt(p,1+(lift/(5*s||1))*.08);svg.style.opacity=String(Math.min(1,t/.07,(1-t)/.08));drawArm(grip);
  if(t<1)motionFrame=requestAnimationFrame(frame);else{motionFrame=0;clearMotion();mirrorRender()}
 }
 g.style.transform=pieceAt(p0);drawArm(idle);motionFrame=requestAnimationFrame(frame);
}

function updateURL(){try{const url=new URL(location.href);url.searchParams.set('lang',state.lang);url.searchParams.set('game',state.game);url.searchParams.set('difficulty',state.level);history.replaceState(null,'',url)}catch(_){}}
function localize(){const L=I.values[state.lang],i=I.codes.indexOf(state.lang);d.documentElement.lang=state.lang;d.documentElement.dir=I.rtl(state.lang)?'rtl':'ltr';d.title=L[0]+' · Light of the Sun';p.value=state.lang;p.setAttribute('aria-label',I.labels[i]);set('bg-title',L[0]);set('bg-hall-label',L[1]);set('bg-opponent',L[2]);set('bg-no-stakes',L[3]);set('bg-safety',L[3]);set('bg-description',L[15]);set('bg-fallback',L[14]);set('bg-reset','↻ '+L[10]);get('bg-back').textContent='← '+L[11];get('bg-back').href='smart-home.html?lang='+encodeURIComponent(state.lang);get('bg-games').setAttribute('aria-label',L[1]);
 d.querySelectorAll('[data-game]').forEach((e,i)=>{e.lastElementChild.textContent=L[4+i];e.setAttribute('aria-pressed',String(e.dataset.game===state.game))});d.querySelectorAll('[data-difficulty]').forEach((e,i)=>{e.textContent=L[8+i];e.setAttribute('aria-pressed',String(e.dataset.difficulty===state.level))})}
async function mount(){const id=++mountId;dispose();localize();updateURL();const L=I.values[state.lang];status.textContent=L[12];const target=d.createElement('div');target.className='bg-engine';target.setAttribute('data-engine',state.game);board.append(target);
 try{const api=w.SLBoardGames?.[state.game];if(!api||typeof api.mount!=='function')throw Error('Unavailable game');const mounted=await api.mount(target,{language:state.lang,difficulty:state.level,onStatus:v=>{if(id===mountId)status.textContent=String(v??'')},onBotMove:move=>animateMove(move,id)});if(id!==mountId){mounted?.destroy?.();return}handle=mounted||{};if(status.textContent===L[12])status.textContent='';scheduleMirror()}catch(e){if(id===mountId)status.textContent=L[13]}}
I.codes.forEach((code,i)=>{const o=d.createElement('option');o.value=code;o.textContent=I.flags[i]+' '+I.names[i];p.append(o)});p.addEventListener('change',()=>{const l=I.normalize(p.value);if(l&&l!==state.lang){state.lang=l;void mount()}});d.querySelectorAll('[data-game]').forEach(e=>e.addEventListener('click',()=>{if(state.game!==e.dataset.game){state.game=e.dataset.game;void mount()}}));d.querySelectorAll('[data-difficulty]').forEach(e=>e.addEventListener('click',()=>{if(state.level!==e.dataset.difficulty){state.level=e.dataset.difficulty;void mount()}}));get('bg-reset').addEventListener('click',()=>{void mount()});d.addEventListener('visibilitychange',()=>{if(document.hidden){clearMotion();mirrorRender()}else scheduleMirror()});w.addEventListener('pagehide',()=>{mountId++;dispose()});w.addEventListener('pageshow',e=>{if(e.persisted)void mount()});void mount();})(window,document);
