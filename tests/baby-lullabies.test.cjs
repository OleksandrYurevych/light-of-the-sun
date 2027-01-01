const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
require('../baby-lullabies-scores.js');
require('../baby-lullabies-player.js');
const {scores,render}=SLBabyLullabyScores,{Player,DEFAULT_VOLUME,MAX_MASTER}=SLBabyLullabyPlayer;
assert.equal(scores.length,10);const digests=new Set();
for(const [i,score] of scores.entries()){
 assert.ok(score.bpm>=53&&score.bpm<=65);
 assert.equal(score.bars.length,8);assert.equal(score.chords.length,score.bars.length);
 for(const bar of score.bars)assert.equal(bar.reduce((n,x)=>n+x[1],0),score.meter);
 const w=render(i);assert.ok(w.duration>20&&w.duration<45);assert.equal(w.samples[0],0);assert.equal(w.samples[w.samples.length-1],0);
 let peak=0,sum=0;for(const v of w.samples){assert.ok(Number.isFinite(v));peak=Math.max(peak,Math.abs(v));sum+=v*v;}
 assert.ok(peak>.05&&peak<=.271);assert.ok(Math.sqrt(sum/w.samples.length)>.01);digests.add(crypto.createHash('sha256').update(Buffer.from(w.samples.buffer)).digest('hex'));
}
assert.equal(digests.size,10,'all original compositions are distinct');
let ctxCode={window:{}};vm.runInNewContext(fs.readFileSync('baby-lullabies-locales.js','utf8'),ctxCode);vm.runInNewContext(fs.readFileSync('beauty-parent-loader.js','utf8'),ctxCode);
const locales=ctxCode.window.SLBabyLullabyLocales;
assert.equal(Object.keys(locales).length,40);for(const [code] of ctxCode.window.SLParents.languages){assert.equal(locales[code].length,26,code);assert.equal(new Set(locales[code].slice(16)).size,10,code);assert.ok(locales[code].every(s=>s.length>0));}
const html=fs.readFileSync('beauty-parents.html','utf8');assert.ok(html.includes('id="baby-lullaby-toggle" aria-expanded="false" aria-controls="baby-lullaby-panel"'));assert.ok(html.includes('id="baby-lullaby-panel" aria-labelledby="baby-lullaby-title" hidden'));assert.ok(html.includes('id="reading"'));assert.ok(fs.readFileSync('baby.html','utf8').includes("target.searchParams.set('from','baby')"));
let contextCount=0,now=100000,ctx,intervalCount=0,active=new Map(),id=0,changes=0;
class Param{constructor(){this.value=0;this.events=[];}setValueAtTime(v,t){this.value=v;this.events.push(['set',v,t]);}cancelAndHoldAtTime(t){this.events.push(['hold',t]);}linearRampToValueAtTime(v,t){this.events.push(['ramp',v,t]);}}
class Voice{constructor(){this.stops=[];}connect(){}disconnect(){}start(t,o){this.startAt=t;this.offset=o;}stop(t){this.stops.push(t);}}
class Context{constructor(){this.state='suspended';this.currentTime=0;this.destination={};this.gains=[];this.voices=[];contextCount++;ctx=this;}async resume(){this.state='running'}async close(){this.state='closed';}createGain(){const v={gain:new Param(),connect(){},disconnect(){}};this.gains.push(v);return v;}createBufferSource(){const s=new Voice();this.voices.push(s);return s;}createBuffer(_,len,rate){const x=new Float32Array(len);return {getChannelData:()=>x,duration:len/rate};}}
const player=new Player({factory:()=>new Context(),clock:()=>now,onchange:()=>changes++,setInterval:(f)=>{active.set(++id,f);intervalCount++;return id;},clearInterval:i=>active.delete(i)});
(async()=>{
 assert.equal(contextCount,0);assert.equal(player.volume,DEFAULT_VOLUME);assert.equal(player.minutes,10);
 await player.play();await player.play();assert.equal(contextCount,1);assert.equal(active.size,1);assert.equal(ctx.voices.length,1);assert.equal(player.state,'playing');assert.equal(player.level,.0375);assert.ok(ctx.gains[0].gain.events.some(x=>x[0]==='ramp'&&x[1]===0));assert.ok(ctx.gains[0].gain.events.some(x=>x[0]==='ramp'&&x[1]===.0375));assert.ok(ctx.voices[0].stops[0]>=600);
 now+=3000;ctx.currentTime+=3;player.pause();assert.equal(active.size,0);assert.equal(player.state,'paused');assert.ok(player.position>0);const left=player.remaining;
 await player.play();assert.equal(contextCount,1);assert.equal(active.size,1);assert.equal(player.remaining,left);assert.ok(ctx.voices[1].offset>0);
 player.setVolume(1000);assert.equal(player.level,MAX_MASTER);player.setTimer(5);assert.equal(player.left,300000);player.setTimer(999);assert.equal(player.minutes,5);
 player.select(1);await Promise.resolve();assert.equal(contextCount,1);assert.equal(active.size,1);assert.equal(player.index,1);assert.equal(player.state,'playing');assert.equal(ctx.voices.length,3);assert.ok(ctx.voices[1].stops.at(-1)<ctx.voices[2].startAt+.02);
 now+=300001;player.tick();assert.equal(player.state,'stopped');assert.equal(player.remaining,0);assert.equal(active.size,0);
 player.select(9);assert.equal(player.state,'ready');assert.equal(ctx.voices.length,3);await player.play();assert.equal(contextCount,1);assert.equal(active.size,1);player.stop();assert.equal(active.size,0);assert.equal(player.remaining,300000);player.dispose();assert.equal(ctx.state,'closed');
 const blocking=new Player({factory:()=>({state:'suspended',resume:()=>new Promise(r=>setTimeout(r,20))}),setInterval:()=>{throw Error('Unexpected interval')},clearInterval:()=>{}});const pending=blocking.play();blocking.stop();await pending;assert.equal(blocking.state,'stopped');
 console.log('PASS: ten unique bounded original scores; forty complete locales; no autoplay; single AudioContext/interval; pause/resume, volume clamp, switch, timer and page disposal');
})().catch(e=>{console.error(e);process.exit(1);});
