/* Local-only European single-zero roulette learning demo.
   Standard wheel and gross payouts; no real stakes, transfers, purchases, money,
   account, project currency, wallet API, redemption, prizes, or network calls.
   Wheel order based on Spielbanken Bayern's published rules; simplified
   no special zero-return rule, one practice prediction per spin. */
(function(w){'use strict';
const WHEEL=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const RED=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),CAP=1000000,START=100,AMOUNTS=[1,5,10],GROUPS=['red','black','even','odd','low','high','d1','d2','d3'],KEY='sl-roulette-demo:v1';
const validNumber=n=>Number.isInteger(n)&&n>=0&&n<=36,color=n=>n===0?'zero':RED.has(n)?'red':'black';
function outcomes(p){if(typeof p==='string'&&/^n(?:[0-9]|[12][0-9]|3[0-6])$/.test(p))return [Number(p.slice(1))];if(!GROUPS.includes(p))return [];return WHEEL.filter(n=>n!==0&&({red:RED.has(n),black:!RED.has(n),even:n%2===0,odd:n%2===1,low:n<=18,high:n>=19,d1:n<=12,d2:n>=13&&n<=24,d3:n>=25}[p]))}
function multiplier(p){const n=outcomes(p).length;return n?36/n:0}
function randomNumber(crypto=w.crypto){if(!crypto||typeof crypto.getRandomValues!=='function')throw Error('Secure randomness unavailable');const a=new Uint32Array(1),limit=Math.floor(4294967296/37)*37;do{crypto.getRandomValues(a)}while(a[0]>=limit);return WHEEL[a[0]%37]}
const validBalance=n=>Number.isSafeInteger(n)&&n>=0&&n<=CAP;
function initial(){return{version:1,balance:START,prediction:null,amount:1,speed:'classic',sound:true,history:[],last:null,pending:null}}
function validate(x){
 if(!x||x.version!==1||!validBalance(x.balance)||!AMOUNTS.includes(x.amount)||!['classic','speed'].includes(x.speed)||(x.sound!==undefined&&typeof x.sound!=='boolean')||!(x.prediction===null||outcomes(x.prediction).length)||!Array.isArray(x.history)||x.history.length>12||!x.history.every(validNumber))return null;
 const last=x.last;
 if(last!==null&&(!last||!validNumber(last.number)||!(last.prediction===null||outcomes(last.prediction).length)||(!AMOUNTS.includes(last.amount)&&last.amount!==0)||(last.prediction===null)!==(last.amount===0)||typeof last.hit!=='boolean'||last.hit!==Boolean(last.prediction&&outcomes(last.prediction).includes(last.number))||!Number.isSafeInteger(last.delta)||!validBalance(last.before)||last.amount>last.before||last.delta!==Math.min(CAP,last.before-last.amount+(last.hit?last.amount*multiplier(last.prediction):0))-last.before||x.history[0]!==last.number||last.before+last.delta!==x.balance))return null;
 if(last===null&&x.history.length)return null;
 const p=x.pending;
 if(p!==null&&(!p||!validNumber(p.number)||p.prediction!==x.prediction||p.amount!==(x.prediction===null?0:x.amount)||p.amount>x.balance))return null;
 return {version:1,balance:x.balance,prediction:x.prediction,amount:x.amount,speed:x.speed,sound:x.sound!==false,history:[...x.history],last:last?{number:last.number,prediction:last.prediction,amount:last.amount,hit:last.hit,delta:last.delta,before:last.before}:null,pending:p?{number:p.number,prediction:p.prediction,amount:p.amount}:null};
}
function begin(s,number){if(!validate(s)||s.pending||!validNumber(number))return null;const amount=s.prediction===null?0:s.amount;if(amount>s.balance)return null;return {...s,pending:{number,prediction:s.prediction,amount}}}
function settle(s){if(!validate(s)||!s.pending)return null;const {number,prediction,amount}=s.pending,hit=Boolean(prediction&&outcomes(prediction).includes(number)),balance=Math.min(CAP,s.balance-amount+(hit?amount*multiplier(prediction):0));return {...s,balance,prediction:null,pending:null,history:[number,...s.history].slice(0,12),last:{number,prediction,amount,hit,delta:balance-s.balance,before:s.balance}}}
function read(storage){try{const raw=storage?.getItem(KEY);if(!raw)return initial();const s=validate(JSON.parse(raw));if(s)return s;storage.removeItem(KEY)}catch(_){try{storage?.removeItem(KEY)}catch(_){}}return initial()}
function save(storage,s){try{const v=validate(s);if(v&&storage){storage.setItem(KEY,JSON.stringify(v));return true}}catch(_){}return false}
const E={WHEEL,RED,CAP,START,AMOUNTS,GROUPS,KEY,color,outcomes,multiplier,randomNumber,initial,validate,begin,settle,read,save};w.SLRouletteEngine=E;
function mount(container,options={}){
 const d=container.ownerDocument,L=w.SLRouletteLabels?.[options.language]||w.SLRouletteLabels?.en||[],f=(i,n)=>String(L[i]||'').replace('{n}',String(n));let storage=null;try{storage=w.localStorage}catch(_){}let s=read(storage),timer=0,alive=true,spinning=false,angle=0,audio=null,tickNodes=[];
 if(s.pending){s=settle(s);if(s.last.hit&&s.last.prediction!==null)options.onPredictionMatch?.();save(storage,s)}
 const el=(tag,cls,txt)=>{const x=d.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x},root=el('section','sl-roulette');root.dir=['ar','he','fa','ur'].includes(options.language)?'rtl':'ltr';container.append(root);
 const title=el('h2','rd-title',L[0]),notice=el('p','rd-notice',L[1]),status=el('p','rd-status'),wallet=el('div','rd-wallet'),workspace=el('div','rd-workspace'),leftPane=el('div','rd-left-pane'),rightPane=el('div','rd-right-pane'),wheelZone=el('div','rd-wheel-zone'),optionsBar=el('div','rd-options'),speed=el('div','rd-group'),spinControl=el('div','rd-spin-zone'),predictionLine=el('p','rd-prediction'),betOptions=el('div','rd-bet-options'),amount=el('div','rd-group'),wheelFrame=el('div','rd-wheel-frame'),wheel=el('div','rd-wheel'),pointer=el('div','rd-pointer','▼'),hub=el('div','rd-hub'),table=el('div','rd-table'),grid=el('div','rd-numbers'),groups=el('div','rd-groups'),actions=el('div','rd-actions'),history=el('div','rd-history'),rules=el('details','rd-rules');
 root.append(title,notice,wallet,workspace,rules);workspace.append(leftPane,rightPane);leftPane.append(wheelZone,status,history);rightPane.append(table,actions);wheelZone.append(wheelFrame,optionsBar);optionsBar.append(speed,spinControl,predictionLine);betOptions.append(amount);wheelFrame.append(wheel,pointer,hub);table.append(betOptions,grid,groups);rules.append(el('summary','',L[22]),el('p','',L[23]));status.setAttribute('role','status');status.setAttribute('aria-live','polite');wheelFrame.setAttribute('role','img');wheelFrame.setAttribute('aria-label',L[0]);wheel.setAttribute('aria-hidden','true');pointer.setAttribute('aria-hidden','true');hub.setAttribute('aria-hidden','true');grid.setAttribute('role','group');grid.setAttribute('aria-label',L[19]);groups.setAttribute('role','group');groups.setAttribute('aria-label',L[3]);speed.setAttribute('role','group');speed.setAttribute('aria-label',L[24]);amount.setAttribute('role','group');amount.setAttribute('aria-label',L[4]);
 const step=360/37;
 wheel.style.background='conic-gradient(from '+(-step/2)+'deg,'+WHEEL.map((n,i)=>(n===0?'#1c8150':RED.has(n)?'#a82232':'#17181d')+' '+(i*step)+'deg '+((i+1)*step)+'deg').join(',')+')';
 function offset(n){return (360-WHEEL.indexOf(n)*step)%360}
 if(s.last)angle=offset(s.last.number);wheel.style.transform='rotate('+angle+'deg)';
 WHEEL.forEach((n,i)=>{const label=el('span','rd-pocket',String(n));label.style.transform='rotate('+i*step+'deg) translateY(-1px)';const digits=el('span','rd-pocket-text',String(n));label.replaceChildren(digits);wheel.append(label)});
 const btn=(label,cls,handler,disabled=false)=>{const b=el('button',cls,label);b.type='button';b.disabled=disabled;b.addEventListener('click',handler);return b};
 function choiceLabel(p){return p===null?L[6]:p.startsWith('n')?p.slice(1):L[{red:12,black:13,even:14,odd:15,low:16,high:17,d1:18,d2:20,d3:21}[p]]}
 function choose(p){if(!alive||spinning||s.pending)return;s={...s,prediction:s.prediction===p?null:p};render()}
 function render(write=true){
 if(!alive)return;if(write)save(storage,s);wallet.textContent=f(2,s.balance);speed.replaceChildren();spinControl.replaceChildren();amount.replaceChildren();grid.replaceChildren();groups.replaceChildren();actions.replaceChildren();history.replaceChildren();
 for(const [mode,ix] of [['classic',7],['speed',8]]){const b=btn(L[ix],'rd-mode',()=>{s={...s,speed:mode};render()},spinning);b.setAttribute('aria-pressed',String(s.speed===mode));speed.append(b)}const soundButton=btn((s.sound?'🔊 ':'🔇 ')+L[31],'rd-mode rd-sound',()=>{s={...s,sound:!s.sound};if(!s.sound)stopSound();render()});soundButton.setAttribute('aria-label',L[31]);soundButton.setAttribute('aria-pressed',String(s.sound));speed.append(soundButton);
 amount.append(el('span','rd-amount-label',L[4]));for(const n of AMOUNTS){const b=btn(String(n),'rd-chip',()=>{s={...s,amount:n};render()},spinning);b.setAttribute('aria-pressed',String(s.amount===n));amount.append(b)}
 function cell(p,cls){const b=btn(choiceLabel(p),'rd-cell '+cls,()=>choose(p),spinning);b.setAttribute('aria-pressed',String(s.prediction===p));b.setAttribute('aria-label',choiceLabel(p)+' · '+outcomes(p).length+'/37');if(s.last&&p==='n'+s.last.number)b.classList.add('rd-result');return b}
 const zero=cell('n0','rd-zero');grid.append(zero);for(let row=0;row<3;row++)for(let col=0;col<12;col++){const n=col*3+(3-row);const b=cell('n'+n,'rd-'+color(n));b.style.setProperty('--rd-r',String(row+1));b.style.setProperty('--rd-c',String(col+2));b.style.setProperty('--rd-mr',String(col+2));b.style.setProperty('--rd-mc',String(3-row));grid.append(b)}
 for(const p of ['d1','d2','d3','low','even','red','black','odd','high'])groups.append(cell(p,'rd-'+(p==='red'||p==='black'?p:'group')));
 const prediction=s.prediction===null?L[6]:choiceLabel(s.prediction)+' · '+outcomes(s.prediction).length+'/37 · '+(multiplier(s.prediction)-1)+':1';
 predictionLine.textContent=L[3]+': '+prediction;spinControl.append(btn(L[9],'rd-spin',spin,spinning||(s.prediction!==null&&s.amount>s.balance)));actions.append(btn(L[10],'rd-clear',()=>{s={...s,prediction:null};render()},spinning),btn(L[11],'rd-clear',reset,spinning));
 const last=s.last;hub.textContent=spinning?'—':last?String(last.number):'0–36';hub.className='rd-hub'+(last&&!spinning?' rd-'+color(last.number):'');
 status.textContent=spinning?L[25]:last?f(5,last.number)+(last.prediction!==null?' · '+f(last.hit?26:27,Math.abs(last.delta)): ''):L[28];options.onStatus?.(status.textContent);
 history.append(el('span','rd-history-label',L[29]));for(const n of s.history){const t=el('span','rd-history-item rd-'+color(n),String(n));history.append(t)}
 }
 // Original non-musical mechanical clicks; no audio files or outcome-dependent cue.
 function stopSound(close=false){for(const {node,filter,gain} of tickNodes){try{node.stop()}catch(_){}for(const x of [node,filter,gain])try{x.disconnect()}catch(_){}}tickNodes=[];if(close&&audio){try{audio.close()?.catch?.(()=>{})}catch(_){}audio=null}}
 function spinSound(duration){if(!s.sound||duration<=0)return;const AC=w.AudioContext||w.webkitAudioContext;if(typeof AC!=='function')return;stopSound();try{audio=audio||new AC();const ctx=audio,deadline=Date.now()+duration;
 const resume=ctx.state==='suspended'?ctx.resume():Promise.resolve();Promise.resolve(resume).then(()=>{if(!alive||!spinning||!s.sound||audio!==ctx)return;const remaining=Math.max(0,(deadline-Date.now())/1000);if(remaining<.04)return;
 const sr=ctx.sampleRate,buffer=ctx.createBuffer(1,Math.max(1,Math.floor(sr*.024)),sr),samples=buffer.getChannelData(0);let rng=0x72ca916e;for(let j=0;j<samples.length;j++){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;const noise=((rng>>>0)/4294967296)*2-1;samples[j]=noise*Math.exp(-j/(sr*.0038));}
 const start=ctx.currentTime+.012;for(let t=0;t+.037<remaining;){const node=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();node.buffer=buffer;filter.type='bandpass';filter.frequency.value=1350;filter.Q.value=.7;gain.gain.value=.075;node.connect(filter);filter.connect(gain);gain.connect(ctx.destination);tickNodes.push({node,filter,gain});node.start(start+t);node.stop(start+t+.024);t+=.07+.14*Math.pow(t/remaining,1.5);}
 }).catch(()=>{})}catch(_){stopSound()}}
 function spin(){if(!alive||spinning||s.pending)return;let outcome;try{outcome=randomNumber()}catch(_){status.textContent=L[30];return}const next=begin(s,outcome);if(!next)return;options.onNewRound?.();s=next;spinning=true;render();const reduced=w.matchMedia?.('(prefers-reduced-motion: reduce)').matches,duration=reduced?0:s.speed==='speed'?650:2700,turns=s.speed==='speed'?2:5,target=offset(outcome);angle+=turns*360+(target-(angle%360)+360)%360;wheel.style.transition=duration?'transform '+duration+'ms cubic-bezier(.12,.63,.18,1)':'none';wheel.style.transform='rotate('+angle+'deg)';spinSound(duration);timer=setTimeout(()=>{if(!alive)return;stopSound();s=settle(s);if(s.last.hit&&s.last.prediction!==null)options.onPredictionMatch?.();spinning=false;render()},duration+20)}
 function reset(){clearTimeout(timer);stopSound(true);s=initial();spinning=false;angle=0;wheel.style.transition='none';wheel.style.transform='rotate(0deg)';try{storage?.removeItem(KEY)}catch(_){}render(false)}
 render(false);return{reset,destroy(){alive=false;clearTimeout(timer);stopSound(true);root.remove()}};
}
w.SLBoardGames=w.SLBoardGames||{};w.SLBoardGames.roulette={mount};
})(typeof window!=='undefined'?window:globalThis);