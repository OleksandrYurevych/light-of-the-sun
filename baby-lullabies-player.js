/* One user-activated Web Audio player; no network, recording, autoplay, or external audio. */
(function(root){
'use strict';
const DEFAULT_VOLUME=15,MAX_MASTER=.25,FADE=.7,MINUTES=[5,10,20,30];
class Player{
 constructor(options={}){
  this.factory=options.factory||(()=>{const A=root.AudioContext||root.webkitAudioContext;if(!A)throw Error('Audio not available');return new A();});
  this.clock=options.clock||Date.now;this.onchange=options.onchange||(()=>{});this.setInterval=options.setInterval||root.setInterval.bind(root);this.clearInterval=options.clearInterval||root.clearInterval.bind(root);
  this.volume=DEFAULT_VOLUME;this.minutes=10;this.remaining=600000;this.index=0;this.state='ready';this.ctx=null;this.cached=null;this.voice=null;this.position=0;this.deadline=0;this.interval=null;this.sequence=0;this.pending=false;
 }
 notify(){this.onchange(this);}
 get level(){return Math.max(0,Math.min(1,this.volume/100))*MAX_MASTER;}
 get left(){return this.state==='playing'?Math.max(0,this.deadline-this.clock()):this.remaining;}
 clearTick(){if(this.interval!==null){this.clearInterval(this.interval);this.interval=null;}}
 hold(param,now){if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(now);else{const v=param.value;param.cancelScheduledValues(now);param.setValueAtTime(v,now);}}
 fadeVoice(voice,now,delay=.22){if(!voice)return;try{this.hold(voice.gain.gain,now);voice.gain.gain.linearRampToValueAtTime(0,now+delay);voice.src.stop(now+delay+.015);}catch{}}
 invalidate(){this.sequence++;this.pending=false;this.clearTick();const v=this.voice;this.voice=null;if(v&&this.ctx)this.fadeVoice(v,this.ctx.currentTime);}
 setVolume(v){this.volume=Math.max(0,Math.min(100,Number(v)||0));if(this.voice)this.schedule(false);this.notify();}
 setTimer(v){const n=Number(v);if(!MINUTES.includes(n))return;this.minutes=n;this.remaining=n*60000;if(this.state==='playing'){this.deadline=this.clock()+this.remaining;this.schedule(false);}this.notify();}
 schedule(initial){
  const v=this.voice;if(!v||!this.ctx)return;const now=this.ctx.currentTime,left=this.left/1000,end=now+left,param=v.gain.gain;
  this.hold(param,now);if(initial)param.setValueAtTime(0,now);
  const begin=Math.max(now,v.starts),ramp=Math.min(FADE,Math.max(.01,left/3));param.linearRampToValueAtTime(this.level,begin+ramp);
  const tail=Math.max(begin+ramp,end-FADE);param.setValueAtTime(this.level,tail);param.linearRampToValueAtTime(0,Math.max(tail+.01,end));
  try{v.src.stop(Math.max(end+.02,begin+.05));}catch{}
 }
 async play(){
  if(this.pending||this.state==='playing')return;
  const token=++this.sequence;this.pending=true;this.notify();
  try{
   if(!this.ctx||this.ctx.state==='closed'){this.ctx=this.factory();this.cached=null;}
   if(this.ctx.state!=='running')await this.ctx.resume();
   if(token!==this.sequence)return;
   if(this.ctx.state!=='running')throw Error('Audio context unavailable');
   if(!this.cached||this.cached.index!==this.index){const wave=root.SLBabyLullabyScores.render(this.index),buffer=this.ctx.createBuffer(1,wave.samples.length,wave.rate);buffer.getChannelData(0).set(wave.samples);this.cached={index:this.index,buffer,duration:wave.duration};}
   const now=this.ctx.currentTime,gain=this.ctx.createGain(),src=this.ctx.createBufferSource();gain.gain.setValueAtTime(0,now);src.buffer=this.cached.buffer;src.loop=true;src.connect(gain);gain.connect(this.ctx.destination);
   const offset=this.position%this.cached.duration,starts=now+.23;this.voice={gain,src,starts,offset};
   src.onended=()=>{try{src.disconnect();gain.disconnect();}catch{}if(this.voice?.src===src&&token===this.sequence){this.finish();}};
   this.pending=false;this.state='playing';if(this.remaining<=0)this.remaining=this.minutes*60000;this.deadline=this.clock()+this.remaining;src.start(starts,offset);this.schedule(true);this.clearTick();this.interval=this.setInterval(()=>this.tick(),1000);this.notify();
  }catch(error){if(token===this.sequence){this.invalidate();this.state='error';this.notify();}}
 }
 tick(){if(this.state!=='playing')return;if(this.left<=0){this.finish();return;}this.notify();}
 pause(){if(this.pending){this.invalidate();this.state='paused';this.notify();return;}if(this.state!=='playing'||!this.voice)return;const v=this.voice;this.position=(v.offset+Math.max(0,this.ctx.currentTime-v.starts))%this.cached.duration;this.remaining=this.left;this.invalidate();this.state='paused';this.notify();}
 finish(){this.invalidate();this.position=0;this.remaining=0;this.deadline=0;this.state='stopped';this.notify();}
 stop(){this.invalidate();this.position=0;this.remaining=this.minutes*60000;this.deadline=0;this.state='stopped';this.notify();}
 select(index){const n=((Math.trunc(Number(index)||0))%root.SLBabyLullabyScores.scores.length+root.SLBabyLullabyScores.scores.length)%root.SLBabyLullabyScores.scores.length;if(n===this.index)return;const playing=this.state==='playing'||this.pending,remaining=this.left;this.invalidate();this.index=n;this.position=0;this.cached=null;this.remaining=remaining>0?remaining:this.minutes*60000;this.state='ready';this.notify();if(playing)this.play();}
 dispose(){this.stop();if(this.ctx&&this.ctx.state!=='closed'){try{this.ctx.close()?.catch?.(()=>{});}catch{}}this.ctx=null;this.cached=null;}
}
root.SLBabyLullabyPlayer=Object.freeze({Player,DEFAULT_VOLUME,MAX_MASTER,MINUTES});
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id),toggle=$('baby-lullaby-toggle'),panel=$('baby-lullaby-panel');
if(!toggle||!panel||!root.SLBabyLullabyScores||!root.SLBabyLullabyLocales)return;
const track=$('baby-lullaby-track'),volume=$('baby-lullaby-volume'),timer=$('baby-lullaby-timer'),status=$('baby-lullaby-status'),count=$('baby-lullaby-count');
const l=()=>root.SLBabyLullabyLocales[document.documentElement.lang]||root.SLBabyLullabyLocales.en;
const display=(el,value)=>{if(el.textContent!==value)el.textContent=value;};
const btn=(id,label,symbol)=>{const el=$(id);el.textContent=symbol+' '+label;el.setAttribute('aria-label',label);};
let lastState='';
function reflect(p){
 const w=l(),sec=Math.ceil(p.left/1000),digits=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
 display(count,digits);track.value=String(p.index);volume.value=String(p.volume);$('baby-lullaby-volume-out').textContent=p.volume+'%';timer.value=String(p.minutes);
 $('baby-lullaby-play').disabled=p.state==='playing'||p.pending;$('baby-lullaby-pause').disabled=p.state!=='playing'&&!p.pending;$('baby-lullaby-stop').disabled=p.state==='stopped'&&!p.pending;
 const value=p.pending?'…':p.state==='error'?w[11]:w[{ready:12,playing:13,paused:14,stopped:15}[p.state]||12];if(value!==lastState){display(status,value);lastState=value;}
}
const p=new Player({onchange:reflect});
function localize(){const w=l();btn('baby-lullaby-toggle',w[0],'☾');display($('baby-lullaby-title'),w[0]);display($('baby-lullaby-track-label'),w[1]);btn('baby-lullaby-play',w[2],'▶');btn('baby-lullaby-pause',w[3],'Ⅱ');btn('baby-lullaby-stop',w[4],'■');btn('baby-lullaby-prev',w[5],'‹');btn('baby-lullaby-next',w[6],'›');display($('baby-lullaby-volume-label'),w[7]);display($('baby-lullaby-timer-label'),w[8]);display($('baby-lullaby-note'),w[10]);track.replaceChildren(...w.slice(16).map((name,i)=>{const el=document.createElement('option');el.value=String(i);el.textContent=String(i+1).padStart(2,'0')+' · '+name;return el;}));timer.replaceChildren(...MINUTES.map(n=>{const el=document.createElement('option');el.value=String(n);el.textContent=n+' '+w[9];return el;}));reflect(p);}
toggle.addEventListener('click',()=>{const open=panel.hidden;panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(open){$('baby-lullaby-track').focus({preventScroll:true});panel.scrollIntoView({block:'nearest',behavior:'auto'});}else p.stop();});
$('baby-lullaby-play').addEventListener('click',()=>p.play());$('baby-lullaby-pause').addEventListener('click',()=>p.pause());$('baby-lullaby-stop').addEventListener('click',()=>p.stop());$('baby-lullaby-prev').addEventListener('click',()=>p.select(p.index-1));$('baby-lullaby-next').addEventListener('click',()=>p.select(p.index+1));track.addEventListener('change',()=>p.select(Number(track.value)));volume.addEventListener('input',()=>p.setVolume(volume.value));timer.addEventListener('change',()=>p.setTimer(timer.value));
document.addEventListener('visibilitychange',()=>p.tick());root.addEventListener('pagehide',()=>p.dispose());new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});localize();
})(typeof window!=='undefined'?window:globalThis);
