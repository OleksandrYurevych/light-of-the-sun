/* Local match results, no account, network, game rewards, stakes or monetary value. */
(function(w){'use strict';
const ids=Object.freeze(['chess','checkers','backgammon','longBackgammon','diceThousand','poker','blackjack','roulette','durak','battleship']);
const memory=new Map();let storageOK=true,serial=0;
const key=(game,level)=>'sl-hall-wins:v1:'+game+':'+(level==='easy'?'easy':'strong');
const empty=()=>({version:1,id:null,counted:false,count:0});
function valid(v){return !!v&&v.version===1&&(v.id===null||typeof v.id==='string'&&/^[a-zA-Z0-9-]{1,120}$/.test(v.id))&&typeof v.counted==='boolean'&&Number.isSafeInteger(v.count)&&v.count>=0&&v.count<=1000000000;}
function read(k){if(storageOK){try{if(!w.localStorage)throw Error('storage unavailable');const raw=w.localStorage.getItem(k);let v;try{v=raw?JSON.parse(raw):empty()}catch(_){v=empty()}if(valid(v)){memory.set(k,v);return v}return empty()}catch(_){storageOK=false}}return memory.get(k)||empty()}
function write(k,v){memory.set(k,v);if(storageOK){try{w.localStorage.setItem(k,JSON.stringify(v))}catch(_){storageOK=false}}}
function id(){try{if(w.crypto?.randomUUID)return w.crypto.randomUUID()}catch(_){}return Date.now().toString(36)+'-'+(++serial).toString(36)+'-'+Math.random().toString(36).slice(2)}
function open(game,level){if(!ids.includes(game))return null;const k=key(game,level);let current=read(k);if(!current.id){current={...current,id:id(),counted:false};write(k,current)}let active=current.id;
 function newRound(){const v=read(k);active=id();write(k,{...v,id:active,counted:false});}
 function add(kind){if(kind==='prediction'?game!=='roulette':game==='roulette')return false;const v=read(k);if(v.id!==active||v.counted||v.count>=1000000000)return false;write(k,{...v,counted:true,count:v.count+1});return true;}
 return Object.freeze({newRound,humanWin:()=>add('win'),predictionMatch:()=>add('prediction')});}
function counts(){const byGame={};let total=0;for(const g of ids){const count=read(key(g,'strong')).count+read(key(g,'easy')).count;byGame[g]=count;if(g!=='roulette')total+=count}return {byGame,total,predictions:byGame.roulette,stored:storageOK};}
w.SLHallWins=Object.freeze({open,counts});
})(window);
