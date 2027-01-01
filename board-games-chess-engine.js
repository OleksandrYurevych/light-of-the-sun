import { Chess, DEFAULT_POSITION } from './board-games/vendor/chess-1.4.0.mjs';
const WORKER_URL=new URL('./board-games/vendor/stockfish-10.0.2.asm.js',import.meta.url);
const FALLBACK_URL=new URL('./board-games-chess-fallback.mjs',import.meta.url);
const UCI=/^([a-h][1-8])([a-h][1-8])([qrbn])?$/;
function uci(m){return m.from+m.to+(m.promotion||'')}
function status(c){const turn=c.turn();if(c.isCheckmate())return {over:true,kind:'checkmate',turn,winner:turn==='w'?'b':'w',check:true};if(c.isStalemate())return {over:true,kind:'stalemate',turn,winner:null,check:false};if(c.isInsufficientMaterial())return {over:true,kind:'insufficient',turn,winner:null,check:c.isCheck()};if(c.isThreefoldRepetition())return {over:true,kind:'repetition',turn,winner:null,check:c.isCheck()};if(c.isDrawByFiftyMoves())return {over:true,kind:'fifty',turn,winner:null,check:c.isCheck()};return {over:false,kind:c.isCheck()?'check':'playing',turn,winner:null,check:c.isCheck()}}
function workerSearch(url,position,fen,level,{fallback=false,timeout=6500}={}){
 let worker,settled=false,timer;
 let rejectPromise;
 const finish=(fn,v)=>{if(settled)return;settled=true;clearTimeout(timer);worker?.terminate();fn(v)};
 const promise=new Promise((resolve,reject)=>{rejectPromise=reject;
 try{worker=new Worker(url,fallback?{type:'module'}:undefined)}catch(e){finish(reject,e);return;}
 timer=setTimeout(()=>finish(reject,new Error('engine timeout')),timeout);
 worker.onerror=()=>finish(reject,new Error('engine unavailable'));
 worker.onmessage=e=>{if(fallback){if(e.data?.move)finish(resolve,{move:e.data.move,engine:'local fallback'});else finish(reject,new Error('no fallback move'));return}
 const lines=String(e.data).split(/\r?\n/);
 for(const line of lines){
  if(line==='uciok'){worker.postMessage('setoption name Hash value 16');worker.postMessage('setoption name Skill Level value '+(level==='easy'?3:level==='medium'?10:20));worker.postMessage('isready')}
  else if(line==='readyok'){worker.postMessage(position);worker.postMessage('go movetime '+(level==='easy'?250:level==='medium'?650:1300))}
  else if(line.startsWith('bestmove ')){const m=line.split(/\s+/)[1];finish(resolve,{move:m,engine:'Stockfish 10'})}
 }
 };
 if(fallback)worker.postMessage({fen,level});else worker.postMessage('uci');
 });
 return {promise,cancel:()=>finish(rejectPromise,new Error('cancelled'))};
}
export function createChessGame(fen=DEFAULT_POSITION){
 const c=new Chess(fen);let initial=c.fen(),revision=0,active=null;
 function cancel(){revision++;active?.cancel();active=null}
 return {
  board:()=>c.board(),
  moves:square=>status(c).over?[]:c.moves({verbose:true,...(square?{square}:{})}).map(m=>({...m})),
  move(m){if(status(c).over)return null;try{const x=c.move(m);cancel();return x}catch{return null}},
  status:()=>status(c),
  history:()=>c.history({verbose:true}),
  fen:()=>c.fen(),
  reset(next=DEFAULT_POSITION){cancel();c.load(next);initial=c.fen();return true},
  destroy(){cancel()},
  async botMove({level='strong'}={}){
   if(status(c).over||active)return null;
   const rev=revision,fen=c.fen();const history=c.history({verbose:true}).map(uci);const position='position fen '+initial+(history.length?' moves '+history.join(' '):'');let response=null;
   try{active=workerSearch(WORKER_URL,position,fen,level);response=await active.promise}catch{if(rev!==revision)return null;try{active=workerSearch(FALLBACK_URL,position,fen,level,{fallback:true,timeout:3000});response=await active.promise}catch{}}
   if(rev!==revision)return null;active=null;if(!response)return {error:'engine_unavailable'};const m=UCI.exec(response.move||'');
   if(!m)return {error:'engine_unavailable'};
   const legal=c.moves({verbose:true}).find(x=>x.from===m[1]&&x.to===m[2]&&(x.promotion||'')===(m[3]||''));
   return legal?{from:legal.from,to:legal.to,promotion:legal.promotion,engine:response.engine}:{error:'engine_unavailable'};
  }
 };
}
