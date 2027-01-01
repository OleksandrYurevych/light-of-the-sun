/* International draughts (10×10), FMJD movement/capture and automatic draws.
 * https://www.fmjd.org/docs/Annex_1.pdf — local engine only, no external service.
 */
(function(root){
'use strict';
const dirs=[[-1,-1],[-1,1],[1,-1],[1,1]], N=10;
const dark=i=>((Math.floor(i/10)+i%10)&1)===1;
const side=p=>p ? (p.toLowerCase()==='w'?'white':'black') : null;
const king=p=>p==='W'||p==='B';
const other=s=>s==='white'?'black':'white';
const pos=(r,c)=>r>=0&&r<N&&c>=0&&c<N?r*N+c:-1;
const key=(b,t)=>b.map(p=>p||'.').join('')+t[0];
function setup(board,turn='white'){
 const b=board.slice(); const count=endgame(b);
 return {board:b,turn,ply:0,quiet:0,end16:count===16?0:null,end5:count===5?0:null,history:[key(b,turn)]};
}
function initial(){
 const b=Array(100).fill(null);
 for(let i=0;i<100;i++)if(dark(i)){const r=Math.floor(i/10);if(r<4)b[i]='b';else if(r>5)b[i]='w';}
 return setup(b);
}
function endgame(b){
 const x={white:[0,0],black:[0,0]};
 for(const p of b)if(p)x[side(p)][king(p)?1:0]++;
 for(const t of ['white','black']){
  const lone=x[other(t)],a=x[t],n=a[0]+a[1];
  if(lone[0]===0&&lone[1]===1&&a[1]>0){if(n===3)return 16;if(n===2||n===1)return 5;}
 }
 return 0;
}
function legalMoves(s){
 const board=s.board,turn=s.turn,moves=[],caps=[];let max=0;
 const promoted=(p,i)=>!king(p)&&(p==='w'?i<10:i>=90);
 for(let from=0;from<100;from++){
  const p=board[from]; if(!p||side(p)!==turn)continue;
  const b=board.slice();b[from]=null;
  const seen=new Set(), path=[from], taken=[];
  function walk(at){
   let found=false; const r=Math.floor(at/10),c=at%10;
   for(const [dr,dc] of dirs){
    let j=pos(r+dr,c+dc);if(j<0)continue;
    if(king(p)){
     let k=1;while(j>=0&&!b[j])j=pos(r+dr*++k,c+dc*k);
     if(j<0||side(b[j])===turn||seen.has(j))continue;
     const victim=j;
     while((j=pos(r+dr*++k,c+dc*k))>=0&&!b[j]){
      found=true;seen.add(victim);taken.push(victim);path.push(j);walk(j);path.pop();taken.pop();seen.delete(victim);
     }
    }else{
     if(!b[j]||side(b[j])===turn||seen.has(j))continue;
     const landing=pos(r+2*dr,c+2*dc);if(landing<0||b[landing])continue;
     found=true;seen.add(j);taken.push(j);path.push(landing);walk(landing);path.pop();taken.pop();seen.delete(j);
    }
   }
   if(!found&&taken.length){
    if(taken.length>max){max=taken.length;caps.length=0;}
    if(taken.length===max)caps.push({from,to:at,path:path.slice(),captures:taken.slice(),promotion:promoted(p,at)});
   }
  }
  walk(from);
  if(max)continue;
  const r=Math.floor(from/10), c=from%10;
  for(const [dr,dc] of dirs){
   if(!king(p)&&dr!==(p==='w'?-1:1))continue;
   for(let k=1;;k++){
    const to=pos(r+dr*k,c+dc*k);if(to<0||board[to])break;
    moves.push({from,to,path:[from,to],captures:[],promotion:promoted(p,to)});if(!king(p))break;
   }
  }
 }
 return max?caps:moves;
}
const samePath=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>x===b[i]);
function applyKnown(s,m){
 const b=s.board.slice(),p=b[m.from],t=other(s.turn);b[m.from]=null;
 for(const i of m.captures)b[i]=null;
 b[m.to]=m.promotion?p.toUpperCase():p;
 const end=endgame(b),reset=m.captures.length||!king(p),nk=key(b,t);
 return {board:b,turn:t,ply:(s.ply||0)+1,quiet:reset?0:(s.quiet||0)+1,
 end16:s.end16!=null?s.end16+1:end===16?0:null,
 end5:end===5?(s.end5!=null?s.end5+1:0):null,
 history:reset?[nk]:[...(s.history||[key(s.board,s.turn)]),nk]};
}
function status(s,moves){
 if(!(moves||legalMoves(s)).length)return {over:true,winner:other(s.turn),reason:'no-move'};
 const k=key(s.board,s.turn);
 if((s.history||[]).filter(h=>h===k).length>=3)return {over:true,winner:null,reason:'repetition'};
 if(s.quiet>=50)return {over:true,winner:null,reason:'25-moves'};
 if(s.end16>=32&&s.end16!==null)return {over:true,winner:null,reason:'16-moves'};
 if(s.end5>=10&&s.end5!==null)return {over:true,winner:null,reason:'5-moves'};
 return {over:false,winner:null,reason:''};
}
function apply(s,m){
 const moves=legalMoves(s);
 if(status(s,moves).over)throw new Error('Game is over');
 const match=moves.find(x=>x.from===m.from&&x.to===m.to&&samePath(x.path,m.path));
 if(!match)throw new Error('Illegal draughts move');
 return applyKnown(s,match);
}
function evaluate(s){
 let score=0;const b=s.board;
 for(let i=0;i<100;i++){
  const p=b[i];if(!p)continue;
  const own=side(p),sign=own===s.turn?1:-1,r=Math.floor(i/10),c=i%10;
  const center=9-Math.abs(r-4.5)-Math.abs(c-4.5);
  let val=king(p)?305+center*3:100+(own==='white'?9-r:r)*4+center*2;
  if(!king(p)){
   if((own==='white'&&r===9)||(own==='black'&&r===0))val+=7;
   for(const dc of [-1,1]){const j=pos(r+(own==='white'?1:-1),c+dc);if(j>=0&&side(b[j])===own)val+=4;}
  }
  score+=sign*val;
 }
 return score;
}
const configs={easy:[2,100],medium:[4,350],hard:[7,1250],expert:[12,3200]};
const clock=()=>Date.now();
function *search(s,depth,alpha,beta,ply,ctx,q=6){
 if(++ctx.nodes%128===0)yield;
 if(clock()>=ctx.deadline||ctx.cancelled())throw ctx.abort;
 const moves=legalMoves(s),st=status(s,moves);
 if(st.over)return st.winner?-100000+ply:0;
 if(depth<=0&&(!moves[0].captures.length||q<=0))return evaluate(s);
 moves.sort((a,b)=>Number(b.promotion)-Number(a.promotion));
 let best=-Infinity;
 for(const move of moves){
  const n=applyKnown(s,move),v=-(yield*search(n,depth-1,-beta,-alpha,ply+1,ctx,depth<=0?q-1:q));
  if(v>best)best=v;if(v>alpha)alpha=v;if(alpha>=beta)break;
 }
 return best;
}
function *iterative(s,options={}){
 const moves=legalMoves(s);if(status(s,moves).over)return null;
 if(moves.length===1)return moves[0];
 const [depth,time]=configs[options.difficulty]||configs.hard;
 const ctx={nodes:0,deadline:clock()+time,cancelled:options.cancelled||(()=>false),abort:{}};
 let best=moves[0],ranked=moves.slice();
 try{
  for(let d=1;d<=depth;d++){
   let champion=ranked[0],score=-Infinity,rank=[];
   for(const m of ranked){
    const v=-(yield*search(applyKnown(s,m),d-1,-Infinity,-score,1,ctx));
    rank.push([m,v]);if(v>score){score=v;champion=m;}
   }
   best=champion;rank.sort((a,b)=>b[1]-a[1]);ranked=rank.map(x=>x[0]);
   if(score>99000||clock()>=ctx.deadline)break;
   yield;
  }
 }catch(e){if(e!==ctx.abort)throw e;}
 return best;
}
const scriptURL=typeof document!=='undefined'&&document.currentScript?document.currentScript.src:'';
function cooperative(s,opts){
 return new Promise((resolve,reject)=>{
  const it=iterative(s,opts),tick=()=>{
   try{if(opts.signal&&opts.signal.aborted)return resolve(null);
    const start=clock();let r;
    do{r=it.next();if(r.done)return resolve(r.value);}while(clock()-start<9);
    setTimeout(tick,0);
   }catch(e){reject(e);}
  };setTimeout(tick,0);
 });
}
function chooseMove(s,options={}){
 if(options.signal&&options.signal.aborted)return Promise.resolve(null);
 if(typeof Worker==='undefined'||!scriptURL)return cooperative(s,options);
 return new Promise((resolve,reject)=>{
  let worker;
  try{worker=new Worker(scriptURL);}catch(e){cooperative(s,options).then(resolve,reject);return;}
  let done=false;
  const signal=options.signal, finish=(v)=>{if(done)return;done=true;worker.terminate();if(signal)signal.removeEventListener('abort',abort);resolve(v);};
  const abort=()=>finish(null);
  worker.onmessage=e=>finish(e.data.move||null);
  worker.onerror=()=>{if(done)return;done=true;worker.terminate();if(signal)signal.removeEventListener('abort',abort);cooperative(s,options).then(resolve,reject);};
  if(signal)signal.addEventListener('abort',abort,{once:true});
  worker.postMessage({state:s,difficulty:options.difficulty});
 });
}
const api={size:10,variant:'international-10x10',initial,setup,legalMoves,apply,status,chooseMove};
root.SunDraughts=api;
if(typeof WorkerGlobalScope!=='undefined'&&root instanceof WorkerGlobalScope){
 root.onmessage=e=>{const it=iterative(e.data.state,{difficulty:e.data.difficulty});let r;do{r=it.next();}while(!r.done);root.postMessage({move:r.value});};
}
})(typeof self!=='undefined'?self:globalThis);
