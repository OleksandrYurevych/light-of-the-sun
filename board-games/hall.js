/* Local hall shell. No network fetch, account, wagers, points or telemetry. */
(function(w,d){'use strict';const I=w.SLBoardGameText;if(!I)return;const U=new URLSearchParams(location.search),games=['chess','checkers','backgammon','longBackgammon','diceThousand','poker','blackjack','roulette','durak','battleship'],p=d.getElementById('bg-language'),board=d.getElementById('bg-board'),status=d.getElementById('bg-status');let guideHandle=null;const guideRoot=d.getElementById('bg-training');let state={game:games.includes(U.get('game'))?U.get('game'):'chess',level:U.get('difficulty')==='easy'?'easy':'strong',lang:I.normalize(U.get('lang'))||I.normalize(d.documentElement.lang)||'en'},handle=null,mountId=0,hand=null,ghost=null,mirrorMap=new Map(),mirrorFrame=0,motionFrame=0,animating=false,animationSeq=0;const mirror=d.getElementById('bg-opponent-board');
const get=id=>d.getElementById(id),set=(id,value)=>{get(id).textContent=value},reduced=w.matchMedia('(prefers-reduced-motion:reduce)');
function clearMotion(){animationSeq++;animating=false;if(motionFrame){cancelAnimationFrame(motionFrame);motionFrame=0}if(hand){hand.remove();hand=null}if(ghost){ghost.remove();ghost=null}}function dispose(){try{guideHandle?.destroy?.()}catch(_){}guideHandle=null;guideRoot?.replaceChildren();clearMotion();if(mirrorFrame){cancelAnimationFrame(mirrorFrame);mirrorFrame=0}mirrorMap.clear();mirror?.replaceChildren();try{handle?.destroy?.()}catch(e){}handle=null;board.replaceChildren()}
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

// Size only the interactive board from its true page-top coordinate, not from the
// guide below, current scroll position, or the scaled mirror. CSS is the fallback.
let fitFrame=0;const desktopFit=()=>w.innerWidth>=1000&&w.innerHeight>=550;
function layoutTop(el){let y=0;for(let n=el;n;n=n.offsetParent)y+=n.offsetTop||0;return y}
function fitTabletop(){if(!desktopFit()){board.style.removeProperty('--bg-fit-height');return}
 const src=board.querySelector('.ch-board,.sun-draughts__board,.sl-bg .bg-board');if(!src)return;
 const h=Math.floor(Math.min(w.innerHeight,d.documentElement.clientHeight||w.innerHeight)-layoutTop(src)-16);
 const next=Math.max(180,h)+'px';if(board.style.getPropertyValue('--bg-fit-height')!==next)board.style.setProperty('--bg-fit-height',next);
}
function scheduleFit(){if(fitFrame)return;fitFrame=requestAnimationFrame(()=>{fitFrame=0;fitTabletop()})}
w.addEventListener('resize',scheduleFit,{passive:true});w.visualViewport?.addEventListener('resize',scheduleFit,{passive:true});
if(w.ResizeObserver){const fitObserver=new ResizeObserver(scheduleFit);for(const e of d.querySelectorAll('header,.bg-heading,.bg-control-panel,#bg-board'))fitObserver.observe(e)}
d.fonts?.ready?.then(scheduleFit);
function scheduleMirror(){scheduleFit();if(animating||mirrorFrame)return;mirrorFrame=requestAnimationFrame(()=>{mirrorFrame=0;mirrorRender()})}
const observer=new MutationObserver(scheduleMirror);observer.observe(board,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','aria-label']});
/* Photographic gesture sprites: five poses from the supplied chess/checkers
   video, separate poses from the supplied backgammon video. Only masked
   grayscale hand/wrist pixels; no raw video, audio, room, face or tracking. */
const assetBase=new URL('.',d.currentScript.src);
const loadImage=(name)=>{const im=new Image();im.decoding='async';im.src=new URL(name,assetBase).href;return im};
const motionAssets={chess:loadImage('hand-chess-recorded.png'),backgammon:loadImage('hand-backgammon-recorded.png'),sleeve:loadImage('portrait-sleeve-textures.webp'),backgammonSleeve:(()=>{const im=new Image();im.decoding='async';if(w.SLBackgammonPhotos?.sleeve)im.src=w.SLBackgammonPhotos.sleeve;return im})()};
const clamp01=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp01(v);return v*v*(3-2*v)},mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
function unit(a,b){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;return{x:dx/l,y:dy/l}}
function shifted(p,n,v){return{x:p.x+n.x*v,y:p.y+n.y*v}}
function animateMove(move,id){
 if(id!==mountId||!move)return;
 clearMotion();mirrorRender();
 if(reduced.matches||document.hidden)return;
 const isBack=state.game==='backgammon'||state.game==='longBackgammon',sheet=isBack?motionAssets.backgammon:motionAssets.chess,texture=isBack?motionAssets.backgammonSleeve:motionAssets.sleeve;
 if(!sheet.complete||sheet.naturalWidth<176||!texture.complete||texture.naturalWidth<(isBack?240:576))return; // no synthetic substitute
 const poses=Math.floor(sheet.naturalWidth/176);
 const panel=mirror?.closest('.bg-opponent'),panelBox=box(panel),photo=panel?.querySelector('.bg-photo img'),photoBox=box(photo);
 if(!panelBox||!photoBox)return;
 const originalPath=Array.isArray(move.path)&&move.path.length>=2?move.path:[move.from,move.to],path=originalPath.map(e=>mirrorMap.get(e));
 if(path.some(x=>!x))return;const boxes=path.map(box);if(boxes.some(x=>!x))return;
 const from=path[0],pieces=Array.from(from.querySelectorAll('.ch-piece,.sun-draughts__piece,.bg-checker')),piece=pieces[pieces.length-1],pieceBox=box(piece);if(!piece||!pieceBox)return;
 const canvas=d.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
 const local=(x,y)=>({x:x-panelBox.left,y:y-panelBox.top}),sequence=++animationSeq;animating=true;
 const clone=piece.cloneNode(true),computed=w.getComputedStyle(piece);piece.style.visibility='hidden';
 const g=d.createElement('div');ghost=g;g.className='bg-move-piece bg-articulated-piece';g.setAttribute('aria-hidden','true');g.style.width=pieceBox.width+'px';g.style.height=pieceBox.height+'px';
 for(const k of ['background','backgroundColor','backgroundImage','border','borderRadius','boxShadow','color','fontSize','fontFamily','fontWeight','lineHeight','textShadow','display','alignItems','justifyContent','boxSizing','padding'])clone.style[k]=computed[k];
 for(const [k,v] of Object.entries({position:'static',inset:'auto',margin:'0',width:'100%',height:'100%',transform:'none',visibility:'visible',opacity:'1'}))clone.style.setProperty(k,v,'important');
 if(clone.classList.contains('bg-checker'))clone.replaceChildren();if(clone.classList.contains('ch-piece'))clone.style.fontSize=Math.min(parseFloat(computed.fontSize)||pieceBox.height,pieceBox.height*1.08)+'px';g.append(clone);panel.append(g);
 const dpr=Math.min(2,w.devicePixelRatio||1);canvas.width=Math.round(panelBox.width*dpr);canvas.height=Math.round(panelBox.height*dpr);hand=canvas;canvas.className='bg-hand bg-articulated bg-recorded-hand';canvas.setAttribute('aria-hidden','true');canvas.style.opacity='1';canvas.dataset.motionSource=isBack?'recorded-backgammon':'recorded-chess-checkers';panel.append(canvas);ctx.scale(dpr,dpr);
 const p0=local(pieceBox.left+pieceBox.width/2,pieceBox.top+pieceBox.height/2),centers=boxes.map(b=>local(b.left+b.width/2,b.top+b.height/2));centers[0]=p0;
 const last=centers[centers.length-1],s=Math.max(.56,Math.min(1.16,panelBox.width/440)),nw=photo.naturalWidth||943,nh=photo.naturalHeight||1668,imgRatio=Math.min(photoBox.width/nw,photoBox.height/nh),iw=nw*imgRatio,ih=nh*imgRatio,imgLeft=photoBox.left+(photoBox.width-iw)/2,imgTop=photoBox.top+(photoBox.height-ih)/2;
 // The recording shows the subject's right hand (viewer-left), kept anatomically
 // consistent for every destination rather than mirroring to the other arm.
 const baseElbow=isBack?local(imgLeft+iw*.10,imgTop+ih*.61):local(imgLeft+iw*.16,imgTop+ih*.60),idle=isBack?local(imgLeft+iw*.21,imgTop+ih*.77):local(imgLeft+iw*.44,imgTop+ih*.45);
 const duration=Math.min(8500,Math.max(350,Number(move.duration)||850)),gripDistance=(isBack?76:47)*s,handScale=gripDistance/112;
 const pieceAt=(p,scale=1)=>'translate('+(p.x-pieceBox.width/2)+'px,'+(p.y-pieceBox.height/2)+'px) scale('+scale+')';
 function track(a){const count=centers.length-1,at=clamp01(a)*count,i=Math.min(count-1,Math.floor(at));return mix(centers[i],centers[i+1],smooth(at-i))}
 // Photo-textured smooth sleeve segments, based on actual white-shirt fabric
 // sampled from the authorized avatar portrait. No polygon/arrow hand drawing.
 function sleeve(a,b,wa,wb,index,overlap=6*s,blendOrigin=false){
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(len<1)return;
  ctx.save();ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(dy,dx));
  const left=-overlap,right=len+overlap,m=Math.max(wa,wb);
  ctx.beginPath();ctx.moveTo(left,-wa*.72);
  ctx.quadraticCurveTo(left-wa*.22,-wa,left+wa*.34,-wa);
  ctx.bezierCurveTo(len*.26,-wa*1.02,len*.74,-wb*1.05,right,-wb*.88);
  ctx.quadraticCurveTo(right+wb*.34,0,right,wb*.88);
  ctx.bezierCurveTo(len*.70,wb*1.08,len*.25,wa*.96,left+wa*.30,wa);
  ctx.quadraticCurveTo(left-wa*.25,wa*.72,left,-wa*.72);ctx.closePath();
  ctx.save();ctx.shadowBlur=5*s;ctx.shadowColor='rgba(0,0,0,.44)';ctx.fillStyle='#a3a3a2';ctx.fill();ctx.restore();
  ctx.clip();ctx.drawImage(texture,index*192,0,192,128,left-wa*.5,-m*1.12,right-left+wa,m*2.24);
  const shade=ctx.createLinearGradient(0,-m,0,m);shade.addColorStop(0,'rgba(0,0,0,.14)');shade.addColorStop(.27,'rgba(255,255,255,.04)');shade.addColorStop(.62,'rgba(0,0,0,0)');shade.addColorStop(1,'rgba(0,0,0,.24)');ctx.fillStyle=shade;ctx.fillRect(left-wa,-m*1.3,right-left+wa*2,m*2.6);if(blendOrigin){const end=left+Math.min(len*.42,37*s),fade=ctx.createLinearGradient(left-wa*.4,0,end,0);fade.addColorStop(0,'rgba(0,0,0,1)');fade.addColorStop(1,'rgba(0,0,0,0)');ctx.globalCompositeOperation='destination-out';ctx.fillStyle=fade;ctx.fillRect(left-wa,-m*1.5,end-left+wa,m*3)}ctx.restore();
 }
 function poseFrame(progress){const x=clamp01(progress)*(poses-1),i=Math.floor(x),f=x-i;return [i,Math.min(poses-1,i+1),f]}
 function drawArm(grip,pose,reach,opacity){
   ctx.clearRect(0,0,panelBox.width,panelBox.height);ctx.globalAlpha=clamp01(opacity);
   const elbow={x:baseElbow.x+Math.max(-14*s,Math.min(32*s,(grip.x-idle.x)*.12))*reach,y:baseElbow.y+Math.max(-10*s,Math.min(23*s,(grip.y-idle.y)*.075))*reach},u=unit(elbow,grip),wrist=shifted(grip,u,-gripDistance),cuffStart=shifted(wrist,u,-13*s);
   // The original photograph already has a seated upper arm. Blend directly
   // into its real lower sleeve/elbow instead of drawing a second long arm
   // down the chest. The recorded hand is unchanged.
   if(isBack){
    // A single actual cropped photographic cuff and sleeve from the portrait,
    // not a stroked/fabric-textured polygon. Wrist and grip are the real pose anchors.
    const len=Math.hypot(wrist.x-elbow.x,wrist.y-elbow.y);
    if(len>8){ctx.save();ctx.translate(elbow.x,elbow.y);ctx.rotate(Math.atan2(u.y,u.x));
      ctx.drawImage(texture,-10*s,-32*s,len+13*s,64*s);ctx.restore()}
   }else{sleeve(elbow,cuffStart,21*s,12*s,1,10*s,true);sleeve(cuffStart,wrist,12*s,9.5*s,2,2*s);}
   const angle=Math.atan2(u.y,u.x),[i,j,f]=poseFrame(pose);
   ctx.save();ctx.translate(wrist.x,wrist.y);ctx.rotate(angle);ctx.scale(handScale,handScale);ctx.globalAlpha=opacity*(1-f);
   // Never crossfade two backgammon photographs into translucent doubled fingers.
   // Recorded frames in file order: closed grip, pinch, extended fingers.
   const visiblePose=isBack?(pose<.20?2:pose<.48?1:pose<.76?0:2):i;
   if(isBack){ctx.globalAlpha=opacity;ctx.drawImage(sheet,visiblePose*176,0,176,180,-20,-90,176,180)}
   else{ctx.drawImage(sheet,i*176,0,176,180,-20,-90,176,180);if(f>0){ctx.globalAlpha=opacity*f;ctx.drawImage(sheet,j*176,0,176,180,-20,-90,176,180)}}
   ctx.restore();ctx.globalAlpha=1;canvas.dataset.pose=String(visiblePose);canvas.dataset.graspX=grip.x.toFixed(1);canvas.dataset.graspY=grip.y.toFixed(1);
 }
 let startTime=0;
 function frame(now){if(sequence!==animationSeq||id!==mountId)return;if(!startTime)startTime=now;const t=clamp01((now-startTime)/duration);let p=p0,grip=idle,lift=0,pose=0,reach=0;
  // Timing measured from the supplied reach/pinch/carry/release recordings;
  // the actual path is retargeted to the real projected legal move.
  if(t<.22){const a=smooth(t/.22);grip=mix(idle,p0,a);pose=.24*a;reach=a;}
  else if(t<.33){const a=smooth((t-.22)/.11);grip=p0;pose=.24+.28*a;reach=1;}
  else if(t<.73){const a=(t-.33)/.40;p=track(a);lift=Math.sin(a*Math.PI)*6*s;p={x:p.x,y:p.y-lift};grip=p;pose=.52+.28*smooth(a);reach=1;}
  else if(t<.80){p=last;grip=last;pose=.80+.20*smooth((t-.73)/.07);reach=1;}
  else{const a=smooth((t-.80)/.20);p=last;grip=mix(last,idle,a);pose=1-a;reach=1-a;}
  g.style.transform=pieceAt(p,1+(lift/(6*s||1))*.06);
  const opacity=Math.min(1,t/.085,(1-t)/.095);drawArm(grip,pose,reach,opacity);
  if(t<1)motionFrame=requestAnimationFrame(frame);else{motionFrame=0;clearMotion();mirrorRender()}
 }
 g.style.transform=pieceAt(p0);drawArm(idle,0,0,0);motionFrame=requestAnimationFrame(frame);
}

const guideGames=new Set(['chess','checkers','backgammon','longBackgammon','diceThousand']),strongOnly=new Set(['durak','poker','blackjack','roulette']);
function effectiveLevel(){return strongOnly.has(state.game)?'strong':state.level}
function gameTitle(game,L){const names={chess:L[4],checkers:L[5],backgammon:L[6],longBackgammon:L[7],diceThousand:w.SLThousandLabels?.[state.lang]?.[0]||'Dice — Thousand',durak:w.SLDurakLabels?.[state.lang]?.[0]||'Durak',poker:w.SLCardGameLabels?.poker?.[state.lang]||'Poker',blackjack:w.SLCardGameLabels?.blackjack?.[state.lang]||'Blackjack',roulette:w.SLRouletteLabels?.[state.lang]?.[0]||'Roulette',battleship:w.SLBattleshipLabels?.[state.lang]?.[0]||'Battleship'};return names[game]||game}
function updateURL(){try{const url=new URL(location.href);url.searchParams.set('lang',state.lang);url.searchParams.set('game',state.game);url.searchParams.set('difficulty',effectiveLevel());history.replaceState(null,'',url)}catch(_){}}
const difficultyNames={"en":"Difficulty","uk":"Складність","ru":"Сложность","ka":"სირთულე","ar":"الصعوبة","hy":"Բարդություն","pl":"Trudność","ro":"Dificultate","de":"Schwierigkeit","fr":"Difficulté","es":"Dificultad","it":"Difficoltà","pt":"Dificuldade","nl":"Moeilijkheid","sv":"Svårighetsgrad","no":"Vanskelighetsgrad","da":"Sværhedsgrad","fi":"Vaikeustaso","cs":"Obtížnost","sk":"Obtiažnosť","hu":"Nehézség","bg":"Трудност","el":"Δυσκολία","tr":"Zorluk","he":"רמת קושי","fa":"سختی","az":"Çətinlik","kk":"Қиындық","zh":"难度","ja":"難易度","ko":"난이도","hi":"कठिनाई","bn":"কঠিনতা","ur":"مشکل کی سطح","id":"Kesulitan","vi":"Độ khó","th":"ระดับความยาก","fil":"Hirap","sw":"Ugumu","sr":"Težina"};
function renderWins(){
 const root=get('bg-wins'),stats=w.SLHallWins?.counts();if(!root||!stats)return;
 const t=I.winLabels?.[state.lang]||I.winLabels?.en||['My wins','Total wins','Correct demo predictions','Saved in this browser'],L=I.values[state.lang];
 set('bg-wins-label',t[0]);set('bg-wins-count',String(stats.total));set('bg-wins-total-label',t[1]);set('bg-wins-total',String(stats.total));
 const list=get('bg-wins-list');list.replaceChildren();for(const g of games){if(g==='roulette')continue;const row=d.createElement('div'),name=d.createElement('dt'),number=d.createElement('dd');row.className='bg-wins-row';name.textContent=gameTitle(g,L);number.textContent=String(stats.byGame[g]||0);row.append(name,number);list.append(row)}
 set('bg-wins-prediction-label',gameTitle('roulette',L)+' — '+t[2]);set('bg-wins-prediction-count',String(stats.predictions));set('bg-wins-note',stats.stored?t[3]:'');
}
function localize(){const L=I.values[state.lang],i=I.codes.indexOf(state.lang);d.documentElement.lang=state.lang;d.documentElement.dir=I.rtl(state.lang)?'rtl':'ltr';d.title=L[0]+' · Light of the Sun';p.value=state.lang;p.setAttribute('aria-label',I.labels[i]);set('bg-title',L[0]);set('bg-hall-label',L[1]);set('bg-opponent',L[2]);set('bg-no-stakes',L[3]);const tip=I.tips?.[state.lang]||I.tips?.en;if(tip){set('bg-tip-text',tip[0]);set('bg-tip-note',tip[1])}set('bg-safety',L[3]);set('bg-description',L[15]);set('bg-fallback',L[14]);set('bg-reset','↻ '+L[10]);get('bg-back').textContent='← '+L[11];get('bg-back').href='smart-home.html?lang='+encodeURIComponent(state.lang);get('bg-games').setAttribute('aria-label',L[1]);d.querySelector('.bg-difficulty')?.setAttribute('aria-label',difficultyNames[state.lang]||difficultyNames.en);const diff=d.querySelector('.bg-difficulty');if(diff)diff.hidden=strongOnly.has(state.game);
 d.querySelectorAll('[data-game]').forEach((e,i)=>{const full=gameTitle(e.dataset.game,L),short=I.compactNames?.[state.lang]?.[e.dataset.game];e.lastElementChild.textContent=short||full;e.title=full;e.setAttribute('aria-label',full);e.setAttribute('aria-pressed',String(e.dataset.game===state.game))});d.querySelectorAll('[data-difficulty]').forEach((e,i)=>{e.textContent=L[8+i];e.setAttribute('aria-pressed',String(e.dataset.difficulty===state.level))});renderWins()}
const portraitElement=d.querySelector('.bg-photo img'),originalPortrait=portraitElement?.getAttribute('src');
function choosePortrait(){board.style.removeProperty('--bg-fit-height');d.documentElement.dataset.bgGame=state.game;if(!portraitElement)return;const isBack=state.game==='backgammon'||state.game==='longBackgammon';const src=isBack&&w.SLBackgammonPhotos?.portrait?w.SLBackgammonPhotos.portrait:originalPortrait;if(src&&portraitElement.getAttribute('src')!==src)portraitElement.setAttribute('src',src);}
async function mount(){const id=++mountId;dispose();get('bg-reset').disabled=true;choosePortrait();localize();updateURL();if(guideRoot&&guideGames.has(state.game)&&w.SLStrategyGuides?.mount){try{guideHandle=w.SLStrategyGuides.mount(guideRoot,{game:state.game,language:state.lang})}catch(_){guideRoot.replaceChildren()}}const L=I.values[state.lang];status.textContent=L[12];const target=d.createElement('div');target.className='bg-engine';target.setAttribute('data-engine',state.game);board.append(target);
 try{const api=w.SLBoardGames?.[state.game];if(!api||typeof api.mount!=='function')throw Error('Unavailable game');const stats=w.SLHallWins?.open(state.game,effectiveLevel());const mounted=await api.mount(target,{language:state.lang,difficulty:effectiveLevel(),onNewRound:()=>{if(id===mountId){stats?.newRound();renderWins()}},onResult:result=>{if(id===mountId&&result?.winner==='human'&&stats?.humanWin())renderWins()},onPredictionMatch:()=>{if(id===mountId&&stats?.predictionMatch())renderWins()},onStatus:v=>{if(id===mountId)status.textContent=String(v??'')},onBotMove:move=>animateMove(move,id)});if(id!==mountId){mounted?.destroy?.();return}handle=mounted||{};get('bg-reset').disabled=false;if(status.textContent===L[12])status.textContent='';scheduleMirror()}catch(e){if(id===mountId){get('bg-reset').disabled=false;status.textContent=L[13]}}}
I.codes.forEach((code,i)=>{const o=d.createElement('option');o.value=code;o.textContent=I.flags[i]+' '+I.names[i];p.append(o)});p.addEventListener('change',()=>{const l=I.normalize(p.value);if(l&&l!==state.lang){state.lang=l;void mount()}});d.querySelectorAll('[data-game]').forEach(e=>e.addEventListener('click',()=>{if(state.game!==e.dataset.game){state.game=e.dataset.game;void mount();w.scrollTo({top:0,left:0,behavior:'instant'})}}));d.querySelectorAll('[data-difficulty]').forEach(e=>e.addEventListener('click',()=>{if(!strongOnly.has(state.game)&&state.level!==e.dataset.difficulty){state.level=e.dataset.difficulty;void mount()}}));get('bg-reset').addEventListener('click',()=>{if(typeof handle?.reset==='function'){clearMotion();handle.reset();scheduleMirror()}else void mount()});w.addEventListener('storage',e=>{if(e.key===null||e.key?.startsWith('sl-hall-wins:v1:'))renderWins()});d.addEventListener('visibilitychange',()=>{if(document.hidden){clearMotion();mirrorRender()}else scheduleMirror()});w.addEventListener('pagehide',()=>{mountId++;dispose()});w.addEventListener('pageshow',e=>{if(e.persisted)void mount()});void mount();})(window,document);
