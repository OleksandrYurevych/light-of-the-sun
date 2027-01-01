/* Run: node board-games/dice-thousand.test.js */
const {strict:assert}=require('node:assert'),fs=require('node:fs'),vm=require('node:vm');
const w={};vm.runInNewContext(fs.readFileSync(__dirname+'/dice-thousand.js','utf8'),{window:w,Uint32Array});vm.runInNewContext(fs.readFileSync(__dirname+'/dice-thousand-locales.js','utf8'),{window:w});
const E=w.SLThousandEngine;let checks=0;function test(v,m){assert.ok(v,m);checks++}
for(let n=1;n<=6;n++)for(let k=3;k<=5;k++)test(E.score(Array(k).fill(n))===(n===1?100:n*10)*({3:1,4:2,5:10}[k]),'sets');
for(const [dice,score] of [[[1],10],[[5,5],10],[[1,2],0],[[1,2,3,4,5],150],[[2,3,4,5,6],250],[[2,2,2,1,5],35],[[2,2,2,3],0],[[1,1,1,1,1],1000],[[7],0],[[],0]])test(E.score(dice)===score,'scoring');
let s=E.initial();test(!E.roll(s,[1]),'wrong count');s=E.roll(s,[1,2,3,4,6]);test(!E.take(s,[0,0]),'duplicate rejected');test(!E.take(s,[1]),'non-scoring rejected');test(!E.take(s,[-1]),'invalid index rejected');s=E.take(s,[0]);test(s.turn===10&&s.remaining===4,'take');s=E.again(s);s=E.roll(s,[2,3,4,6]);test(s.phase==='bust','bust');s=E.bust(s);test(s.player===1&&s.turn===0&&s.totals[0]===0,'bust only loses turn');
s=E.roll(s,[1,2,3,4,5]);s=E.take(s,[0,1,2,3,4]);test(s.remaining===5&&s.turn===150,'all scoring refreshes five dice');s=E.bank(s);test(s.player===0&&s.totals[1]===150,'bank passes turn');s=E.roll(s,[1,1,1,1,1]);s=E.take(s,[0,1,2,3,4]);s=E.bank(s);test(s.winner===0&&s.phase==='won'&&s.totals[0]===1000,'winning bank');test(!E.again(s)&&!E.bank(s),'terminal');test(E.botAgain({totals:[990,0],player:0,turn:10,remaining:5},'strong')===false,'bot banks win');
let seq=[4294967295,4294967292,5],rng={getRandomValues(a){a[0]=seq.shift()}};test(E.randomDie(rng)===6&&seq.length===0,'rejection sampling');
for(let x=0;x<7776;x++){let a=x,dice=[];for(let j=0;j<5;j++){dice.push(a%6+1);a=Math.floor(a/6)}const c=E.choices(dice);test(c.every(y=>E.score(y.indices.map(i=>dice[i]))===y.points),'legal choice');test((c.length>0)===([1,5].some(n=>dice.includes(n))||[2,3,4,6].some(n=>dice.filter(v=>v===n).length>=3)),'bust detection')}
const keys='en uk ru ka ar hy pl ro de fr es it pt nl sv no da fi cs sk hu bg el tr he fa az kk zh ja ko hi bn ur id vi th fil sw sr'.split(' ');test(Object.keys(w.SLThousandLabels).length===40,'40 locales');for(const k of keys){const l=w.SLThousandLabels[k];test(l.length===24&&l.every(v=>typeof v==='string'&&v.length>0),'24 native fields '+k);for(const i of [5,6,16,18])test(l[i].includes('{n}'),'numeric placeholder '+k)}
// Persisted phase, selected/locked dice, pending roll and completed outcome.
const disk=new Map(),storage={getItem:k=>disk.get(k)||null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k)};
let q=E.roll(E.initial(),[1,2,3,4,6]);
test(E.saveSnapshot(storage,'strong',q,[0,1],null),'partially invalid selection still restored');
test(E.loadSnapshot(storage,'strong').selected.join(',')==='0,1','selected dice persisted');
q=E.take(q,[0]);test(q.locked[0]===1&&q.remaining===4,'locked dice tracked');
test(E.saveSnapshot(storage,'strong',q,[],null),'decision saved');
test(E.loadSnapshot(storage,'strong').state.locked[0]===1&&E.loadSnapshot(storage,'strong').state.turn===10,'locked values and turn persisted');
q=E.again(q);test(E.saveSnapshot(storage,'strong',q,[],[5,5,2,3]),'pending outcome persisted');
test(E.loadSnapshot(storage,'strong').pending.join(',')==='5,5,2,3','exact pending outcome restored');
test(E.saveSnapshot(storage,'easy',E.initial(),[],null),'separate difficulty key');
E.clearSnapshot(storage,'strong');test(!E.loadSnapshot(storage,'strong')&&!!E.loadSnapshot(storage,'easy'),'isolated reset');
const corrupt={version:1,level:'strong',state:{...E.initial(),remaining:99},selected:[],pending:null};
disk.set(E.storageKey('strong'),JSON.stringify(corrupt));test(!E.loadSnapshot(storage,'strong')&&!disk.has(E.storageKey('strong')),'malformed state discarded');
test(!E.validateSnapshot({...corrupt,state:{...E.initial(),phase:'bust',dice:[1,1,1,1,1]}},'strong'),'impossible bust rejected');
test(!E.validateSnapshot({...corrupt,state:E.initial(),pending:[1,2,3]},'strong'),'invalid pending rejected');
disk.set(E.storageKey('strong'),'{broken');test(!E.loadSnapshot(storage,'strong'),'invalid JSON handled');
test(!E.loadSnapshot({getItem(){throw Error('unavailable')}},'strong'),'storage denial handled');
let nextTimer=0,timers=new Map(),draws=0,mockSeq=[0,1,2,3,5,0,0,0,0,0],statuses=[],rounds=0,wins=0;
class MockNode{
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.listeners={};this.className='';this.classList={toggle:(name,v)=>{if(v&&!this.className.includes(name))this.className+=' '+name},add:name=>this.className+=' '+name};this.disabled=false;this.ownerDocument=doc}
 append(...nodes){this.children.push(...nodes);nodes.forEach(v=>v.parent=this)}
 replaceChildren(...nodes){this.children=[];this.append(...nodes)}
 setAttribute(k,v){this.attrs[k]=v}addEventListener(k,v){this.listeners[k]=v}
 click(){if(!this.disabled)this.listeners.click?.()}focus(){}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)}
}
const doc={createElement:t=>new MockNode(t)},win={localStorage:storage,crypto:{getRandomValues(a){draws++;a[0]=mockSeq.shift()??0}},matchMedia:()=>({matches:false})};
vm.runInNewContext(fs.readFileSync(__dirname+'/dice-thousand.js','utf8'),{window:win,Uint32Array,setTimeout:fn=>{timers.set(++nextTimer,fn);return nextTimer},clearTimeout:id=>timers.delete(id)});
vm.runInNewContext(fs.readFileSync(__dirname+'/dice-thousand-locales.js','utf8'),{window:win});
const api=win.SLBoardGames.diceThousand,engine=win.SLThousandEngine,container=new MockNode('main'),mount=language=>api.mount(container,{language,difficulty:'strong',onStatus:v=>statuses.push(v),onNewRound:()=>rounds++,onResult:r=>{test(r.winner==='human'&&engine.loadSnapshot(storage,'strong').state.winner===0,'callback after saved human win');wins++}}),find=(root,fn)=>fn(root)?root:root.children.map(c=>find(c,fn)).find(Boolean),action=t=>find(container,e=>e.textContent===t&&e.className==='th-action'),die=i=>find(container,e=>e.className==='th-dice').children[i],tick=()=>{const kv=timers.entries().next().value;assert.ok(kv,'pending timer');timers.delete(kv[0]);kv[1]()};
let h=mount('en');action('Roll').click();test(draws===5&&engine.loadSnapshot(storage,'strong').pending.join(',')==='1,2,3,4,6','human roll saves outcome before animation');
h.destroy();h=mount('en');test(draws===5&&engine.loadSnapshot(storage,'strong').state.dice.join(',')==='1,2,3,4,6'&&timers.size===0,'human refresh settles same dice');
die(0).click();h.destroy();h=mount('uk');test(die(0).attrs['aria-pressed']==='true'&&engine.loadSnapshot(storage,'strong').selected[0]===0,'language remount restores selection');h.destroy();h=mount('en');
action('Keep selected dice').click();h.destroy();h=mount('en');test(engine.loadSnapshot(storage,'strong').state.turn===10&&engine.loadSnapshot(storage,'strong').state.locked[0]===1,'locked dice after refresh');
action('Bank points').click();test(timers.size===1&&engine.loadSnapshot(storage,'strong').state.player===1,'bot scheduled once');
h.destroy();test(timers.size===0,'destroy cancels bot');h=mount('en');test(timers.size===1,'bot resumes');tick();test(draws===10&&engine.loadSnapshot(storage,'strong').pending.join(',')==='1,1,1,1,1','bot pending persisted');
h.destroy();h=mount('en');test(draws===10&&engine.loadSnapshot(storage,'strong').state.dice.join(',')==='1,1,1,1,1'&&timers.size===1,'bot refresh consumes no RNG');tick();test(engine.loadSnapshot(storage,'strong').state.phase==='decision'&&engine.loadSnapshot(storage,'strong').state.turn===1000,'bot scored');
h.destroy();h=mount('en');tick();test(engine.loadSnapshot(storage,'strong').state.winner===1&&timers.size===0,'bot won');
h.destroy();h=mount('en');test(statuses.at(-1)==='Opponent won'&&engine.loadSnapshot(storage,'strong').state.totals[1]===1000&&draws===10,'finished outcome restored');
h.reset();test(!engine.loadSnapshot(storage,'strong')&&!!engine.loadSnapshot(storage,'easy')&&statuses.at(-1)==='Your turn','new game only clears current difficulty');h.destroy();test(rounds===1&&wins===0,'bot loss / restore no human win');
let human=engine.roll(engine.initial(),[1,1,1,1,1]);human=engine.take(human,[0,1,2,3,4]);test(engine.saveSnapshot(storage,'strong',human,[],null),'seed human decision');h=mount('en');test(wins===0&&rounds===1,'mount no event');action('Bank points').click();test(wins===1&&rounds===1,'actual human win once');h.destroy();h=mount('en');test(wins===1&&rounds===1,'terminal refresh no duplicate');h.reset();test(rounds===2&&wins===1,'explicit reset only');h.destroy();
console.log(checks+' checks passed');

