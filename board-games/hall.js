/* Local hall shell. No network fetch, account, wagers, points or telemetry. */
(function(w,d){'use strict';const I=w.SLBoardGameText;if(!I)return;const U=new URLSearchParams(location.search),games=['chess','checkers','backgammon','longBackgammon'],p=d.getElementById('bg-language'),board=d.getElementById('bg-board'),status=d.getElementById('bg-status');let state={game:games.includes(U.get('game'))?U.get('game'):'chess',level:U.get('difficulty')==='easy'?'easy':'strong',lang:I.normalize(U.get('lang'))||I.normalize(d.documentElement.lang)||'en'},handle=null,mountId=0,hand=null,ghost=null,mirrorMap=new Map(),mirrorFrame=0,animating=false,animationSeq=0;const mirror=d.getElementById('bg-opponent-board');
const get=id=>d.getElementById(id),set=(id,value)=>{get(id).textContent=value},reduced=w.matchMedia('(prefers-reduced-motion:reduce)');
function clearMotion(){animationSeq++;animating=false;if(hand){hand.remove();hand=null}if(ghost){ghost.remove();ghost=null}}function dispose(){clearMotion();if(mirrorFrame){cancelAnimationFrame(mirrorFrame);mirrorFrame=0}mirrorMap.clear();mirror?.replaceChildren();try{handle?.destroy?.()}catch(e){}handle=null;board.replaceChildren()}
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
const handSvg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 74" style="transform:rotate(180deg)"><path d="M25 70c-7-8-15-14-17-23l-2-10c-.5-3 2-6 5-5l7 9-1-22c0-6 7-6 8-1l1 16-1-25c0-6 8-7 8 0l1 24 2-20c1-5 8-4 8 1l-1 22 4-11c2-4 8-2 7 3l-3 21c-1 10-7 16-10 21z" fill="#f1dfb8" stroke="#896a39" stroke-width="1.3" stroke-linejoin="round"/><path d="M16 53c5 3 10 7 11 12M26 34l2 8M34 34l1 6M43 36l-1 7" fill="none" stroke="#b39661" stroke-width="1.1" stroke-linecap="round"/><path d="M25 70h16l-1 4H27z" fill="#c39958"/></svg>';
function animateMove(move,id){
 if(id!==mountId||!move)return;
 clearMotion();mirrorRender();
 if(reduced.matches||!w.Element?.prototype.animate)return;
 const originalPath=Array.isArray(move.path)&&move.path.length>=2?move.path:[move.from,move.to],path=originalPath.map(e=>mirrorMap.get(e));
 if(path.some(x=>!x))return;const boxes=path.map(box);if(boxes.some(x=>!x))return;
 const from=path[0],pieces=Array.from(from.querySelectorAll('.ch-piece,.sun-draughts__piece,.bg-checker')),piece=pieces[pieces.length-1],pieceBox=box(piece);if(!piece||!pieceBox)return;
 const sequence=++animationSeq;animating=true;piece.style.visibility='hidden';
 const g=d.createElement('div');ghost=g;g.className='bg-move-piece';g.setAttribute('aria-hidden','true');g.style.width=pieceBox.width+'px';g.style.height=pieceBox.height+'px';
 const clone=piece.cloneNode(true),computed=w.getComputedStyle(piece);
 for(const k of ['background','backgroundColor','backgroundImage','border','borderRadius','boxShadow','color','fontSize','fontFamily','fontWeight','lineHeight','textShadow','display','alignItems','justifyContent','boxSizing','padding'])clone.style[k]=computed[k];
 for(const [k,v] of Object.entries({position:'static',inset:'auto',margin:'0',width:'100%',height:'100%',transform:'none',visibility:'visible',opacity:'1'}))clone.style.setProperty(k,v,'important');
 if(clone.classList.contains('bg-checker'))clone.replaceChildren();g.append(clone);d.body.append(g);
 const el=d.createElement('div');hand=el;el.className='bg-hand';el.setAttribute('aria-hidden','true');el.innerHTML=handSvg;d.body.append(el);
 const p0={x:pieceBox.left+pieceBox.width/2,y:pieceBox.top+pieceBox.height/2},centers=boxes.map(b=>({x:b.left+b.width/2,y:b.top+b.height/2}));centers[0]=p0;
 const last=centers[centers.length-1],stage=box(mirror),origin={x:stage.left+stage.width/2,y:stage.top-10},handAt=(p)=>'translate('+(p.x-22)+'px,'+(p.y-45)+'px)',pieceAt=(p)=>'translate('+(p.x-pieceBox.width/2)+'px,'+(p.y-pieceBox.height/2)+'px)';
 const duration=Math.min(4000,Math.max(220,Number(move.duration)||({chess:420,checkers:285,backgammon:500,longBackgammon:500}[state.game]||420)));
 const handFrames=[{transform:handAt(origin),opacity:0,offset:0},{transform:handAt(p0),opacity:.94,offset:.14}];
 const pieceFrames=[{transform:pieceAt(p0),offset:0},{transform:pieceAt(p0),offset:.14}];
 centers.slice(1).forEach((p,i)=>{const t=.14+.72*(i+1)/(centers.length-1);handFrames.push({transform:handAt(p),opacity:.95,offset:t});pieceFrames.push({transform:pieceAt(p),offset:t})});
 handFrames.push({transform:handAt(origin),opacity:0,offset:1});pieceFrames.push({transform:pieceAt(last),offset:1});
 try{const a=el.animate(handFrames,{duration,easing:'linear',fill:'forwards'}),b=g.animate(pieceFrames,{duration,easing:'linear',fill:'forwards'});Promise.allSettled([a.finished,b.finished]).then(()=>{if(sequence!==animationSeq)return;clearMotion();mirrorRender()})}catch(_){clearMotion();mirrorRender()}
}

function updateURL(){try{const url=new URL(location.href);url.searchParams.set('lang',state.lang);url.searchParams.set('game',state.game);url.searchParams.set('difficulty',state.level);history.replaceState(null,'',url)}catch(_){}}
function localize(){const L=I.values[state.lang],i=I.codes.indexOf(state.lang);d.documentElement.lang=state.lang;d.documentElement.dir=I.rtl(state.lang)?'rtl':'ltr';d.title=L[0]+' · Light of the Sun';p.value=state.lang;p.setAttribute('aria-label',I.labels[i]);set('bg-title',L[0]);set('bg-hall-label',L[1]);set('bg-opponent',L[2]);set('bg-no-stakes',L[3]);set('bg-safety',L[3]);set('bg-description',L[15]);set('bg-fallback',L[14]);set('bg-reset','↻ '+L[10]);get('bg-back').textContent='← '+L[11];get('bg-back').href='smart-home.html?lang='+encodeURIComponent(state.lang);get('bg-games').setAttribute('aria-label',L[1]);
 d.querySelectorAll('[data-game]').forEach((e,i)=>{e.lastElementChild.textContent=L[4+i];e.setAttribute('aria-pressed',String(e.dataset.game===state.game))});d.querySelectorAll('[data-difficulty]').forEach((e,i)=>{e.textContent=L[8+i];e.setAttribute('aria-pressed',String(e.dataset.difficulty===state.level))})}
async function mount(){const id=++mountId;dispose();localize();updateURL();const L=I.values[state.lang];status.textContent=L[12];const target=d.createElement('div');target.className='bg-engine';target.setAttribute('data-engine',state.game);board.append(target);
 try{const api=w.SLBoardGames?.[state.game];if(!api||typeof api.mount!=='function')throw Error('Unavailable game');const mounted=await api.mount(target,{language:state.lang,difficulty:state.level,onStatus:v=>{if(id===mountId)status.textContent=String(v??'')},onBotMove:move=>animateMove(move,id)});if(id!==mountId){mounted?.destroy?.();return}handle=mounted||{};if(status.textContent===L[12])status.textContent='';scheduleMirror()}catch(e){if(id===mountId)status.textContent=L[13]}}
I.codes.forEach((code,i)=>{const o=d.createElement('option');o.value=code;o.textContent=I.flags[i]+' '+I.names[i];p.append(o)});p.addEventListener('change',()=>{const l=I.normalize(p.value);if(l&&l!==state.lang){state.lang=l;void mount()}});d.querySelectorAll('[data-game]').forEach(e=>e.addEventListener('click',()=>{if(state.game!==e.dataset.game){state.game=e.dataset.game;void mount()}}));d.querySelectorAll('[data-difficulty]').forEach(e=>e.addEventListener('click',()=>{if(state.level!==e.dataset.difficulty){state.level=e.dataset.difficulty;void mount()}}));get('bg-reset').addEventListener('click',()=>{void mount()});w.addEventListener('pagehide',()=>{mountId++;dispose()});w.addEventListener('pageshow',e=>{if(e.persisted)void mount()});void mount();})(window,document);
