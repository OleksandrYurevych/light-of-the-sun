const labels={
  "en": [
    "Multiplication table",
    "Back to tables"
  ],
  "uk": [
    "Таблиця множення",
    "До таблиць"
  ],
  "ru": [
    "Таблица умножения",
    "К таблицам"
  ],
  "pl": [
    "Tabliczka mnożenia",
    "Wróć do tabel"
  ],
  "de": [
    "Einmaleins",
    "Zurück zu Tabellen"
  ],
  "fr": [
    "Table de multiplication",
    "Retour aux tableaux"
  ],
  "es": [
    "Tabla de multiplicar",
    "Volver a tablas"
  ],
  "it": [
    "Tavola pitagorica",
    "Torna alle tabelle"
  ],
  "pt": [
    "Tabuada",
    "Voltar às tabelas"
  ],
  "nl": [
    "Tafel van vermenigvuldiging",
    "Terug naar tabellen"
  ],
  "ro": [
    "Tabla înmulțirii",
    "Înapoi la tabele"
  ],
  "cs": [
    "Násobilka",
    "Zpět k tabulkám"
  ],
  "sk": [
    "Násobilka",
    "Späť k tabuľkám"
  ],
  "hu": [
    "Szorzótábla",
    "Vissza a táblázatokhoz"
  ],
  "bg": [
    "Таблица за умножение",
    "Към таблиците"
  ],
  "sr": [
    "Tablica množenja",
    "Nazad na tabele"
  ],
  "hr": [
    "Tablica množenja",
    "Natrag na tablice"
  ],
  "sl": [
    "Poštevanka",
    "Nazaj k tabelam"
  ],
  "el": [
    "Πίνακας πολλαπλασιασμού",
    "Πίσω στους πίνακες"
  ],
  "tr": [
    "Çarpım tablosu",
    "Tablolara dön"
  ],
  "sv": [
    "Multiplikationstabell",
    "Tillbaka till tabeller"
  ],
  "no": [
    "Multiplikasjonstabell",
    "Tilbake til tabeller"
  ],
  "da": [
    "Gangetabel",
    "Tilbage til tabeller"
  ],
  "fi": [
    "Kertotaulu",
    "Takaisin taulukoihin"
  ],
  "et": [
    "Korrutustabel",
    "Tagasi tabelitesse"
  ],
  "lv": [
    "Reizināšanas tabula",
    "Atpakaļ uz tabulām"
  ],
  "lt": [
    "Daugybos lentelė",
    "Atgal į lenteles"
  ],
  "ka": [
    "გამრავლების ტაბულა",
    "ცხრილებთან დაბრუნება"
  ],
  "hy": [
    "Բազմապատկման աղյուսակ",
    "Վերադառնալ աղյուսակներին"
  ],
  "az": [
    "Vurma cədvəli",
    "Cədvəllərə qayıt"
  ],
  "kk": [
    "Көбейту кестесі",
    "Кестелерге оралу"
  ],
  "zh": [
    "乘法表",
    "返回表格"
  ],
  "ja": [
    "掛け算表",
    "表に戻る"
  ],
  "ko": [
    "곱셈표",
    "표로 돌아가기"
  ],
  "ar": [
    "جدول الضرب",
    "العودة إلى الجداول"
  ],
  "hi": [
    "गुणा तालिका",
    "सारणियों पर लौटें"
  ],
  "id": [
    "Tabel perkalian",
    "Kembali ke tabel"
  ],
  "vi": [
    "Bảng cửu chương",
    "Quay lại các bảng"
  ],
  "th": [
    "ตารางสูตรคูณ",
    "กลับไปยังตาราง"
  ],
  "ms": [
    "Jadual sifir",
    "Kembali ke jadual"
  ]
};
const css=`
.mt-view[hidden]{display:none!important}
.mt-view{min-width:0;width:100%;max-width:780px;margin:8px auto 0;text-align:start;scroll-margin-top:8px}
.mt-head{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap}
.mt-head h2{font-size:clamp(16px,3vw,22px)!important;line-height:1.2}
.mt-back,.mt-range button{border:1px solid #a48652;border-radius:20px;background:#201a28;color:#f4c66d;font:inherit;padding:5px 10px;line-height:1.3;cursor:pointer}
.mt-range{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin:7px 0 6px;direction:ltr}
.mt-range button[aria-pressed=true]{background:#604b28;color:#fff1ce;border-color:#f4c66d;box-shadow:0 0 8px #f4c66d35}
.mt-equation{display:flex;justify-content:center;align-items:center;gap:clamp(8px,3vw,20px);direction:ltr;padding:5px 8px;margin:6px 0 8px;border:1px solid #ad8544;border-radius:12px;background:radial-gradient(ellipse at top,#3b2e36,#191522);color:#f8dfa1;font-size:clamp(20px,4vw,30px);line-height:1.15;font-weight:800;font-variant-numeric:tabular-nums;min-height:42px}
.mt-equation .mt-result{color:#fff3cd;text-shadow:0 0 14px #f4c66d66}
.mt-scroll{overflow:auto;max-width:100%;direction:ltr;padding:1px 1px 3px;scrollbar-color:#b08b4d #18141f;overscroll-behavior-inline:contain}
.mt-table{--mt-row:clamp(23px,calc((100vh - 175px) / (var(--mt-size) + 1) - 3px),40px);border-spacing:3px;width:100%;min-width:0;table-layout:fixed;font-variant-numeric:tabular-nums;text-align:center;color:#fff1db}@supports(height:100dvh){.mt-table{--mt-row:clamp(23px,calc((100dvh - 175px) / (var(--mt-size) + 1) - 3px),40px)}}
.mt-table th,.mt-table td{padding:0;vertical-align:middle}
.mt-table th{border-radius:6px;background:#3d3025;color:#f4c66d;font-size:clamp(11px,1.7vw,15px);font-weight:750;height:var(--mt-row)}
.mt-table th.mt-axis{background:#72532d;color:#fff3cd;box-shadow:inset 0 0 0 1px #f4c66d}
.mt-table th:first-child{position:sticky;left:0;z-index:2}
.mt-cell{display:grid;place-items:center;width:100%;height:var(--mt-row);min-height:0;padding:0;border:1px solid hsl(var(--hue) 34% 43%);border-radius:6px;background:hsl(var(--hue) 28% 22%);color:#fff1db;font:700 clamp(11px,1.8vw,16px)/1.05 system-ui,sans-serif;cursor:pointer;transition:background .12s,box-shadow .12s}
.mt-cell.mt-cross{background:hsl(var(--hue) 40% 34%);border-color:#c6a96b}
.mt-cell.mt-square{box-shadow:inset 0 0 0 1px #e1b95c66}
.mt-cell.mt-current{background:#72532d;color:#fff9ea;border:2px solid #ffdc8a;box-shadow:0 0 12px #f4c66d66}
.mt-cell:focus-visible,.mt-back:focus-visible,.mt-range button:focus-visible{outline:2px solid #ffe2a0;outline-offset:1px}
main.mt-wide{width:min(100%,900px);padding-inline:clamp(6px,1.5vw,20px)}
main.mt-wide section{padding:12px clamp(6px,1.5vw,18px)}
main.mt-wide #education-tables{padding:clamp(5px,1vw,12px);margin-top:8px}main.mt-wide #education-tables-title{display:none}main.mt-wide .education-modes{margin-bottom:8px}main.mt-wide .education-mode .medallion{width:48px;height:48px;font-size:25px}main.mt-wide #heading{font-size:clamp(20px,3vw,27px);margin:4px 0}main.mt-wide .language-panel{margin-top:7px;padding:5px;gap:5px} @media(max-width:480px){.mt-table{border-spacing:1px}.mt-table th,.mt-cell{border-radius:4px;font-size:clamp(10px,2.9vw,13px)}.mt-cell.mt-current{border-width:1px}.mt-head{gap:4px}.mt-back,.mt-range button{font-size:12px}.mt-equation{min-height:36px}}
@media(prefers-reduced-motion:reduce){.mt-cell{transition:none}}
`;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
export function mountMultiplicationTable(select){
 const root=document.getElementById('education-tables'),cards=document.getElementById('pt-cards'),card=document.getElementById('mt-card'),view=document.getElementById('mt-view');if(!root||!cards||!card||!view)return;
 const style=make('style');style.textContent=css;document.head.append(style);
 let size=10,chosen=[2,2],opened=false;let matrix=[],rowHeads=[],colHeads=[];
 const head=make('div','mt-head'),title=make('h2'),back=make('button','mt-back');back.type='button';head.append(title,back);
 const range=make('div','mt-range'),equation=make('div','mt-equation'),scroll=make('div','mt-scroll'),table=make('table','mt-table');equation.setAttribute('aria-live','polite');scroll.append(table);view.append(head,range,equation,scroll);
 const rangeButtons=[10,12].map(n=>{const b=make('button',null,'1–'+n);b.type='button';b.onclick=()=>{size=n;chosen=chosen.map(v=>Math.min(v,size));build()};range.append(b);return b});
 function paint(a,b,announce=false){for(const [i,j,cell] of matrix){cell.classList.toggle('mt-cross',i===a||j===b);cell.classList.toggle('mt-current',i===a&&j===b);cell.setAttribute('aria-pressed',String(i===chosen[0]&&j===chosen[1]))}rowHeads.forEach((h,i)=>h.classList.toggle('mt-axis',i+1===a));colHeads.forEach((h,i)=>h.classList.toggle('mt-axis',i+1===b));const label=a+' × '+b+' = '+(a*b);if(equation.dataset.expression!==label){equation.dataset.expression=label;equation.replaceChildren(make('span',null,a),make('span',null,'×'),make('span',null,b),make('span',null,'='),make('span','mt-result',a*b))}}
 function build(){matrix=[];rowHeads=[];colHeads=[];table.replaceChildren();table.style.setProperty('--mt-size',size);const thead=make('thead'),tr=make('tr');tr.append(make('th',null,'×'));for(let j=1;j<=size;j++){const h=make('th',null,j);h.scope='col';colHeads.push(h);tr.append(h)}thead.append(tr);table.append(thead);const body=make('tbody');for(let i=1;i<=size;i++){const r=make('tr'),h=make('th',null,i);h.scope='row';rowHeads.push(h);r.append(h);for(let j=1;j<=size;j++){const td=make('td'),b=make('button','mt-cell',i*j);b.type='button';b.style.setProperty('--hue',String(210-(i+j-2)*7));b.classList.toggle('mt-square',i===j);b.setAttribute('aria-label',i+' × '+j+' = '+i*j);b.title=i+' × '+j+' = '+i*j;b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')paint(i,j)});b.addEventListener('focus',()=>paint(i,j));b.addEventListener('click',()=>{chosen=[i,j];paint(i,j,true)});b.addEventListener('keydown',e=>{const step={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e.key];if(!step)return;e.preventDefault();const a=Math.max(1,Math.min(size,i+step[0])),c=Math.max(1,Math.min(size,j+step[1]));matrix[(a-1)*size+c-1]?.[2].focus()});td.append(b);r.append(td);matrix.push([i,j,b])}body.append(r)}table.append(body);rangeButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String([10,12][i]===size)));paint(...chosen)}
 table.addEventListener('pointerleave',()=>paint(...chosen));table.addEventListener('focusout',e=>{if(!table.contains(e.relatedTarget))paint(...chosen)});
 function render(){const [name,returnLabel]=labels[select.value]||labels.en;title.textContent=name;card.querySelector('strong').textContent=name;back.textContent='← '+returnLabel;table.setAttribute('aria-label',name);range.setAttribute('aria-label',name+' 1–10 / 1–12')}
 function layout(){document.querySelector('main').classList.toggle('mt-wide',opened&&!root.hidden)}
 function open(){opened=true;cards.hidden=true;view.hidden=false;layout();render();back.focus({preventScroll:true});requestAnimationFrame(()=>view.scrollIntoView({block:'start',behavior:'instant'}))}
 function close(){opened=false;view.hidden=true;cards.hidden=false;layout();card.focus({preventScroll:true})}
 card.addEventListener('click',open);back.addEventListener('click',close);select.addEventListener('change',render);document.getElementById('mode-science').addEventListener('click',layout);document.getElementById('mode-tables').addEventListener('click',layout);build();render();if(location.hash==='#multiplication-table')open();else layout();
}
