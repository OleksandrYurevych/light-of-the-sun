
const css=`
.morse-view[hidden]{display:none!important}
.morse-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.morse-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.morse-wide section{padding-inline:clamp(10px,3vw,30px)}
main.morse-wide #education-tables{padding:clamp(10px,2vw,22px)}
.morse-head,.morse-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.morse-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.morse-filter,.morse-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.morse-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.morse-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.morse-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.morse-search input::placeholder{color:#c5b49a}
.morse-count,.morse-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.morse-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.morse-group h3{margin:0;padding:13px;color:var(--morse-color);font-size:17px;text-align:start}
.morse-scroll{overflow-x:auto;padding:0 8px 8px}
.morse-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.morse-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.morse-table th:first-child{width:24%}
.morse-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.morse-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.morse-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.morse-table tr:hover td{background:#352a38;border-color:#8b7149}
.morse-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--morse-color);border-radius:9px;color:var(--morse-color);direction:ltr;unicode-bidi:isolate}
.morse-mobile-label{display:none}
.morse-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.morse-back:focus-visible,.morse-filter:focus-visible,.morse-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.morse-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.morse-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.morse-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.morse-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};





export const letters=Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ").map((c,i)=>[c,".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..".split(" ")[i]]));letters["É"]="..-..";
export const digits=Object.fromEntries(Array.from("0123456789").map((c,i)=>[c,"----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----.".split(" ")[i]]));
export const punctuation={".":".-.-.-",",":"--..--","?":"..--..","/":"-..-.",":":"---...","'":".----.","-":"-....-","(":"-.--.",")":"-.--.-",'"':".-..-.","=":"-...-","+":".-.-.","@":".--.-."};
export const signals=[["SOS","...---...","sos"],["KA","-.-.-","start"],["AR",".-.-.","end"],["AS",".-...","wait"],["HH","........","error"],["SN","...-.","understood"]];
const map={...letters,...digits,...punctuation},reverse=Object.fromEntries(Object.entries(map).map(([a,b])=>[b,a]));
for(const [s,c] of signals)if(!reverse[c])reverse[c]="<"+s+">";
const normCode=s=>String(s).trim().replace(/[·•]/g,'.').replace(/[—–−]/g,'-').replace(/\s*\/\s*/g,' / ');
export function encode(input){const s=String(input).normalize('NFC').toUpperCase().trim();if(s.length>500)return null;if(!s)return '';const tokens=s.match(/<[^>]*>|\s+|./gu)||[],out=[];for(const t of tokens){if(/^\s+$/.test(t)){if(out.length&&out[out.length-1]!=='/')out.push('/');continue}const c=t.startsWith('<')?signals.find(r=>'<'+r[0]+'>'===t)?.[1]:map[t];if(!c)return null;out.push(c)}return out.join(' ')}
export function decode(input){const s=normCode(input);if(!s)return '';if(s.length>4500)return null;const tokens=s.split(/\s+/),out=[];for(const t of tokens){if(t==='/'){if(!out.length||out[out.length-1]===' ')return null;out.push(' ')}else if(reverse[t])out.push(reverse[t]);else return null}return out[out.length-1]===' '?null:out.join('')}
export function timeline(input,wpm=15){const s=normCode(input);if(!s||decode(s)===null||!Number.isFinite(wpm)||wpm<5||wpm>30)return null;const unit=1.2/wpm,tones=[];let pos=0;const words=s.split(' / ');for(const [wi,w] of words.entries()){const codes=w.split(/\s+/);for(const [ci,code] of codes.entries()){for(const [i,ch] of Array.from(code).entries()){const duration=(ch==='.'?1:3)*unit;tones.push([pos,duration]);pos+=duration;if(i<code.length-1)pos+=unit}if(ci<codes.length-1)pos+=3*unit}if(wi<words.length-1)pos+=7*unit}return {tones,duration:pos}}
export async function mountMorse(select){
 const r=await fetch(new URL('morse-locales.json',import.meta.url));if(!r.ok)throw Error('morse-locales');const locales=await r.json();
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('morse-card'),view=document.getElementById('morse-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+
 '.morse-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:7px;padding:10px}.morse-tile{border:1px solid #80663f;border-radius:9px;background:#272132;color:#f4c66d;display:grid;gap:5px;text-align:center;padding:9px 4px;cursor:pointer;font:inherit;min-width:0}.morse-tile b{font-size:19px}.morse-pattern{font:600 17px monospace;letter-spacing:2px;direction:ltr;unicode-bidi:isolate;white-space:nowrap;color:#fff0c9}.morse-tile small{color:#d5c4a6;font-size:11px;overflow-wrap:anywhere}.morse-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px}.morse-fields label{display:grid;gap:7px;color:#e8d4ac;min-width:0}.morse-fields textarea{width:100%;box-sizing:border-box;min-height:95px;resize:vertical;border:1px solid #80663f;border-radius:8px;background:#16131f;color:#fff0c9;font:16px monospace;padding:10px;direction:ltr}.morse-fields textarea[aria-invalid=true]{border-color:#e88e8e}.morse-controls{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:0 12px 12px}.morse-controls label{display:grid;gap:4px;flex:1;min-width:160px;color:#e8d4ac;font-size:13px}.morse-controls input{accent-color:#e8bd69;width:100%}.morse-message{min-height:18px;margin:0 12px 8px;color:#e9a4a4;font-size:13px}.morse-timing{padding:4px 12px 12px;display:grid;gap:7px}.morse-time-row{display:grid;grid-template-columns:minmax(0,1fr) 140px 26px;align-items:center;gap:8px;font-size:13px}.morse-time-bar{height:12px;border-radius:3px;background:#3b3245}.morse-time-bar span{display:block;height:100%;border-radius:3px;background:#e8bd69}.morse-time-bar.pause span{background:#9a8eac}.morse-source{margin:8px 0}.morse-tile:focus-visible{outline:2px solid #ffe1a0}@media(max-width:560px){.morse-fields{grid-template-columns:1fr}.morse-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.morse-time-row{grid-template-columns:minmax(0,1fr) 84px 20px}.morse-pattern{font-size:15px;letter-spacing:1px}}';document.head.append(style);
 let lang=select.value,opened=false,ctx=null,osc=null,playing=false,serial=0,invalid=null;
 const get=()=>locales[lang]||locales.en;
 const head=make('div','morse-head'),title=make('h2'),back=make('button','morse-back');back.type='button';head.append(title,back);
 function section(){const s=make('div','morse-group');s.style.setProperty('--morse-color','#e8bd69');const h=make('h3');s.append(h);return [s,h]}
 const [conv,convTitle]=section(),fields=make('div','morse-fields'),la=make('label'),lb=make('label'),ta=make('span'),tb=make('span'),a=make('textarea'),b=make('textarea'),msg=make('p','morse-message');a.maxLength=500;b.maxLength=4500;a.value='SUNLIGHT';b.value=encode(a.value);a.spellcheck=false;b.spellcheck=false;la.append(ta,a);lb.append(tb,b);fields.append(la,lb);msg.setAttribute('aria-live','polite');
 const controls=make('div','morse-controls'),play=make('button','morse-back'),stop=make('button','morse-back'),speedLabel=make('label'),speedText=make('span'),speed=make('input');play.type=stop.type='button';speed.type='range';speed.min='5';speed.max='30';speed.step='1';speed.value='15';speedLabel.append(speedText,speed);controls.append(play,stop,speedLabel);conv.append(fields,msg,controls);
 const sections=[['letters',Object.entries(letters)],['digits',Object.entries(digits)],['punctuation',Object.entries(punctuation)],['signals',signals]].map(([k,items])=>{const [s,h]=section(),grid=make('div','morse-grid');s.append(grid);return {k,items,s,h,grid}});
 const [time,timeTitle]=section(),timeRows=make('div','morse-timing');time.append(timeRows);
 const source=make('a','morse-source','ITU-R M.1677-1 · International Morse code');source.href='https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en';source.target='_blank';source.rel='noopener noreferrer';
 view.append(head,conv,...sections.map(x=>x.s),time,source);
 function updateControls(){play.disabled=playing||!!invalid||!b.value.trim();stop.disabled=!playing;speedText.textContent=get().speed+' · '+speed.value}
 function stopAudio(){serial++;playing=false;if(osc){try{osc.stop()}catch{}osc=null}updateControls()}
 async function playCode(code){stopAudio();const seq=timeline(code,Number(speed.value));if(!seq)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC){msg.textContent=get().invalid;return}const id=++serial;playing=true;updateControls();try{ctx=ctx||new AC();await ctx.resume();if(id!==serial)return;const start=ctx.currentTime+.04,o=ctx.createOscillator(),g=ctx.createGain();osc=o;o.type='sine';o.frequency.value=650;g.gain.setValueAtTime(0,start);o.connect(g);g.connect(ctx.destination);for(const [p,d] of seq.tones){const t=start+p;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.005);g.gain.setValueAtTime(.12,t+d-.005);g.gain.linearRampToValueAtTime(0,t+d)}o.onended=()=>{o.disconnect();g.disconnect();if(id===serial){osc=null;playing=false;updateControls()}};o.start(start);o.stop(start+seq.duration+.01)}catch(e){if(id===serial){playing=false;osc=null;updateControls();msg.textContent=get().invalid}}}
 function setError(which){invalid=which;a.setAttribute('aria-invalid',String(which==='a'));b.setAttribute('aria-invalid',String(which==='b'));msg.textContent=which?get().invalid:'';updateControls()}
 function input(which){stopAudio();const v=which==='a'?encode(a.value):decode(b.value);if(v===null){(which==='a'?b:a).value='';setError(which)}else{(which==='a'?b:a).value=v;setError(null)}}
 a.addEventListener('input',()=>input('a'));b.addEventListener('input',()=>input('b'));play.addEventListener('click',()=>playCode(b.value));stop.addEventListener('click',stopAudio);speed.addEventListener('input',()=>{stopAudio();updateControls()});
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent='50 · 6';back.textContent='← '+t.back;convTitle.textContent=t.converter;ta.textContent=t.text;tb.textContent=t.code;play.textContent='▶ '+t.play;stop.textContent='■ '+t.stop;
 for(const {k,items,h,grid} of sections){h.textContent=t[k]+' · '+items.length;grid.replaceChildren();for(const [label,code,meaning] of items){const tile=make('button','morse-tile');tile.type='button';tile.setAttribute('aria-label',label+' '+code+(meaning?' '+t[meaning]:''));tile.append(make('b',null,label),make('span','morse-pattern',code.replaceAll('.','·').replaceAll('-','−')));if(meaning)tile.append(make('small',null,t[meaning]));tile.onclick=()=>playCode(code);grid.append(tile)}}
 timeTitle.textContent=t.timing;timeRows.replaceChildren();for(const [k,n,pause] of [['dot',1,false],['dash',3,false],['gapinside',1,true],['gapletter',3,true],['gapword',7,true]]){const row=make('div','morse-time-row'),bar=make('div','morse-time-bar'+(pause?' pause':'')),fill=make('span');fill.style.width=(100*n/7)+'%';bar.append(fill);row.append(make('span',null,t[k]),bar,make('b',null,String(n)));timeRows.append(row)}setError(invalid)}
 function layout(){document.querySelector('main').classList.toggle('morse-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){stopAudio();opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',()=>{stopAudio();layout()});document.getElementById('mode-tables').addEventListener('click',layout);render();if(location.hash==='#morse-code')open();else layout()
}
