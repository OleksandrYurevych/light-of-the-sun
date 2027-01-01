/* Two-player throw-in Durak. Offline, no stakes. Cards 0..35, ranks 6..A. */
(function(w){'use strict';
const R=c=>c%9,S=c=>Math.floor(c/9),ALL=Array.from({length:36},(_,i)=>i),copy=x=>JSON.parse(JSON.stringify(x));
const beats=(a,b,t)=>S(a)===S(b)?R(b)>R(a):S(b)===t&&S(a)!==t;
function random(n){if(w.crypto?.getRandomValues){const a=new Uint32Array(1),limit=Math.floor(4294967296/n)*n;do{w.crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n}return Math.floor(Math.random()*n)}
function start(){let deck=ALL.slice();for(let i=35;i>0;i--){const j=random(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}let h=[[],[]];for(let i=0;i<6;i++){h[0].push(deck.pop());h[1].push(deck.pop())}const trump=deck[0],t=S(trump),low=h.map(a=>Math.min(99,...a.filter(c=>S(c)===t).map(R))),att=low[0]===low[1]?random(2):+(low[1]<low[0]);return {v:1,h,deck,trump,t,att,cap:6,table:[],discard:[],known:[[],[]],phase:'attack',result:null,bouts:0}}
const actor=g=>g.phase==='defend'?1-g.att:g.att;
const ranks=g=>new Set(g.table.flatMap(p=>p.filter(c=>c!==null)).map(R));
function actions(g){if(g.result!==null)return [];const h=g.h[actor(g)],p=g.table[g.table.length-1],rs=ranks(g);if(g.phase==='defend')return h.filter(c=>beats(p[0],c,g.t)).map(c=>({type:'card',c})).concat({type:'take'});const a=g.table.length<g.cap?h.filter(c=>!g.table.length||rs.has(R(c))).map(c=>({type:'card',c})):[];if(g.table.length)a.push({type:'pass'});return a}
function remove(g,i,c){g.h[i].splice(g.h[i].indexOf(c),1);g.known[i]=g.known[i].filter(x=>x!==c)}
function finish(g,take){const a=g.att,d=1-a,cards=g.table.flatMap(p=>p.filter(c=>c!==null));if(take){g.h[d].push(...cards);g.known[d].push(...cards)}else g.discard.push(...cards);g.table=[];for(const i of [a,d])while(g.h[i].length<6&&g.deck.length){const c=g.deck.pop();g.h[i].push(c);if(c===g.trump)g.known[i].push(c)}g.bouts++;if(!g.deck.length&&(!g.h[0].length||!g.h[1].length)){g.result=!g.h[0].length&&!g.h[1].length?'draw':!g.h[0].length?'win':'loss';g.phase='done';g.cap=0;return}g.att=take?a:d;g.cap=Math.min(6,g.h[1-g.att].length);g.phase='attack'}
function step(g,a){if(!a||!actions(g).some(x=>x.type===a.type&&x.c===a.c))return null;g=copy(g);const i=actor(g);if(a.type==='take'){g.phase='take'}else if(a.type==='pass'){finish(g,g.phase==='take')}else{remove(g,i,a.c);if(g.phase==='defend'){g.table[g.table.length-1][1]=a.c;g.phase='attack'}else{g.table.push([a.c,null]);if(g.phase!=='take')g.phase='defend'}}return g}
function valid(g){try{if(!g||g.v!==1||!Array.isArray(g.h)||g.h.length!==2||!Array.isArray(g.deck)||!Array.isArray(g.table)||!Array.isArray(g.discard)||!Array.isArray(g.known)||g.known.length!==2||![0,1].includes(g.att)||!ALL.includes(g.trump)||g.t!==S(g.trump)||!Number.isSafeInteger(g.bouts)||g.bouts<0||g.bouts>100000||!['attack','defend','take','done'].includes(g.phase)||![null,'win','loss','draw'].includes(g.result))return false;
if(!g.h.every(Array.isArray)||!g.known.every(Array.isArray)||g.known.some((h,i)=>new Set(h).size!==h.length||h.some(c=>!g.h[i].includes(c))))return false;
if(g.deck.length&&g.deck[0]!==g.trump)return false;
if(g.table.some(p=>!Array.isArray(p)||p.length!==2||!ALL.includes(p[0])||(p[1]!==null&&(!ALL.includes(p[1])||!beats(p[0],p[1],g.t)))))return false;
const cards=[...g.h[0],...g.h[1],...g.deck,...g.discard,...g.table.flatMap(p=>p.filter(c=>c!==null))];if(cards.length!==36||new Set(cards).size!==36||cards.some(c=>!ALL.includes(c)))return false;
const rs=new Set();for(let j=0;j<g.table.length;j++){const [a,b]=g.table[j];if(j&&!rs.has(R(a)))return false;rs.add(R(a));if(b!==null)rs.add(R(b))}
const un=g.table.filter(p=>p[1]===null).length;if(g.phase==='done')return !g.deck.length&&!g.table.length&&g.cap===0&&g.result===(!g.h[0].length&&!g.h[1].length?'draw':!g.h[0].length?'win':!g.h[1].length?'loss':null)&&g.result!==null;
if(g.result!==null||!Number.isInteger(g.cap)||g.cap<1||g.cap>6||g.table.length>g.cap||g.cap!==Math.min(6,g.h[1-g.att].length+g.table.length-un))return false;
if(g.phase==='attack'&&un!==0||g.phase==='defend'&&(un!==1||g.table.at(-1)[1]!==null)||g.phase==='take'&&un<1)return false;
return actions(g).length>0}catch(_){return false}}
/* Only public view, own hand, publicly picked-up cards. No concealed opponent or deck contents. */
function view(g,i){return {own:g.h[i].slice(),otherCount:g.h[1-i].length,known:g.known[1-i].slice(),deckCount:g.deck.length,faceTrump:g.deck.length?g.trump:null,t:g.t,table:copy(g.table),discard:g.discard.slice(),phase:g.phase,cap:g.cap}}
function heuristic(v,legal){const cards=legal.filter(a=>a.type==='card'),pass=legal.find(a=>a.type==='pass'),take=legal.find(a=>a.type==='take');if(!cards.length)return pass||take;
const shown=new Set([...v.own,...v.known,...v.discard,...v.table.flatMap(p=>p.filter(c=>c!==null)),...(v.faceTrump===null?[]:[v.faceTrump])]),unknown=ALL.filter(c=>!shown.has(c)),cost=c=>R(c)+1+(S(c)===v.t?12:0);
function risk(c){let possible=unknown.filter(x=>beats(c,x,v.t)).length,known=v.known.some(x=>beats(c,x,v.t));if(known)return 1;let n=Math.min(unknown.length,Math.max(0,v.otherCount-v.known.length)),p=1;for(let j=0;j<n;j++){p*=Math.max(0,unknown.length-possible-j)/(unknown.length-j)}return 1-p}
if(v.phase==='defend'){cards.sort((a,b)=>cost(a.c)-cost(b.c)||v.own.filter(c=>R(c)===R(b.c)).length-v.own.filter(c=>R(c)===R(a.c)).length);let best=cards[0];const remaining=v.own.length,attackCount=v.table.length;if(v.deckCount>8&&S(best.c)===v.t&&R(best.c)>=6&&attackCount===1&&remaining>=4&&v.otherCount>=4&&!v.table.some(p=>S(p[0])===v.t))return take;return best}
if(v.phase==='take'){cards.sort((a,b)=>cost(a.c)-cost(b.c));return cards[0]}
const opening=!v.table.length;const score=c=>{let pair=v.own.filter(x=>R(x)===R(c)).length-1;let r=risk(c);return -cost(c)*.57+(1-r)*(v.deckCount?7:18)+pair*2.8+(v.own.length===1?20:0)+(v.otherCount===1?(1-r)*8:0)};
cards.sort((a,b)=>score(b.c)-score(a.c));const best=cards[0];if(!opening&&pass&&v.deckCount>0&&cost(best.c)>=12&&risk(best.c)>.65&&v.own.length>2)return pass;return best}
/* Once the draw pile is empty, all remaining cards can be deduced from
   the public discard/table and one's own cards. Bounded minimax searches
   that inferred endgame, not the concealed hand. Earlier play uses risk. */
function choose(v,legal){
 const base=heuristic(v,legal);if(v.deckCount||!base||legal.length<2)return base;
 const occupied=new Set([...v.own,...v.discard,...v.table.flatMap(p=>p.filter(c=>c!==null))]),opp=ALL.filter(c=>!occupied.has(c));
 if(opp.length!==v.otherCount)return base;
 const g={v:1,h:[v.own.slice(),opp],deck:[],trump:v.t*9,t:v.t,att:v.phase==='defend'?1:0,cap:v.cap,table:copy(v.table),discard:v.discard.slice(),known:[[],[]],phase:v.phase,result:null,bouts:0};
 const value=s=>s.result==='win'?1000:s.result==='loss'?-1000:s.result==='draw'?0:(s.h[1].length-s.h[0].length)*6+(s.h[0].filter(c=>S(c)===s.t).length-s.h[1].filter(c=>S(c)===s.t).length)*2+(actor(s)===0?1:-1);
 let nodes=0,limit=3500;
 function search(s,depth,alpha,beta){nodes++;if(s.result||!depth||nodes>=limit)return value(s);const maxi=actor(s)===0,list=actions(s);if(!list.length)return value(s);let best=maxi?-Infinity:Infinity;const preferred=heuristic(view(s,actor(s)),list);list.sort((a,b)=>Number(b.type===preferred?.type&&b.c===preferred?.c)-Number(a.type===preferred?.type&&a.c===preferred?.c));for(const a of list){const n=step(s,a),q=search(n,depth-1,alpha,beta);best=maxi?Math.max(best,q):Math.min(best,q);if(maxi)alpha=Math.max(alpha,best);else beta=Math.min(beta,best);if(beta<=alpha||nodes>=limit)break}return best}
 let best=base;for(let depth=2;depth<=9;depth++){let iteration=best,bestValue=-Infinity;const order=legal.slice().sort((a,b)=>Number(b.type===best.type&&b.c===best.c)-Number(a.type===best.type&&a.c===best.c));for(const a of order){let q=search(step(g,a),depth-1,bestValue,Infinity);if(q>bestValue){bestValue=q;iteration=a}if(nodes>=limit)break}if(nodes>=limit)break;best=iteration;if(bestValue>=1000)break}return best
}
const bot=g=>choose(view(g,1),actions(g));
const E={start,actions,step,valid,actor,beats,view,choose,bot};w.SLDurakEngine=E;
const SU=['♠','♥','♦','♣'],RA=['6','7','8','9','10','J','Q','K','A'];
function mount(container,options={}){const L=w.SLDurakLabels?.[options.language]||w.SLDurakLabels.en,level='strong',key='sl-board-durak-v1-'+level;let g=null,timer=0,closed=false;try{const old=JSON.parse(w.localStorage.getItem(key)||'null');if(valid(old))g=old}catch(_){}if(!g)g=start();
const d=container.ownerDocument,el=(tag,cl,txt)=>{const e=d.createElement(tag);if(cl)e.className=cl;if(txt!==undefined)e.textContent=txt;return e},root=el('section','sl-durak');root.setAttribute('aria-label',L[0]);container.append(root);
const save=()=>{try{w.localStorage.setItem(key,JSON.stringify(g))}catch(_){}},apply=a=>{const n=step(g,a);if(!n)return;const won=g.result===null&&n.result==='win';g=n;save();if(won){try{options.onResult?.({winner:'human'})}catch(_){}}render();schedule()};
function card(c,click,back=false){const e=el(click?'button':'div','du-card'+(back?' du-back':S(c)===1||S(c)===2?' du-red':''));if(click){e.type='button';e.addEventListener('click',click)}if(back){e.setAttribute('aria-label',L[2]);e.textContent='☀';return e}const rank=RA[R(c)],suit=SU[S(c)];e.setAttribute('aria-label',rank+' '+L[17+S(c)]);e.append(el('span','du-corner',rank+suit),el('span','du-suit',suit),el('span','du-corner du-bottom',rank+suit));return e}
function row(title,count){const x=el('div','du-row'),head=el('div','du-row-head');head.append(el('strong','',title),el('span','du-count',String(count)));x.append(head);return x}
function render(){root.replaceChildren();let opponent=row(L[2],g.h[1].length),backs=el('div','du-backs');for(let i=0;i<Math.min(12,g.h[1].length);i++)backs.append(card(0,null,true));if(g.h[1].length>12)backs.append(el('span','du-count','+'+(g.h[1].length-12)));opponent.append(backs);
const center=el('div','du-center'),stock=el('div','du-stock');stock.append(el('strong','',L[3]+' · '+g.deck.length),el('span','du-trump',L[4]+' '+SU[g.t]));if(g.deck.length)stock.append(card(g.trump));center.append(stock);
const table=el('div','du-table');table.setAttribute('aria-label',L[5]);for(const [a,b] of g.table){const p=el('div','du-pair');p.append(card(a));if(b!==null)p.append(card(b));table.append(p)}center.append(table);
const human=row(L[1],g.h[0].length),cards=el('div','du-hand');const mine=!g.result&&actor(g)===0,legal=mine?actions(g):[];for(const c of g.h[0].slice().sort((a,b)=>(S(a)===g.t)-(S(b)===g.t)||a-b)){let e=card(c,()=>{if(!mine)return;if(legal.some(a=>a.type==='card'&&a.c===c))apply({type:'card',c});else note.textContent=L[12]});e.disabled=!mine;cards.append(e)}human.append(cards);
const controls=el('div','du-controls'),note=el('p','du-note');note.setAttribute('aria-live','polite');let message=g.result?L[{win:13,loss:14,draw:15}[g.result]]:!mine?L[11]:g.phase==='defend'?L[7]:g.phase==='take'?L[10]:L[6];note.textContent=message;options.onStatus?.(message);for(const [type,index] of [['take',8],['pass',9]]){const a=legal.find(x=>x.type===type);if(a){const b=el('button','du-action',L[index]);b.type='button';b.addEventListener('click',()=>apply(a));controls.append(b)}}const info=el('details','du-rules'),summary=el('summary','',L[16]);info.append(summary,el('p','',L[21]),el('p','',L[22]),el('p','',L[23]),el('p','',L[24]));root.append(opponent,center,human,controls,note,info)}
function schedule(){clearTimeout(timer);if(closed||g.result||actor(g)!==1)return;timer=setTimeout(()=>{if(closed||g.result||actor(g)!==1)return;const a=bot(g);if(a)apply(a)},650)}
function reset(){clearTimeout(timer);g=start();save();try{options.onNewRound?.()}catch(_){}render();schedule()}save();render();schedule();return {reset,destroy(){closed=true;clearTimeout(timer);save();root.remove()}}}
w.SLBoardGames=w.SLBoardGames||{};w.SLBoardGames.durak={mount};
})(window);
