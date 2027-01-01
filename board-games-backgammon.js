/* Light of the Sun: free single-game short backgammon / long narde.
 * Short: USBGF https://usbgf.org/backgammon-basics-how-to-play/
 * Long: federation rules art.20, https://sportnardy.ru/images/NARDI/Pravila_Nardy_30.04.2025.pdf
 * Long: same direction, alternate heads, no hits, head limit, no six-point prison;
 * second player's first roll 33/44/66 permits two off head. No cube/match scoring.
 * Index 0..23=physical points 1..24; bar=-1; off=24. All API transformations immutable.
 */
(function(root){
'use strict';
const BAR=-1,OFF=24,sign=p=>p===0?1:-1,head=p=>p===0?23:11,mod=x=>(x+24)%24;
const copy=s=>({...s,points:s.points.slice(),bar:s.bar.slice(),off:s.off.slice(),dice:s.dice.slice(),remaining:s.remaining.slice(),turns:s.turns.slice(),openingDice:s.openingDice.slice()});
const distance=(s,p,i)=>s.variant==='long'?24-mod(head(p)-i):p===0?i+1:24-i;
const index=(s,p,d)=>s.variant==='long'?mod(head(p)-(24-d)):p===0?d-1:24-d;
const die=()=>1+Math.floor(Math.random()*6);
function create(variant='short',first=null){
 const v=variant==='long'?'long':'short',points=Array(24).fill(0);
 if(v==='long'){points[23]=15;points[11]=-15;}
 else{points[23]=2;points[12]=5;points[7]=3;points[5]=5;points[0]=-2;points[11]=-5;points[16]=-3;points[18]=-5;}
 return {variant:v,points,bar:[0,0],off:[0,0],turn:first===1?1:0,first:first===null?null:first===1?1:0,turns:[0,0],dice:[],remaining:[],openingDice:[],phase:first===null?'opening':'roll',winner:null,turnMoved:0,headMoves:0,passed:null,lastMove:null};
}
function allHome(s,p){return !s.bar[p]&&s.points.every((n,i)=>n*sign(p)<=0||distance(s,p,i)<=6);}
function primeLegal(s,p){
 const q=1-p;if(s.off[q])return true;
 let advanced=25;for(let i=0;i<24;i++)if(s.points[i]*sign(q)>0)advanced=Math.min(advanced,distance(s,q,i));
 // Each block is measured along the opponent's linear 24-to-1 route, never across their end.
 // A block's exit needs an opponent ahead of it, or it would imprison all remaining checkers.
 let run=0;for(let d=24;d>=1;d--){run=s.points[index(s,q,d)]*sign(p)>0?run+1:0;if(run>=6&&advanced>=d)return false;}
 return true;
}
function rawMoves(s,d){
 const p=s.turn,sg=sign(p),long=s.variant==='long',home=allHome(s,p),moves=[];
 function add(from,to){
  if(to!==OFF&&s.points[to]*sg<(long?0:-1))return;
  const m={from,to,die:d};
  if(long&&!primeLegal(apply(s,m),p))return;
  moves.push(m);
 }
 if(s.bar[p]){if(!long)add(BAR,index(s,p,25-d));return moves;}
 const cap=s.turns[p]===0&&p!==s.first&&s.dice[0]===s.dice[1]&&[3,4,6].includes(s.dice[0])?2:1;
 for(let i=0;i<24;i++){
  if(s.points[i]*sg<=0)continue;
  if(long&&i===head(p)&&s.headMoves>=cap)continue;
  const dist=distance(s,p,i),next=dist-d;
  if(next>0)add(i,index(s,p,next));
  else if(home&&(next===0||!s.points.some((n,j)=>n*sg>0&&distance(s,p,j)>dist)))add(i,OFF);
 }
 return moves;
}
function apply(s,m){
 const t=copy(s),p=t.turn,sg=sign(p);
 if(m.from===BAR)t.bar[p]--;else t.points[m.from]-=sg;
 if(m.to===OFF)t.off[p]++;
 else{
  if(t.variant==='short'&&t.points[m.to]===-sg){t.points[m.to]=0;t.bar[1-p]++;}
  t.points[m.to]+=sg;
 }
 if(t.variant==='long'&&m.from===head(p))t.headMoves++;
 t.remaining.splice(t.remaining.indexOf(m.die),1);t.turnMoved++;t.lastMove={...m};
 if(t.off[p]===15){t.phase='won';t.winner=p;}
 return t;
}
const key=s=>s.points.join(',')+'|'+s.bar.join(',')+'|'+s.off.join(',')+'|'+s.remaining.slice().sort().join('')+'|'+s.headMoves;
function maxUse(s,memo){
 if(!s.remaining.length||s.winner!==null)return 0;
 const k=key(s);if(memo.has(k))return memo.get(k);
 let best=0;
 for(const d of new Set(s.remaining))for(const m of rawMoves(s,d)){
  best=Math.max(best,1+maxUse(apply(s,m),memo));if(best===s.remaining.length){memo.set(k,best);return best;}
 }
 memo.set(k,best);return best;
}
function legal(s){
 if(s.phase!=='move'||s.winner!==null||!s.remaining.length)return [];
 const memo=new Map();let best=0,out=[];
 for(const d of new Set(s.remaining))for(const m of rawMoves(s,d)){
  const use=1+maxUse(apply(s,m),memo);
  if(use>best){best=use;out=[];}
  if(use===best)out.push(m);
 }
 // If only one die is usable, the larger must be used if legal.
 if(best===1&&s.remaining.length===2&&s.remaining[0]!==s.remaining[1]){
  const high=Math.max(...out.map(m=>m.die));out=out.filter(m=>m.die===high);
 }
 return out;
}
function finish(s,pass=false){
 const t=copy(s);t.passed=pass?t.turn:null;t.turns[t.turn]++;t.turn=1-t.turn;t.phase='roll';t.remaining=[];t.turnMoved=0;t.headMoves=0;return t;
}
function roll(s,dice){
 if(!['roll','opening'].includes(s.phase))return s;
 let ds=dice||[die(),die()];if(!Array.isArray(ds)||ds.length!==2||ds.some(d=>!Number.isInteger(d)||d<1||d>6))return s;
 const t=copy(s);
 if(s.phase==='opening'){
  // One die per player; ties repeat. The successful pair supplies the opening turn.
  if(dice&&ds[0]===ds[1]){t.openingDice=ds.slice();return t;}
  while(ds[0]===ds[1])ds=[die(),die()];
  t.first=t.turn=ds[0]>ds[1]?0:1;t.openingDice=ds.slice();
 }
 t.dice=ds.slice();t.remaining=ds[0]===ds[1]?Array(4).fill(ds[0]):ds.slice();t.phase='move';t.headMoves=0;t.turnMoved=0;t.passed=null;t.lastMove=null;
 return legal(t).length?t:finish(t,true);
}
function move(s,from,to,d){
 const m=legal(s).find(x=>x.from===from&&x.to===to&&(d==null||x.die===d));if(!m)return s;
 const t=apply(s,m);if(t.winner!==null)return t;
 return legal(t).length?t:finish(t);
}
function evaluate(s,p){
 if(s.winner!==null)return s.winner===p?1e6:-1e6;
 const long=s.variant==='long';
 function score(q){
  let pip=25*s.bar[q],made=0,blots=0,home=0,longest=0,run=0,spread=0,blocked=0,stack=0,far=0;
  for(let d=24;d>=1;d--){
   const i=index(s,q,d),n=s.points[i]*sign(q);
   if(n>0){pip+=d*n;far=Math.max(far,d);stack+=Math.max(0,n-(long?3:4));if(d<=6)home+=n;
    if(n>=(long?1:2)){made+=1+(d<=6?0.5:0);run++;longest=Math.max(longest,run);}else{run=0;blots++;}
    spread++;
   }else run=0;
   if(n>0&&d>1){for(let k=1;k<=6&&d-k>0;k++)if(s.points[index(s,q,d-k)]*sign(q)<(long?0:-1))blocked+=n*0.07;}
  }
  let exposure=0;
  if(!long){for(let d=1;d<=24;d++){const i=index(s,q,d);if(s.points[i]!==sign(q))continue;
    for(let k=1;k<=6;k++){const j=index(s,q,d-k);if(d-k>=1&&s.points[j]*sign(q)<0)exposure+=1;}
    if(d<=6&&s.bar[1-q])exposure+=2;
  }}
  return -pip*1.0+s.off[q]*8+home*0.25+made*(long?2.5:3.3)+longest*(long?2.4:2.7)+spread*(long?0.5:0.0)-blots*(long?0:1.2)-exposure*1.1-blocked-stack*0.5-far*0.35-s.bar[q]*5;
 }
 return score(p)-score(1-p);
}
function endpoints(s){
 const seen=new Set(),ends=new Map();
 function walk(t,path){
  const k=key(t);if(seen.has(k))return;seen.add(k);
  const lm=legal(t);
  if(!lm.length||t.winner!==null){
   const f=t.winner!==null?t:finish(t),ek=key(f);if(!ends.has(ek))ends.set(ek,{path,state:f});return;
  }
  for(const m of lm)walk(apply(t,m),path.concat(m));
 }
 walk(s,[]);return [...ends.values()];
}
const pause=()=>new Promise(r=>setTimeout(r,0));
async function bot(s,level='strong'){
 if(s.phase!=='move')return [];
 await pause();
 const p=s.turn,options=endpoints(s);if(!options.length)return [];
 options.forEach(x=>x.score=evaluate(x.state,p));options.sort((a,b)=>b.score-a.score);
 if(level==='easy')return options[Math.floor(Math.random()*Math.min(5,options.length))].path;
 if(options[0].state.winner===p)return options[0].path;
 // Complete legal turn enumeration; bounded two-ply chance search across all 21
 // unordered opponent rolls for shortlisted positions. Never sees future actual dice.
 const candidates=options.slice(0,Math.min(4,options.length));if(candidates.length===1)return candidates[0].path;
 const clock=()=>typeof performance!=='undefined'?performance.now():Date.now();
 const until=clock()+550;let complete=0;
 for(const c of candidates){c.sum=0;c.weight=0;}
 outer:for(let a=1;a<=6;a++)for(let b=a;b<=6;b++){
  let vals=[];
  for(const c of candidates){
   const t=roll(c.state,[a,b]),leaves=t.phase==='move'?endpoints(t):[{state:t}];
   let v=Infinity;for(const leaf of leaves)v=Math.min(v,evaluate(leaf.state,p));vals.push(v);
   if(clock()>until)break outer;
  }
  const w=a===b?1:2;for(let i=0;i<candidates.length;i++){candidates[i].sum+=vals[i]*w;candidates[i].weight+=w;}
  complete++;await pause();if(clock()>until)break outer;
 }
 if(complete)candidates.sort((a,b)=>(b.score*.35+b.sum/b.weight*.65)-(a.score*.35+a.sum/a.weight*.65));
 return candidates[0].path;
}
root.SLBackgammon=Object.freeze({create,roll,legal,move,bot,distance,BAR,OFF,evaluate});
})(typeof window!=='undefined'?window:globalThis);
