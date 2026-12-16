import {locales} from './mental-arithmetic-locales.js?v=40-20261216-complementary-tens';
const css=`
.ma{margin:16px 0 3px;border:1px solid #a48652;border-radius:13px;background:#211b28;color:#f7ead1;text-align:start;overflow-wrap:anywhere}
.ma summary{cursor:pointer;color:#f4c66d;font-weight:700;padding:12px;list-style-position:inside}
.ma>summary{font-size:clamp(16px,3vw,21px);text-align:center}
.ma-body{padding:0 10px 12px;display:grid;gap:8px}
.ma-group{border:1px solid #80663f;border-radius:10px;background:#191521;min-width:0}
.ma-group>summary{font-size:16px}
.ma-lesson{padding:10px 12px;border-top:1px solid #80663f55;min-width:0}
.ma-lesson h3{color:#f4c66d;font-size:16px;margin:0 0 6px}
.ma-lesson p{margin:6px 0;font-size:14px;line-height:1.5;color:#e6d8bf}
.ma-math{direction:ltr;text-align:center;white-space:pre-line;font:600 clamp(13px,2.8vw,18px)/1.6 system-ui,sans-serif;background:#15121b;color:#fff0c3;border-radius:8px;padding:8px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.ma-practice{margin:10px 0 2px;border:1px solid #80663f70;border-radius:9px;padding:9px;background:#27202e}
.ma-controls{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.ma-controls button,.ma-controls input,.ma-practice button{font:inherit;color:#f4c66d;border:1px solid #a48652;border-radius:7px;background:#201a28;padding:7px 10px;max-width:100%;min-height:36px}
.ma-controls button,.ma-practice button{cursor:pointer}.ma-controls button:focus-visible,.ma-controls input:focus-visible{outline:2px solid #ffe2a0;outline-offset:2px}
.ma-controls input{flex:1 1 100px;min-width:0;color:#fff1db}.ma-controls button{flex:0 1 auto}
.ma-feedback{min-height:1.5em;margin:4px 0!important}.ma-good{color:#9de2a5!important}.ma-bad{color:#ffb1a8!important}
.ma-solution[hidden],.ma-abacus[hidden]{display:none!important}
.ma-abacus{display:flex;justify-content:center;gap:7px;direction:ltr;padding:6px;margin:6px auto;background:#21170f;border:1px solid #aa8549;border-radius:8px;max-width:270px}
.ma-rod{display:grid;grid-template-rows:45px 5px 100px;position:relative;width:40px;min-width:20px;background:linear-gradient(90deg,transparent calc(50% - 1px),#98764d calc(50% - 1px),#98764d calc(50% + 1px),transparent calc(50% + 1px))}
.ma-upper,.ma-lower{position:relative}.ma-beam{background:#b68e54;border-radius:2px;z-index:1}.ma-bead{position:absolute;left:8%;width:84%;height:15px;border-radius:45%;border:1px solid #a57b39;background:#65513c}.ma-bead.on{background:#efc56d;border-color:#ffe5a0}
.ma-sources{font-size:12px;text-align:center;padding:6px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap}.ma-sources a{color:#d7b77b}
@media(max-width:480px){.ma-body{padding:0 6px 8px}.ma-lesson{padding:8px}.ma-controls button,.ma-controls input{font-size:13px;padding:6px 8px}}
`;
const n=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pack=(question,answer,steps,beads=null)=>({question,answer,steps,beads});
const plus=(a,b)=>pack(a+' + '+b,a+b,[a+' + '+b+' = '+(a+b)]);
function soroban(v){return pack('?',v,[String(v).split('').map((d,i,a)=>{const x=Number(d);return '('+(x>=5?'5 + '+(x-5):x)+') × '+10**(a.length-i-1)}).join(' + '),String(v)],v)}
function complement(a,b,subtract=false,base=10){const answer=subtract?a-b:a+b,d=base-b;return pack(a+(subtract?' − ':' + ')+b,answer,[b+' = '+base+' − '+d,a+(subtract?' − ':' + ')+base+(subtract?' + ':' − ')+d+' = '+answer])}
function near100(a,b){const x=100-a,y=100-b,left=a-y,right=x*y;return pack(a+' × '+b,a*b,['100 − '+a+' = '+x+'; 100 − '+b+' = '+y,a+' − '+y+' = '+left,x+' × '+y+' = '+String(right).padStart(2,'0'),left+' × 100 + '+right+' = '+a*b])}
function square5(k){let a=k*10+5;return pack(a+'²',a*a,[k+' × '+(k+1)+' = '+k*(k+1),k*(k+1)+' × 100 + 25 = '+a*a])}
function times11(a){let digits=[0,...String(a).split('').map(Number),0],carry=0,out=[],steps=[];for(let i=digits.length-1;i>0;i--){const x=digits[i],y=digits[i-1],sum=x+y+carry;steps.push(x+' + '+y+(carry?' + '+carry:'')+' = '+sum+(sum>=10?' → '+sum%10+' ↑ '+Math.floor(sum/10):''));out.unshift(sum%10);carry=Math.floor(sum/10)}if(carry)out.unshift(carry);return pack(a+' × 11',a*11,[...steps,a+' × 11 = '+Number(out.join(''))])}
function splitAdd(a,b){let h=Math.floor(b/100)*100,t=Math.floor(b%100/10)*10,u=b%10;return pack(a+' + '+b,a+b,[b+' = '+h+' + '+t+' + '+u,a+' + '+h+' = '+(a+h),(a+h)+' + '+t+' = '+(a+h+t),(a+h+t)+' + '+u+' = '+(a+b)])}
function splitMul(a,b){const t=Math.floor(b/10)*10,u=b%10;return pack(a+' × '+b,a*b,[b+' = '+t+' + '+u,a+' × '+t+' = '+a*t,a+' × '+u+' = '+a*u,a*t+' + '+a*u+' = '+a*b])}
function splitDiv(d,q1,q2){const a=d*q1,b=d*q2;return pack((a+b)+' ÷ '+d,q1+q2,[(a+b)+' = '+a+' + '+b,a+' ÷ '+d+' = '+q1,b+' ÷ '+d+' = '+q2,q1+' + '+q2+' = '+(q1+q2)])}
function round(a,b,minus=false){const r=Math.ceil(b/100)*100,e=r-b;return pack(a+(minus?' − ':' + ')+b,minus?a-b:a+b,[b+' = '+r+' − '+e,a+(minus?' − ':' + ')+r+' = '+(minus?a-r:a+r),(minus?a-r:a+r)+(minus?' + ':' − ')+e+' = '+(minus?a-b:a+b)])}
function complementaryTens(a,b,c){const x=10*a+c,y=10*b+c,left=a*b+c,right=c*c;return pack(x+' × '+y,x*y,[a+' + '+b+' = 10',a+' × '+b+' + '+c+' = '+left,c+' × '+c+' = '+String(right).padStart(2,'0'),left+' × 100 + '+right+' = '+x*y,'('+10*a+' + '+c+') × ('+10*b+' + '+c+') = 100 × ('+a+' × '+b+' + '+c+') + '+c+'²'])}
export const lessons=[
 {group:0,symbol:'5 + 1',example:()=>soroban(27),generate:()=>soroban(n(10,999))},
 {group:0,symbol:'± 5 · ± 10',example:()=>complement(4,3,false,5),extra:()=>complement(12,7,true,10),generate:()=>{const base=n(0,1)?5:10,b=n(1,base-1),sub=!!n(0,1);return complement(sub?n(base,99):n(1,99),b,sub,base)}},
 {group:1,symbol:'× ≈ 100',example:()=>near100(98,97),generate:()=>near100(n(91,99),n(91,99))},
 {group:1,symbol:'…5²',example:()=>square5(8),generate:()=>square5(n(1,49))},
 {group:2,symbol:'× 11',example:()=>times11(497),generate:()=>times11(n(12,99999))},
 {group:3,symbol:'+',example:()=>splitAdd(4876,238),generate:()=>splitAdd(n(1000,99999),n(111,999))},
 {group:3,symbol:'×',example:()=>splitMul(47,23),generate:()=>splitMul(n(12,999),n(11,99))},
 {group:3,symbol:'÷',example:()=>splitDiv(8,100,17),generate:()=>splitDiv(n(2,19),n(2,9)*100,n(11,99))},
 {group:4,symbol:'+',example:()=>round(4786,299),generate:()=>round(n(1000,99999),n(2,99)*100-n(1,19))},
 {group:4,symbol:'−',example:()=>round(4786,299,true),generate:()=>{let b=n(2,99)*100-n(1,19);return round(b+n(100,99999),b,true)}},
 {group:1,symbol:'87 × 27 · a + b = 10',descriptionIndex:23,example:()=>complementaryTens(8,2,7),extra:()=>complementaryTens(7,3,2),generate:()=>{const a=n(1,9);return complementaryTens(a,10-a,n(0,9))}}
];
const make=(tag,cls='',text='')=>{const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=text;return e};
function beads(value){const frame=make('div','ma-abacus');frame.setAttribute('aria-hidden','true');for(const d of String(value)){const v=Number(d),rod=make('div','ma-rod'),up=make('div','ma-upper'),beam=make('div','ma-beam'),low=make('div','ma-lower');const b=make('span','ma-bead'+(v>=5?' on':''));b.style.top=v>=5?'30px':'3px';up.append(b);const units=v%5;for(let i=0;i<4;i++){const active=i<units,k=make('span','ma-bead'+(active?' on':''));k.style.top=(active?i*16:(i*16+35))+'px';low.append(k)}rod.append(up,beam,low);frame.append(rod)}return frame}
function worked(q){const wrap=make('div');if(q.beads!==null)wrap.append(beads(q.beads));wrap.append(make('div','ma-math',(q.beads===null?q.question+' = '+q.answer+'\n':'')+q.steps.join('\n')));return wrap}
export function mountMentalArithmetic(select,view){
 if(!view||view.querySelector('.ma'))return;
 const style=make('style');style.textContent=css;document.head.append(style);
 const root=make('details','ma'),title=make('summary'),body=make('div','ma-body');root.append(title,body);view.append(root);
 let language=select.value,dict=locales[language]||locales.en;const t=i=>dict[i];const groups=[],rows=[];
 for(let g=0;g<5;g++){const d=make('details','ma-group'),s=make('summary');d.append(s);body.append(d);groups.push(s);for(const [i,lesson] of lessons.entries()){if(lesson.group!==g)continue;const item=make('div','ma-lesson'),h=make('h3','',lesson.symbol),desc=make('p');item.append(h,desc,worked(lesson.example()));if(lesson.extra)item.append(worked(lesson.extra()));const practice=make('details','ma-practice'),prTitle=make('summary'),problem=make('div','ma-math'),ab=make('div'),form=make('form','ma-controls'),answer=make('input'),check=make('button'),next=make('button'),show=make('button'),feedback=make('p','ma-feedback'),solution=make('div','ma-math ma-solution');answer.type='text';answer.inputMode='numeric';answer.autocomplete='off';answer.maxLength=16;check.type='submit';next.type=show.type='button';feedback.setAttribute('role','status');form.append(answer,check,next,show);practice.append(prTitle,problem,ab,form,feedback,solution);item.append(practice);d.append(item);
 let q=null;function newQuestion(){q=lesson.generate();problem.textContent=q.beads===null?q.question+' = ?':'?';ab.replaceChildren();if(q.beads!==null){ab.append(beads(q.beads));ab.setAttribute('aria-hidden','true')}answer.value='';feedback.textContent='';feedback.className='ma-feedback';solution.hidden=true;solution.textContent=q.steps.join('\n')+'\n= '+q.answer}
 function newAnswer(){newQuestion();answer.focus()}
 form.addEventListener('submit',e=>{e.preventDefault();if(!q)return;const value=answer.value.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[०-९]/g,c=>String(c.charCodeAt(0)-2406)).replace(/[๐-๙]/g,c=>String(c.charCodeAt(0)-3664)).replace(/[０-９]/g,c=>String(c.charCodeAt(0)-65296)).replace(/[\s,]/g,'');const ok=/^-?\d+$/.test(value)&&Number(value)===q.answer;feedback.textContent=t(ok?20:21);feedback.className='ma-feedback '+(ok?'ma-good':'ma-bad')});
 next.addEventListener('click',newAnswer);show.addEventListener('click',()=>{if(q)solution.hidden=!solution.hidden});practice.addEventListener('toggle',()=>{if(practice.open&&!q)newQuestion()});
 rows.push({i,desc,prTitle,answer,check,next,show,feedback});
 }}
 const refs=make('div','ma-sources');for(const [label,url] of [['Soroban','https://sorobanlearn.space/en/articles/complements-friends-5-10'],['Trachtenberg','https://trachtenberg.app/multiply-by-11-trick'],['Nikhilam','https://vedatopper.com/vedic-maths-base-multiplication-nikhilam']]){const a=make('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}body.append(refs);
 function render(){language=select.value;dict=locales[language]||locales.en;root.dir=language==='ar'?'rtl':'ltr';title.textContent='🧠 '+t(0);groups.forEach((s,i)=>s.textContent=['🧮','✦','⚡','➗','±'][i]+' '+t(i+1));for(const r of rows){r.desc.textContent=t(lessons[r.i].descriptionIndex??(6+r.i));r.prTitle.textContent=t(16);r.check.textContent=t(17);r.next.textContent=t(18);r.show.textContent=t(19);r.answer.placeholder=t(22);r.answer.setAttribute('aria-label',t(22));r.feedback.textContent=''}}
 select.addEventListener('change',render);render();
}
