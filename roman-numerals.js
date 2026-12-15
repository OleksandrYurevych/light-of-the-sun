
const css=`
.roman-view[hidden]{display:none!important}
.roman-view{min-width:0;margin-top:16px;text-align:start;color:#f8efd9}
main.roman-wide{width:min(100%,1120px);padding-inline:clamp(10px,2vw,28px)}
main.roman-wide section{padding-inline:clamp(10px,3vw,30px)}
main.roman-wide #education-tables{padding:clamp(10px,2vw,22px)}
.roman-head,.roman-search{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.roman-head h2{font-size:clamp(20px,4vw,30px)!important;color:#f4c66d}
.roman-filter,.roman-back{border:1px solid #9c7c45;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:8px 13px;cursor:pointer}
.roman-filter[aria-pressed=true]{background:#604a2b;border-color:#f5ca73;color:#fff1cb}
.roman-filters{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}
.roman-search input{flex:1;min-width:min(180px,100%);padding:10px 12px;font:inherit;color:#f8efd9;border:1px solid #9c7c45;border-radius:12px;background:#16131f}
.roman-search input::placeholder{color:#c5b49a}
.roman-count,.roman-note{font-size:13px;color:#d5c4a6;line-height:1.55}
.roman-group{margin:18px 0;border:1px solid #80663f;border-radius:13px;background:#191622;overflow:hidden}
.roman-group h3{margin:0;padding:13px;color:var(--roman-color);font-size:17px;text-align:start}
.roman-scroll{overflow-x:auto;padding:0 8px 8px}
.roman-table{width:100%;border-collapse:separate;border-spacing:0 4px;table-layout:fixed}
.roman-table th{font-size:12px;color:#c8b693;text-align:start;padding:6px 10px}
.roman-table th:first-child{width:24%}
.roman-table td{background:#272132;padding:11px 10px;vertical-align:middle;border-block:1px solid #403548;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.roman-table td:first-child{border-inline-start:1px solid #403548;border-start-start-radius:8px;border-end-start-radius:8px;font-weight:650;color:#fff0c9}
.roman-table td:last-child{border-inline-end:1px solid #403548;border-start-end-radius:8px;border-end-end-radius:8px}
.roman-table tr:hover td{background:#352a38;border-color:#8b7149}
.roman-bubble{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 4px;margin-inline-end:7px;border:1px solid var(--roman-color);border-radius:9px;color:var(--roman-color);direction:ltr;unicode-bidi:isolate}
.roman-mobile-label{display:none}
.roman-source{display:inline-block;margin:4px 0;color:#e8bd69;font-size:13px}
.roman-back:focus-visible,.roman-filter:focus-visible,.roman-search input:focus-visible{outline:2px solid #ffe1a0;outline-offset:2px}
@media(max-width:600px){.roman-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.roman-table tr{display:block;margin:7px 0;border:1px solid #403548;border-radius:9px;background:#272132}.roman-table td{display:block;border:0!important;padding:7px 10px;background:transparent!important}.roman-mobile-label{display:block;font-size:11px;color:#c8b693;font-weight:600;margin-bottom:2px}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};




const pairs=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
export function toRoman(n){if(!Number.isInteger(n)||n<1||n>3999)return null;let s='';for(const [v,r] of pairs){while(n>=v){s+=r;n-=v}}return s}
export function fromRoman(input){const s=String(input).trim().normalize('NFKC').toUpperCase();if(!/^[IVXLCDM]{1,15}$/.test(s))return null;const v={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};let n=0;for(let i=0;i<s.length;i++)n+=v[s[i]]<(v[s[i+1]]||0)?-v[s[i]]:v[s[i]];return toRoman(n)===s?n:null}
function decimal(s){s=String(s).trim().normalize('NFKC').replace(/[٠-٩۰-۹०-९๐-๙]/g,c=>String(c.charCodeAt(0)-([0x660,0x6f0,0x966,0xe50].find(x=>c.charCodeAt(0)>=x&&c.charCodeAt(0)<x+10))));return /^\d{1,4}$/.test(s)&&toRoman(Number(s))?Number(s):null}
export async function mountRomanNumerals(select){
 const r=await fetch(new URL('roman-numerals-locales.json',import.meta.url));if(!r.ok)throw Error('roman-numerals-locales.json');const locales=await r.json();
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('roman-card'),view=document.getElementById('roman-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css+
 '.roman-symbols{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:7px;padding:12px}.roman-symbol{display:grid;gap:4px;text-align:center;background:#272132;border:1px solid #80663f;border-radius:10px;padding:10px 3px;color:#d5c4a6}.roman-symbol b{font-size:26px;color:#f4c66d}.roman-ltr{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}.roman-converter{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px}.roman-converter label{display:grid;gap:6px;min-width:0;color:#e8d4ac;font-size:13px}.roman-converter input,.roman-pages select{min-width:0;width:100%;box-sizing:border-box;border:1px solid #9c7c45;border-radius:10px;background:#16131f;color:#fff0c9;padding:12px;font:inherit}.roman-converter input{font-size:20px;text-transform:uppercase}.roman-converter input[aria-invalid=true]{border-color:#e49191}.roman-error{grid-column:1/-1;color:#e9a4a4;min-height:18px;margin:0;font-size:12px}.roman-rules{padding-inline-start:30px;padding-inline-end:14px;line-height:1.7;color:#e8ddc7;font-size:14px}.roman-rules li{margin-bottom:8px}.roman-note{padding:0 13px}.roman-pages{display:flex;align-items:center;justify-content:center;gap:8px;padding:8px;flex-wrap:wrap}.roman-pages select{width:auto;max-width:100%}.roman-pages button:disabled{opacity:.35;cursor:default}.roman-numbers{display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:6px;padding:10px}.roman-num{border:1px solid #514452;border-radius:7px;background:#272132;text-align:center;display:grid;gap:4px;padding:8px 4px;color:#f4c66d;cursor:pointer;font:inherit}.roman-num span{font-size:12px;color:#c8b693}.roman-num b{font-size:14px;overflow-wrap:anywhere}.roman-num[aria-pressed=true]{border-color:#f4c66d;background:#604a2b}@media(max-width:520px){.roman-symbols{grid-template-columns:repeat(4,minmax(0,1fr))}.roman-converter{grid-template-columns:1fr}.roman-numbers{grid-template-columns:repeat(3,minmax(0,1fr))}}';document.head.append(style);
 let lang=select.value,opened=false,page=0,active=2026,invalid=null;
 const get=()=>locales[lang]||locales.en;
 const head=make('div','roman-head'),title=make('h2'),back=make('button','roman-back');back.type='button';head.append(title,back);
 function section(){const s=make('section','roman-group');s.style.setProperty('--roman-color','#e8bd69');const h=make('h3');s.append(h);return [s,h]}
 const [syms,symsTitle]=section(),symbols=make('div','roman-symbols');for(const [n,s] of [[1,'I'],[5,'V'],[10,'X'],[50,'L'],[100,'C'],[500,'D'],[1000,'M']]){const tile=make('div','roman-symbol roman-ltr');tile.append(make('b',null,s),make('span',null,String(n)));symbols.append(tile)}syms.append(symbols);
 const [conv,convTitle]=section(),fields=make('div','roman-converter'),la=make('label'),lr=make('label'),ta=make('span'),tr=make('span'),a=make('input','roman-ltr'),b=make('input','roman-ltr'),err=make('p','roman-error');a.type='text';a.inputMode='numeric';a.maxLength=12;b.type='text';b.maxLength=24;b.autocapitalize='characters';b.spellcheck=false;for(const e of [a,b]){e.dir='ltr';e.autocomplete='off'}err.setAttribute('aria-live','polite');la.append(ta,a);lr.append(tr,b);fields.append(la,lr,err);conv.append(fields);
 const [rule,ruleTitle]=section(),list=make('ol','roman-rules'),note=make('p','roman-note'),source=make('a','roman-source','Oxford Classical Dictionary · Roman numbers');source.href='https://academic.oup.com/edited-volume/61673/chapter-abstract/548071223';source.target='_blank';source.rel='noopener noreferrer';rule.append(list,note,source);
 const [tab,tabTitle]=section(),nav=make('div','roman-pages'),prev=make('button','roman-back','‹'),next=make('button','roman-back','›'),ranges=make('select','roman-ltr'),nums=make('div','roman-numbers roman-ltr');prev.type=next.type='button';for(let i=0;i<40;i++){const opt=make('option',null,(i*100+1)+'–'+Math.min(3999,(i+1)*100));opt.value=String(i);ranges.append(opt)}nav.append(prev,ranges,next);tab.append(nav,nums);view.append(head,syms,conv,rule,tab);
 function showError(which){invalid=which;a.setAttribute('aria-invalid',String(which==='a'));b.setAttribute('aria-invalid',String(which==='b'));err.textContent=which?get().invalid:''}
 function selectNumber(n,follow=false){active=n;a.value=String(n);b.value=toRoman(n);showError(null);if(follow)page=Math.floor((n-1)/100);renderTable()}
 function renderTable(){ranges.value=String(page);prev.disabled=page===0;next.disabled=page===39;nums.replaceChildren();for(let n=page*100+1;n<=Math.min(3999,(page+1)*100);n++){const el=make('button','roman-num');el.type='button';el.setAttribute('aria-pressed',String(active===n));el.append(make('span',null,String(n)),make('b',null,toRoman(n)));el.onclick=()=>selectNumber(n);nums.append(el)}}
 function onInput(which){const field=which==='a'?a:b,other=which==='a'?b:a,n=which==='a'?decimal(field.value):fromRoman(field.value);if(n===null){other.value='';active=null;showError(field.value.trim()?which:null);renderTable();return}active=n;other.value=which==='a'?toRoman(n):String(n);page=Math.floor((n-1)/100);showError(null);renderTable()}
 a.addEventListener('input',()=>onInput('a'));b.addEventListener('input',()=>onInput('b'));prev.addEventListener('click',()=>{page=Math.max(0,page-1);renderTable()});next.addEventListener('click',()=>{page=Math.min(39,page+1);renderTable()});ranges.addEventListener('change',()=>{page=Number(ranges.value);renderTable()});
 function render(){lang=select.value;const t=get();title.textContent=t.title;card.querySelector('strong').textContent=t.title;card.querySelector('small').textContent='1–3999';back.textContent='← '+t.back;symsTitle.textContent=t.symbols;convTitle.textContent=t.converter;ta.textContent=t.arabic;tr.textContent=t.roman;a.placeholder='2026';b.placeholder='MMXXVI';ruleTitle.textContent=t.rules;tabTitle.textContent=t.table+' · 1–3999';ranges.setAttribute('aria-label',t.table);prev.setAttribute('aria-label',t.table+' ‹');next.setAttribute('aria-label',t.table+' ›');list.replaceChildren(...['add','subtract','repeat','order'].map(k=>make('li',null,t[k])));note.textContent=t.history;showError(invalid);renderTable()}
 function layout(){document.querySelector('main').classList.toggle('roman-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true})}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);a.value='2026';b.value=toRoman(2026);render();if(location.hash==='#roman-numerals')open();else layout();
}
