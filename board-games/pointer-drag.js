/* Shared pointer drag: legal engines retain all move validation. */
(function(w){'use strict';
w.SLBoardDrag=function(board,{source,piece,select,drop,cancel}){
 let active=null,suppressUntil=0;
 function clear(keepGhost=false){if(!active)return;const a=active;active=null;a.from.classList.remove('bg-drag-source');if(!keepGhost)a.ghost?.remove();try{a.from.releasePointerCapture(a.id)}catch{}}
 function stop(){if(active){clear();cancel?.()}}
 function down(e){if(active||!e.isPrimary||e.button!==0)return;const from=source(e.target);if(!from)return;const p=piece(from,e.target);if(!p)return;const r=p.getBoundingClientRect();if(!r.width||!r.height)return;active={id:e.pointerId,x:e.clientX,y:e.clientY,from,p,r,ghost:null};try{from.setPointerCapture(e.pointerId)}catch{}}
 function move(e){const a=active;if(!a||a.id!==e.pointerId)return;if(!a.ghost&&Math.hypot(e.clientX-a.x,e.clientY-a.y)<5)return;
 if(!a.ghost){const g=a.p.cloneNode(true);const cs=getComputedStyle(a.p);for(const k of ['background','border','borderRadius','boxShadow','color','font','textShadow','webkitTextStroke','display','placeItems','lineHeight'])g.style[k]=cs[k];g.classList.add('bg-drag-ghost');if(g.classList.contains('bg-checker'))g.replaceChildren();Object.assign(g.style,{position:'fixed',inset:'auto',margin:'0',left:'0',top:'0',width:a.r.width+'px',height:a.r.height+'px',maxWidth:'none',pointerEvents:'none',zIndex:'10001',transform:'none'});g.setAttribute('aria-hidden','true');document.body.append(g);a.ghost=g;select(a.from);a.from.classList.add('bg-drag-source')}
 e.preventDefault();a.ghost.style.transform='translate('+(e.clientX-a.r.width/2)+'px,'+(e.clientY-a.r.height/2)+'px)';
 }
 function up(e){const a=active;if(!a||a.id!==e.pointerId)return;const moved=!!a.ghost,hit=moved?document.elementFromPoint(e.clientX,e.clientY):null;clear(moved);if(moved){suppressUntil=Date.now()+500;e.preventDefault();let ok=false;try{ok=drop(hit,a.from)}catch(e){cancel?.()}if(ok===false&&a.ghost.animate&&!w.matchMedia('(prefers-reduced-motion: reduce)').matches){const g=a.ghost,anim=g.animate([{transform:g.style.transform,opacity:1},{transform:'translate('+a.r.left+'px,'+a.r.top+'px)',opacity:.2}],{duration:180,easing:'ease-out'});anim.finished.catch(()=>{}).finally(()=>g.remove())}else a.ghost.remove()}}
 function cancelled(e){if(active&&active.id===e.pointerId){if(active.ghost)suppressUntil=Date.now()+500;stop()}}
 function click(e){if(Date.now()<suppressUntil&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();suppressUntil=0}}
 board.addEventListener('pointerdown',down);board.addEventListener('pointermove',move,{passive:false});board.addEventListener('pointerup',up);board.addEventListener('pointercancel',cancelled);board.addEventListener('lostpointercapture',cancelled);board.addEventListener('click',click,true);
 return {cancel:stop,destroy(){stop();board.removeEventListener('pointerdown',down);board.removeEventListener('pointermove',move);board.removeEventListener('pointerup',up);board.removeEventListener('pointercancel',cancelled);board.removeEventListener('lostpointercapture',cancelled);board.removeEventListener('click',click,true)}};
};
})(window);
