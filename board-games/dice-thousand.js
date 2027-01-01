/* Free local Thousand dice game. No account, stakes, payments, rewards or telemetry.
   Adapted scoring table from the author guide https://adslbarxatov.github.io/Thousand/
   This simplified variant has no casks, and wins when banking at least 1000. */
(function(w){'use strict';
const GOAL=1000,N=5;
function score(values){
 if(!Array.isArray(values)||!values.length||values.length>N||values.some(x=>!Number.isInteger(x)||x<1||x>6))return 0;
 const c=Array(7).fill(0);values.forEach(x=>c[x]++);
 if(values.length===5&&[1,2,3,4,5].every(x=>c[x]===1))return 150;
 if(values.length===5&&[2,3,4,5,6].every(x=>c[x]===1))return 250;
 let sum=0;for(let x=1;x<=6;x++){const n=c[x];if(!n)continue;
 if(n>=3)sum+=(x===1?100:x*10)*({3:1,4:2,5:10}[n]);
 else if(x===1||x===5)sum+=n*(x===1?10:5);else return 0;}
 return sum;
}
function choices(dice){const list=[];for(let mask=1;mask<(1<<dice.length);mask++){const indices=dice.map((_,i)=>i).filter(i=>mask&(1<<i)),points=score(indices.map(i=>dice[i]));if(points)list.push({indices,points});}return list.sort((a,b)=>b.points-a.points||b.indices.length-a.indices.length);}
function randomDie(crypto=w.crypto){if(!crypto||typeof crypto.getRandomValues!=='function')throw Error('Secure randomness unavailable');const a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=4294967292);return a[0]%6+1}
function initial(){return {totals:[0,0],player:0,turn:0,dice:[],locked:[],remaining:N,phase:'roll',winner:null};}
function roll(s,values){if(s.phase!=='roll'||values.length!==s.remaining||values.some(v=>!Number.isInteger(v)||v<1||v>6))return null;return {...s,dice:[...values],phase:choices(values).length?'select':'bust'};}
function take(s,indices){if(s.phase!=='select'||!indices.length||new Set(indices).size!==indices.length||indices.some(i=>!Number.isInteger(i)||i<0||i>=s.dice.length))return null;const points=score(indices.map(i=>s.dice[i]));if(!points)return null;const rem=s.remaining-indices.length;return {...s,turn:s.turn+points,dice:[],locked:rem?[...(s.locked||[]),...indices.map(i=>s.dice[i])]:[],remaining:rem||N,phase:'decision'};}
function again(s){return s.phase==='decision'?{...s,phase:'roll'}:null}
function pass(s){return {...s,player:1-s.player,turn:0,dice:[],locked:[],remaining:N,phase:'roll'};}
function bank(s){if(s.phase!=='decision')return null;const totals=[...s.totals];totals[s.player]+=s.turn;return totals[s.player]>=GOAL?{...s,totals,phase:'won',winner:s.player}:pass({...s,totals});}
function bust(s){return s.phase==='bust'?pass(s):null}
function botAgain(s,difficulty){if(s.totals[s.player]+s.turn>=GOAL)return false;return s.turn<(difficulty==='easy'?30:({1:12,2:24,3:45,4:70,5:100}[s.remaining]))}
/* Per-difficulty, language-independent local snapshots. The random outcome is
   saved before the roll animation starts; a refresh settles that same outcome. */
const SNAP=1,storageKey=level=>'sl-thousand:v1:'+(level==='easy'?'easy':'strong');
const dieList=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(x=>Number.isInteger(x)&&x>=1&&x<=6);
const points=v=>Number.isSafeInteger(v)&&v>=0&&v%5===0;
function validateSnapshot(x,level){
 if(!x||x.version!==SNAP||x.level!==(level==='easy'?'easy':'strong'))return null;
 const s=x.state,selected=x.selected,pending=x.pending;
 if(!s||!Array.isArray(s.totals)||s.totals.length!==2||!s.totals.every(points)||![0,1].includes(s.player)||!points(s.turn)||!Number.isSafeInteger(s.totals[s.player]+s.turn)||!Number.isInteger(s.remaining)||s.remaining<1||s.remaining>N||!dieList(s.locked,N-s.remaining)||(!s.turn&&s.locked.length)||!['roll','select','decision','bust','won'].includes(s.phase))return null;
 const shown=s.phase==='select'||s.phase==='bust';
 if(!dieList(s.dice,shown?s.remaining:0)||shown&&(Boolean(choices(s.dice).length)!==(s.phase==='select')))return null;
 if(s.phase==='decision'&&s.turn===0)return null;
 if(s.phase==='won'){if(s.winner!==s.player||s.totals[s.player]<GOAL||s.totals[1-s.player]>=GOAL||s.turn===0||s.turn>s.totals[s.player])return null}
 else if(s.winner!==null||s.totals.some(t=>t>=GOAL))return null;
 if(!Array.isArray(selected)||new Set(selected).size!==selected.length||selected.some(i=>!Number.isInteger(i)||i<0||i>=s.dice.length)||selected.length&&(s.phase!=='select'||s.player!==0))return null;
 if(pending!==null&&(s.phase!=='roll'||!dieList(pending,s.remaining)))return null;
 return {version:SNAP,level:x.level,state:{totals:[...s.totals],player:s.player,turn:s.turn,dice:[...s.dice],locked:[...s.locked],remaining:s.remaining,phase:s.phase,winner:s.winner},selected:[...selected],pending:pending===null?null:[...pending]};
}
function loadSnapshot(storage,level){try{const key=storageKey(level),raw=storage?.getItem(key);if(!raw)return null;const valid=validateSnapshot(JSON.parse(raw),level);if(valid)return valid;storage?.removeItem(key)}catch(_){try{storage?.removeItem(storageKey(level))}catch(_){}}return null}
function saveSnapshot(storage,level,state,selected,pending){try{const value=validateSnapshot({version:SNAP,level:level==='easy'?'easy':'strong',state,selected,pending},level);if(!value||!storage)return false;storage.setItem(storageKey(level),JSON.stringify(value));return true}catch(_){return false}}
function clearSnapshot(storage,level){try{storage?.removeItem(storageKey(level))}catch(_){}}
const E={GOAL,N,score,choices,randomDie,initial,roll,take,again,bank,bust,botAgain,storageKey,validateSnapshot,loadSnapshot,saveSnapshot,clearSnapshot};w.SLThousandEngine=E;
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function mount(container,options={}){
 const d=container.ownerDocument,labels=w.SLThousandLabels||{},L=labels[options.language]||labels.en||[],fmt=(i,n)=>String(L[i]||'').replace('{n}',String(n));const level=options.difficulty==='easy'?'easy':'strong';let storage=null;try{storage=w.localStorage}catch(_){}const restored=loadSnapshot(storage,level);let s=restored?.state||initial(),selected=restored?.selected||[],pending=restored?.pending||null,timer=0,alive=true,rolling=false;if(pending){s=roll(s,pending);pending=null;selected=[];}
 const root=d.createElement('section');root.className='sl-thousand';root.dir=['ar','he','fa','ur'].includes(options.language)?'rtl':'ltr';container.append(root);
 function el(tag,cls,text){const v=d.createElement(tag);if(cls)v.className=cls;if(text!==undefined)v.textContent=text;return v}
 const heading=el('h2','th-title',L[0]),scoreboard=el('div','th-scoreboard'),human=el('div','th-player'),bot=el('div','th-player'),turn=el('p','th-turn'),tray=el('div','th-tray'),dice=el('div','th-dice'),selection=el('p','th-selection'),actions=el('div','th-actions'),rules=el('details','th-rules'),summary=el('summary','',L[12]),paragraph=el('p','',L[13]),table=el('table','th-table');
 scoreboard.append(human,bot);tray.append(dice);rules.append(summary,paragraph,table);root.append(heading,scoreboard,turn,tray,selection,actions,rules);
 const h=el('tr');for(const val of [L[14],L[15]])h.append(el('th','',val));table.append(h);
 for(const row of [['1','10'],['5','5'],['1 · 1 · 1','100'],['2 · 2 · 2','20'],['3 · 3 · 3','30'],['4 · 4 · 4','40'],['5 · 5 · 5','50'],['6 · 6 · 6','60'],['4×','2×'],['5×','10×'],['1–5','150'],['2–6','250']]){const tr=el('tr');row.forEach(v=>tr.append(el('td','',v)));table.append(tr)}
 table.setAttribute('aria-label',L[12]);selection.setAttribute('role','status');selection.setAttribute('aria-live','polite');dice.setAttribute('role','group');dice.setAttribute('aria-label',L[14]);
 const button=(label,fn,disabled=false)=>{const b=el('button','th-action',label);b.type='button';b.disabled=disabled;b.addEventListener('click',fn);actions.append(b);return b};
 function die(value,i,active){const btn=el('button','th-die');btn.type='button';btn.disabled=!active;btn.setAttribute('aria-label',fmt(16,value));btn.setAttribute('aria-pressed',String(selected.includes(i)));if(selected.includes(i))btn.classList.add('th-picked');const pip=el('span','th-face');pip.setAttribute('aria-hidden','true');for(let p=0;p<9;p++)pip.append(el('span',PIPS[value]?.includes(p)?'th-pip th-dot':'th-pip'));btn.append(pip);if(active)btn.addEventListener('click',()=>{if(!alive||rolling||s.player!==0||s.phase!=='select')return;selected=selected.includes(i)?selected.filter(x=>x!==i):[...selected,i];const focused=i;render();dice.children[focused]?.focus()});return btn}
 function delayed(fn,ms){clearTimeout(timer);timer=setTimeout(()=>{if(alive)fn()},ms)}
 function render(save=true){
 if(!alive)return;if(save)saveSnapshot(storage,level,s,selected,pending);human.textContent=L[1]+' · '+s.totals[0]+' / '+GOAL;bot.textContent=L[2]+' · '+s.totals[1]+' / '+GOAL;
 human.classList.toggle('th-current',s.player===0&&s.phase!=='won');bot.classList.toggle('th-current',s.player===1&&s.phase!=='won');
 let title=s.phase==='won'?(s.winner===0?L[10]:L[11]):s.phase==='bust'?L[9]:s.player===0?L[3]:L[4];turn.textContent=title+' · '+fmt(5,s.turn);options.onStatus?.(title);
 dice.replaceChildren();actions.replaceChildren();const v=s.dice.length?s.dice:Array(s.remaining).fill(0);
 for(let i=0;i<v.length;i++){const b=die(v[i]||1,i,!rolling&&s.phase==='select'&&s.player===0);if(!v[i]){b.classList.add('th-idle');b.setAttribute('aria-hidden','true')}if(rolling)b.classList.add('th-tumble');dice.append(b)}
 const picked=score(selected.map(i=>s.dice[i]));selection.textContent=rolling?L[17]:s.phase==='select'&&s.player===0?fmt(6,picked):fmt(18,s.remaining);
 if(rolling||s.player===1||s.phase==='won'){if(s.phase==='won')button(L[19],reset);return}
 if(s.phase==='roll')button(L[7],startRoll);
 if(s.phase==='select'){button(L[8],()=>{const ns=take(s,selected);if(ns){s=ns;selected=[];render();}},!picked)}
 if(s.phase==='decision'){button(L[20],()=>{s=bank(s);selected=[];render();if(s.phase==='won'&&s.winner===0)options.onResult?.({winner:'human'});scheduleBot()});button(L[21],()=>{s=again(s);render();startRoll()})}
 if(s.phase==='bust')button(L[22],()=>{s=bust(s);selected=[];render();scheduleBot()});
 }
 function startRoll(){if(!alive||rolling||s.phase!=='roll')return;let result;try{result=Array.from({length:s.remaining},()=>randomDie())}catch(e){options.onStatus?.(L[23]);selection.textContent=L[23];return}rolling=true;selected=[];pending=result;render();const reduced=w.matchMedia?.('(prefers-reduced-motion: reduce)').matches;delayed(()=>{rolling=false;s=roll(s,pending);pending=null;render();scheduleBot();},reduced?0:680);}
 function scheduleBot(){if(!alive||rolling||s.player!==1||s.phase==='won')return;delayed(()=>{if(s.phase==='roll'){startRoll();return}if(s.phase==='select'){const c=choices(s.dice)[0];s=take(s,c.indices)}else if(s.phase==='bust')s=bust(s);else if(s.phase==='decision')s=botAgain(s,options.difficulty)?again(s):bank(s);render();scheduleBot()},s.phase==='bust'?1100:600)}
 function reset(){options.onNewRound?.();clearTimeout(timer);s=initial();selected=[];pending=null;rolling=false;clearSnapshot(storage,level);render(false)}
 render(Boolean(restored));scheduleBot();return{reset,destroy(){alive=false;clearTimeout(timer);root.remove()}};
}
w.SLBoardGames=w.SLBoardGames||{};w.SLBoardGames.diceThousand={mount};
})(typeof window!=='undefined'?window:globalThis);
