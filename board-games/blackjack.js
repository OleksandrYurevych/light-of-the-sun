/* Blackjack training, single fair deck, no wager, split, double, insurance or payouts. */
(function(w){'use strict';const C=w.SLCardPractice;if(!C)return;
function total(hand){let sum=0,aces=0;for(const c of hand){let r=C.rank(c);if(r===14){sum+=1;aces++}else sum+=Math.min(r,10)}const soft=aces>0&&sum+10<=21;if(soft)sum+=10;return{sum,soft,natural:hand.length===2&&sum===21}}
function outcome(s){const p=total(s.player),b=total(s.opponent);if(p.sum>21)return'lose';if(p.natural||b.natural)return p.natural===b.natural?'tie':p.natural?'win':'lose';if(b.sum>21)return'win';return p.sum>b.sum?'win':p.sum<b.sum?'lose':'tie'}
function create(deck=C.shuffled()){deck=deck.slice();const player=[deck.pop()],opponent=[deck.pop()];player.push(deck.pop());opponent.push(deck.pop());const s={v:1,player,opponent,deck,phase:'play',result:null};if(total(player).natural||total(opponent).natural){s.phase='result';s.result=outcome(s)}return s}
function validate(s){if(!s||s.v!==1||!['play','result'].includes(s.phase)||!C.unique52([s.player,s.opponent,s.deck])||s.player.length<2||s.opponent.length<2)return false;const p=total(s.player),b=total(s.opponent);
return s.phase==='play'?s.result===null&&p.sum<21&&!p.natural&&!b.natural&&s.opponent.length===2:s.result===outcome(s)&&(p.sum>21||p.natural||b.natural||b.sum>=17)}
function dealer(s){if(total(s.player).sum<=21&&!total(s.player).natural&&!total(s.opponent).natural){while(total(s.opponent).sum<17&&s.deck.length)s.opponent.push(s.deck.pop())}s.phase='result';s.result=outcome(s);return s}
function act(state,action){if(!validate(state)||state.phase!=='play'||!['hit','stand'].includes(action))return state;const s={...state,player:state.player.slice(),opponent:state.opponent.slice(),deck:state.deck.slice()};
if(action==='stand')return dealer(s);if(!s.deck.length)return dealer(s);s.player.push(s.deck.pop());if(total(s.player).sum>=21)return dealer(s);return s}
function mount(container,opts={}){const t=C.text(opts.language),game='blackjack';let state=C.load(game,validate)||create(),dead=false,root;const persist=()=>C.save(game,state);
function render(){if(dead)return;root=C.root(container,t[1]);const result=state.phase==='result',player=total(state.player),opponent=total(result?state.opponent:state.opponent.slice(0,1));
root.append(C.row(t[3]+' · '+opponent.sum+(result?'':' + ?'),state.opponent,i=>!result&&i!==0),C.row(t[2]+' · '+player.sum,state.player,()=>false));
const status=C.e('p','sl-cg-status',result?t[{win:10,lose:11,tie:12}[state.result]]:t[8]+' / '+t[7]);status.setAttribute('role','status');root.append(status);
const a=C.e('div','sl-cg-actions');if(!result)for(const [op,k] of [['hit',7],['stand',8]])a.append(C.btn(t[k],()=>{if(dead||state.phase!=='play')return;state=act(state,op);persist();if(state.phase==='result'&&state.result==='win')try{opts.onResult?.({winner:'human'})}catch(_){}render()}));a.append(C.btn(t[9],reset));root.append(a,C.rules(t,game));opts.onStatus?.(status.textContent)}
function reset(){if(dead)return;try{opts.onNewRound?.()}catch(_){}state=create();persist();if(state.phase==='result'&&state.result==='win')try{opts.onResult?.({winner:'human'})}catch(_){}render()}persist();render();return{reset,destroy(){dead=true;root?.remove()}}}
w.SLBlackjackPractice={total,outcome,create,validate,act};(w.SLBoardGames=w.SLBoardGames||{}).blackjack={mount};
})(window);