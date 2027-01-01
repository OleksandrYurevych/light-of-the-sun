/* Original Light of the Sun instrumental compositions. No sampled or external audio. */
(function(root){
'use strict';
const S=[
{bpm:58,key:60,scale:[0,2,4,5,7,9,11],meter:4,voice:'silk',bars:[
[[2,1.5],[4,.5],[3,1],[1,1]],[[0,1],[2,1],[4,2]],[[3,1],[5,.5],[4,.5],[2,2]],[[1,1.5],[3,.5],[2,1],[0,1]],[[4,1],[6,1],[5,2]],[[3,1.5],[2,.5],[0,2]],[[1,1],[4,1],[2,1],[1,1]],[[0,2],[2,.75],[0,1.25]]],chords:[0,5,3,0,4,3,4,0]},
{bpm:62,key:62,scale:[0,2,4,5,7,9,11],meter:3,voice:'chime',bars:[
[[4,.75],[2,.75],[5,1.5]],[[3,1],[1,1],[2,1]],[[4,1.5],[6,.5],[5,1]],[[2,1],[0,2]],[[5,.5],[6,.5],[4,1],[3,1]],[[2,1.5],[4,1.5]],[[1,1],[3,1],[2,1]],[[0,2.5],[-99,.5]]],chords:[0,3,5,0,3,5,4,0]},
{bpm:55,key:57,scale:[0,2,3,5,7,8,10],meter:4,voice:'felt',bars:[
[[0,1],[3,1],[4,2]],[[5,1.5],[3,.5],[1,2]],[[2,1],[4,1],[6,1],[5,1]],[[4,1.5],[2,1.5],[0,1]],[[3,1],[5,1],[7,2]],[[6,1],[4,1],[2,2]],[[1,1.5],[3,.5],[2,1],[1,1]],[[0,3],[-99,1]]],chords:[0,3,5,0,3,5,4,0]},
{bpm:64,key:65,scale:[0,2,4,5,7,9,11],meter:4,voice:'silk',bars:[
[[0,.5],[2,1.5],[5,1],[4,1]],[[3,1],[4,.5],[2,.5],[0,2]],[[2,2],[3,1],[6,1]],[[5,1],[3,1],[2,2]],[[4,1.5],[7,.5],[6,1],[4,1]],[[5,1],[3,2],[1,1]],[[2,.5],[1,.5],[3,1],[2,1],[1,1]],[[0,2],[-99,2]]],chords:[0,5,3,4,0,3,4,0]},
{bpm:60,key:60,scale:[0,2,4,5,7,9,11],meter:3,voice:'felt',bars:[
[[2,1],[5,.5],[3,1.5]],[[4,1.5],[1,.5],[2,1]],[[0,1],[3,1],[5,1]],[[6,1],[4,.5],[2,1.5]],[[3,1.5],[5,1.5]],[[4,1],[2,2]],[[1,.5],[4,1.5],[2,1]],[[0,2],[-99,1]]],chords:[5,0,3,4,3,0,4,0]},
{bpm:53,key:59,scale:[0,2,4,5,7,9,11],meter:4,voice:'chime',bars:[
[[0,2],[4,1],[2,1]],[[1,.5],[3,.5],[5,2],[4,1]],[[5,1],[6,.5],[4,.5],[2,2]],[[3,2],[1,1],[0,1]],[[2,1],[4,1],[7,2]],[[6,1.5],[4,.5],[5,2]],[[3,1],[2,2],[1,1]],[[0,2.5],[-99,1.5]]],chords:[0,3,5,0,0,5,4,0]},
{bpm:57,key:62,scale:[0,2,3,5,7,9,10],meter:3,voice:'silk',bars:[
[[1,1],[4,2]],[[2,.75],[3,.75],[5,1.5]],[[4,1],[6,1],[2,1]],[[0,1.5],[1,.5],[3,1]],[[5,1],[7,1],[6,1]],[[4,1.5],[3,1.5]],[[2,1],[4,1],[1,1]],[[0,2.25],[-99,.75]]],chords:[0,3,5,0,3,5,4,0]},
{bpm:65,key:60,scale:[0,2,4,5,7,9,11],meter:4,voice:'felt',bars:[
[[5,1],[2,1.5],[4,1.5]],[[3,.5],[2,.5],[0,1],[1,2]],[[2,1],[4,1],[5,1],[3,1]],[[1,1],[0,3]],[[4,.75],[6,.75],[5,1.5],[3,1]],[[2,2],[4,1],[2,1]],[[1,1],[3,1],[2,2]],[[0,3],[-99,1]]],chords:[5,3,0,0,4,5,4,0]},
{bpm:59,key:64,scale:[0,2,3,5,7,8,10],meter:4,voice:'chime',bars:[
[[3,1.5],[5,.5],[4,2]],[[2,2],[1,1],[0,1]],[[1,1],[4,1.5],[3,1.5]],[[2,.5],[3,.5],[0,3]],[[4,1],[5,1],[7,2]],[[6,2],[5,1],[3,1]],[[4,1],[2,1],[1,2]],[[0,3],[-99,1]]],chords:[0,5,3,0,3,5,4,0]},
{bpm:56,key:60,scale:[0,2,4,5,7,9,11],meter:3,voice:'silk',bars:[
[[3,1],[5,1],[2,1]],[[0,1.5],[4,1.5]],[[1,1],[3,.5],[5,1.5]],[[4,.5],[2,.5],[3,2]],[[2,1],[6,2]],[[5,1],[4,2]],[[3,1],[1,1],[2,1]],[[0,2.5],[-99,.5]]],chords:[3,0,5,0,5,3,4,0]}
];
const frequency=(s,degree,octave=0)=>440*Math.pow(2,(s.key+s.scale[((degree%7)+7)%7]+12*(Math.floor(degree/7)+octave)-69)/12);
function render(index,rate=22050){
 const s=S[index];if(!s)throw new RangeError('score');
 const total=s.bars.length*s.meter*60/s.bpm+.7,len=Math.ceil(total*rate),out=new Float32Array(len),beat=60/s.bpm;
 function tone(note,at,dur,level,voice,octave=0){
  if(note===-99)return;const hz=frequency(s,note,octave),start=Math.floor(at*rate),tail=.28,frames=Math.ceil((dur+tail)*rate),attack=voice==='chime'?.055:.12;
  for(let i=0;i<frames&&start+i<len;i++){
   const t=i/rate,release=Math.max(0,Math.min(1,(dur+tail-t)/tail)),env=Math.min(1,t/attack)*release*release*Math.exp(-t/(voice==='chime'?1.4:3.5));
   const p=2*Math.PI*hz*t;let wave=Math.sin(p);if(voice==='chime')wave=.88*wave+.08*Math.sin(2*p)+.04*Math.sin(3*p);else if(voice==='felt')wave=.9*wave+.08*Math.sin(p*2)+.02*Math.sin(p*3);
   out[start+i]+=wave*env*level;
  }
 }
 let time=.18;
 for(let b=0;b<s.bars.length;b++){
  const chord=s.chords[b],start=time;
  tone(chord,start,s.meter*beat-.22,.055,'silk',-2);
  tone(chord+2,start+.3*beat,s.meter*beat*.60,.035,'silk',-1);
  tone(chord+4,start+beat,s.meter*beat*.5,.034,'felt',-1);
  for(const [n,d] of s.bars[b]){tone(n,time,d*beat*.86,.14,s.voice);time+=d*beat;}
 }
 // The loop boundary begins and ends at zero; normalized to bounded headroom.
 let peak=0;for(let i=0;i<len;i++)peak=Math.max(peak,Math.abs(out[i]));const factor=Math.min(1,.27/(peak||1));
 for(let i=0;i<len;i++){const edge=Math.min(1,i/(rate*.15),(len-1-i)/(rate*.35));out[i]*=factor*edge;}
 return {samples:out,rate,duration:len/rate,peak:peak*factor};
}
root.SLBabyLullabyScores=Object.freeze({scores:S,render});
})(typeof window!=='undefined'?window:globalThis);
