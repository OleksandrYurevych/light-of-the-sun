/* International draughts board UI; independent mount lifecycle. */
(function(root){
'use strict';
const words={
en:['International draughts · 10×10','Your turn','Choose a capture','Computer thinking…','You win!','Computer wins','Draw','New game','White','Black','King','Maximum capture required; men capture both ways; kings fly.'],
uk:['Міжнародні шашки · 10×10','Ваш хід','Оберіть взяття','Комп’ютер думає…','Ви перемогли!','Комп’ютер переміг','Нічия','Нова гра','Білі','Чорні','Дамка','Обов’язково беріть найбільшу кількість фігур; шашки б’ють у двох напрямках, дамки рухаються на відстань.'],
ru:['Международные шашки · 10×10','Ваш ход','Выберите взятие','Компьютер думает…','Вы победили!','Компьютер победил','Ничья','Новая игра','Белые','Чёрные','Дамка','Обязательно максимальное взятие; шашки бьют в обе стороны, дамки ходят на расстояние.'],
pl:['Warcaby międzynarodowe · 10×10','Twój ruch','Wybierz bicie','Komputer myśli…','Wygrywasz!','Komputer wygrywa','Remis','Nowa gra','Białe','Czarne','Damka','Obowiązuje maksymalne bicie; pionki biją w obu kierunkach, damki poruszają się daleko.'],
de:['Internationales Dame · 10×10','Du bist dran','Schlagzug wählen','Computer denkt…','Du gewinnst!','Computer gewinnt','Remis','Neues Spiel','Weiß','Schwarz','Dame','Maximales Schlagen ist Pflicht; Steine schlagen vor- und rückwärts, Damen ziehen weit.'],
fr:['Dames internationales · 10×10','À vous de jouer','Choisissez une prise','L’ordinateur réfléchit…','Vous gagnez !','L’ordinateur gagne','Match nul','Nouvelle partie','Blancs','Noirs','Dame','Prise maximale obligatoire ; pions dans les deux sens, dames à longue portée.'],
es:['Damas internacionales · 10×10','Tu turno','Elige una captura','La computadora piensa…','¡Has ganado!','Gana la computadora','Empate','Nueva partida','Blancas','Negras','Dama','Captura máxima obligatoria; peones capturan en ambos sentidos y damas a distancia.'],
it:['Dama internazionale · 10×10','Tocca a te','Scegli una presa','Il computer pensa…','Hai vinto!','Vince il computer','Patta','Nuova partita','Bianchi','Neri','Dama','Presa massima obbligatoria; le pedine catturano nei due sensi, le dame a distanza.'],
pt:['Damas internacionais · 10×10','A sua vez','Escolha uma captura','O computador está a pensar…','Ganhou!','O computador ganhou','Empate','Novo jogo','Brancas','Pretas','Dama','Captura máxima obrigatória; peças capturam nos dois sentidos e damas à distância.'],
ro:['Dame internaționale · 10×10','Rândul tău','Alege o captură','Calculatorul gândește…','Ai câștigat!','Calculatorul câștigă','Remiză','Joc nou','Albe','Negre','Damă','Captura maximă este obligatorie; pionii capturează în ambele sensuri, damele la distanță.'],
tr:['Uluslararası dama · 10×10','Sıra sende','Taş almayı seç','Bilgisayar düşünüyor…','Kazandın!','Bilgisayar kazandı','Berabere','Yeni oyun','Beyaz','Siyah','Dama','En fazla taş alma zorunlu; taşlar iki yönde alır, damalar uzağa gider.'],
ar:['الداما الدولية · 10×10','دورك','اختر الأسر','الحاسوب يفكر…','فزت!','فاز الحاسوب','تعادل','لعبة جديدة','أبيض','أسود','ملك','الأسر الأقصى إلزامي؛ القطع تأسر في الاتجاهين والملوك تتحرك لمسافات طويلة.'],
he:['דמקה בינלאומית · 10×10','תורך','בחר לכידה','המחשב חושב…','ניצחת!','המחשב ניצח','תיקו','משחק חדש','לבן','שחור','מלך','חובה ללכוד מספר מרבי של כלים; חיילים לוכדים בשני הכיוונים ומלכים למרחק.'],
zh:['国际跳棋 · 10×10','轮到你','选择吃子','电脑思考中…','你赢了！','电脑获胜','和棋','新游戏','白方','黑方','王棋','必须最多吃子；普通棋子双向吃子，王棋可远距离移动。'],
ja:['国際ドラフツ · 10×10','あなたの手番','取り方を選択','コンピューター思考中…','あなたの勝ち！','コンピューターの勝ち','引き分け','新しいゲーム','白','黒','キング','最大数の駒を取ることが必須。通常駒は前後に取り、キングは遠くまで動けます。'],
ko:['국제 체커 · 10×10','내 차례','잡을 수를 선택','컴퓨터 생각 중…','당신의 승리!','컴퓨터 승리','무승부','새 게임','백','흑','킹','최대 포획 필수, 일반 말은 양방향 포획, 킹은 장거리 이동.'],
hi:['अंतरराष्ट्रीय ड्राफ्ट्स · 10×10','आपकी बारी','मार चुनें','कंप्यूटर सोच रहा है…','आप जीत गए!','कंप्यूटर जीता','ड्रॉ','नया खेल','सफ़ेद','काला','राजा','अधिकतम मोहरों को मारना अनिवार्य; साधारण मोहरे दोनों दिशाओं में मारते हैं, राजा दूर चलता है।'],
bn:['আন্তর্জাতিক ড্রাফটস · 10×10','আপনার চাল','গুটি ধরার চাল বাছুন','কম্পিউটার ভাবছে…','আপনি জিতেছেন!','কম্পিউটার জিতেছে','ড্র','নতুন খেলা','সাদা','কালো','রাজা','সর্বাধিক গুটি ধরা বাধ্যতামূলক; সাধারণ গুটি দুই দিকে ধরে, রাজা দূরে চলে।'],
ur:['بین الاقوامی ڈرافٹس · 10×10','آپ کی باری','مہرہ مارنے کی چال چنیں','کمپیوٹر سوچ رہا ہے…','آپ جیت گئے!','کمپیوٹر جیت گیا','برابر','نیا کھیل','سفید','سیاہ','بادشاہ','زیادہ سے زیادہ مہرے مارنا لازم ہے؛ عام مہرے دونوں طرف مارتے ہیں، بادشاہ دور تک چلتا ہے۔'],
id:['Draughts internasional · 10×10','Giliran Anda','Pilih tangkapan','Komputer berpikir…','Anda menang!','Komputer menang','Seri','Gim baru','Putih','Hitam','Raja','Wajib menangkap paling banyak; bidak menangkap dua arah, raja bergerak jauh.'],
vi:['Cờ đam quốc tế · 10×10','Lượt của bạn','Chọn nước bắt quân','Máy đang suy nghĩ…','Bạn thắng!','Máy thắng','Hòa','Ván mới','Trắng','Đen','Vua','Phải bắt nhiều quân nhất; quân thường bắt hai chiều, vua di chuyển xa.'],
th:['หมากฮอสสากล · 10×10','ตาคุณ','เลือกการกิน','คอมพิวเตอร์กำลังคิด…','คุณชนะ!','คอมพิวเตอร์ชนะ','เสมอ','เกมใหม่','ขาว','ดำ','ฮอส','ต้องกินให้มากที่สุด หมากธรรมดากินได้ทั้งสองทิศ ฮอสเดินได้ไกล'],
ka:['საერთაშორისო შაში · 10×10','თქვენი სვლაა','აირჩიეთ აღება','კომპიუტერი ფიქრობს…','თქვენ გაიმარჯვეთ!','კომპიუტერმა გაიმარჯვა','ფრე','ახალი თამაში','თეთრი','შავი','დამკა','სავალდებულოა მაქსიმალური აღება; ჩვეულებრივი ქვები ორივე მიმართულებით იღებენ, დამკა შორს მოძრაობს.'],
hy:['Միջազգային շաշկի · 10×10','Ձեր հերթն է','Ընտրեք խփելը','Համակարգիչը մտածում է…','Դուք հաղթեցիք։','Համակարգիչը հաղթեց','Ոչ ոքի','Նոր խաղ','Սպիտակ','Սև','Դամկա','Պարտադիր է խփել առավելագույն խաղաքարեր․ սովորականները խփում են երկու ուղղությամբ, դամկան հեռու է շարժվում։'],
nl:['Internationaal dammen · 10×10','Jouw beurt','Kies een slag','Computer denkt…','Je wint!','Computer wint','Gelijkspel','Nieuw spel','Wit','Zwart','Dam','Meerslag verplicht; schijven slaan beide kanten op, dammen bewegen ver.'],
sv:['Internationellt damspel · 10×10','Din tur','Välj ett slag','Datorn tänker…','Du vinner!','Datorn vinner','Remi','Nytt spel','Vit','Svart','Dam','Maximalt slag krävs; brickor slår åt båda håll, kungar går långt.'],
no:['Internasjonalt damspill · 10×10','Din tur','Velg et slag','Datamaskinen tenker…','Du vinner!','Datamaskinen vinner','Remis','Nytt spill','Hvit','Svart','Konge','Flest mulig brikker må slås; brikker slår begge veier, konger går langt.'],
da:['Internationalt damspil · 10×10','Din tur','Vælg et slag','Computeren tænker…','Du vinder!','Computeren vinder','Remis','Nyt spil','Hvid','Sort','Dame','Flest mulige brikker skal slås; brikker slår begge veje, damer flytter langt.'],
fi:['Kansainvälinen tammi · 10×10','Sinun vuorosi','Valitse lyönti','Tietokone miettii…','Voitit!','Tietokone voitti','Tasapeli','Uusi peli','Valkoinen','Musta','Kuningas','Enimmäislyönti on pakollinen; nappulat lyövät molempiin suuntiin, kuningas liikkuu kauas.'],
cs:['Mezinárodní dáma · 10×10','Jste na tahu','Zvolte braní','Počítač přemýšlí…','Vyhráli jste!','Počítač vyhrál','Remíza','Nová hra','Bílá','Černá','Dáma','Povinné je maximální braní; kameny berou v obou směrech, dámy na dálku.'],
sk:['Medzinárodná dáma · 10×10','Ste na ťahu','Vyberte branie','Počítač premýšľa…','Vyhrali ste!','Počítač vyhral','Remíza','Nová hra','Biela','Čierna','Dáma','Povinné je maximálne branie; kamene berú v oboch smeroch, dámy na diaľku.'],
hu:['Nemzetközi dáma · 10×10','Te jössz','Válassz ütést','A számítógép gondolkodik…','Nyertél!','A számítógép nyert','Döntetlen','Új játék','Fehér','Fekete','Dáma','A legtöbb bábu ütése kötelező; a bábuk mindkét irányba ütnek, a dámák messzire lépnek.'],
el:['Διεθνής ντάμα · 10×10','Η σειρά σου','Επίλεξε σύλληψη','Ο υπολογιστής σκέφτεται…','Κέρδισες!','Κέρδισε ο υπολογιστής','Ισοπαλία','Νέο παιχνίδι','Λευκά','Μαύρα','Ντάμα','Υποχρεωτική η μέγιστη σύλληψη· τα πιόνια συλλαμβάνουν και προς τις δύο κατευθύνσεις, οι ντάμες κινούνται μακριά.'],
bg:['Международна дама · 10×10','Ваш ред','Изберете вземане','Компютърът мисли…','Победихте!','Компютърът победи','Равенство','Нова игра','Бели','Черни','Дама','Задължително е максималното вземане; пуловете вземат в двете посоки, дамите се движат надалеч.'],
sr:['Међународна дама · 10×10','Ваш потез','Изаберите узимање','Рачунар размишља…','Победили сте!','Рачунар је победио','Нерешено','Нова игра','Бели','Црни','Дама','Обавезно је максимално узимање; пешаци узимају у оба смера, даме се крећу далеко.'],
hr:['Međunarodna dama · 10×10','Vaš potez','Odaberite uzimanje','Računalo razmišlja…','Pobijedili ste!','Računalo je pobijedilo','Remi','Nova igra','Bijeli','Crni','Dama','Obvezno je maksimalno uzimanje; figure uzimaju u oba smjera, dame se kreću daleko.'],
fa:['دام بین‌المللی · 10×10','نوبت شماست','گرفتن مهره را انتخاب کنید','رایانه فکر می‌کند…','شما بردید!','رایانه برد','مساوی','بازی جدید','سفید','سیاه','شاه','گرفتن بیشترین مهره الزامی است؛ مهره‌ها در دو جهت می‌گیرند و شاه از دور حرکت می‌کند.'],
fil:['Internasyonal na dama · 10×10','Ikaw ang susunod','Piliing kumuha','Nag-iisip ang computer…','Nanalo ka!','Nanalo ang computer','Tabla','Bagong laro','Puti','Itim','Dama','Sapilitan ang pinakamaraming kuha; parehong direksiyon ang pagkuha ng piyesa at malayo ang galaw ng dama.'],
sw:['Dama ya kimataifa · 10×10','Zamu yako','Chagua kukamata','Kompyuta inafikiria…','Umeshinda!','Kompyuta imeshinda','Sare','Mchezo mpya','Nyeupe','Nyeusi','Mfalme','Lazima ukamate vipande vingi zaidi; vipande hukamata pande zote mbili, wafalme husogea mbali.'],
kk:['Халықаралық дойбы · 10×10','Сіздің жүрісіңіз','Алу жүрісін таңдаңыз','Компьютер ойлануда…','Сіз жеңдіңіз!','Компьютер жеңді','Тең ойын','Жаңа ойын','Ақ','Қара','Би','Ең көп тасты алу міндетті; тастар екі бағытта алады, би алыс жүреді.'],
az:['Beynəlxalq dama · 10×10','Sizin növbəniz','Vurma seçin','Kompüter düşünür…','Qalib gəldiniz!','Kompüter qalib gəldi','Heç-heçə','Yeni oyun','Ağ','Qara','Dama','Maksimum daş vurmaq məcburidir; daşlar hər iki istiqamətdə vurur, dama uzağa gedir.']
};
const tokenLabels={"en":"Checker|Empty","uk":"Шашка|Порожньо","ru":"Шашка|Пусто","ka":"ქვა|ცარიელი","ar":"قطعة|فارغ","hy":"Խաղաքար|Դատարկ","pl":"Pionek|Puste","ro":"Piesă|Liber","de":"Spielstein|Leer","fr":"Pion|Vide","es":"Ficha|Vacía","it":"Pedina|Vuoto","pt":"Peça|Vazio","nl":"Schijf|Leeg","sv":"Bricka|Tom","no":"Brikke|Tom","da":"Brik|Tom","fi":"Nappula|Tyhjä","cs":"Kámen|Prázdné","sk":"Kameň|Prázdne","hu":"Korong|Üres","bg":"Пул|Празно","el":"Πούλι|Κενό","tr":"Pul|Boş","he":"כלי|ריק","fa":"مهره|خالی","az":"Daş|Boş","kk":"Тас|Бос","zh":"棋子|空位","ja":"駒|空き","ko":"말|빈 칸","hi":"गोटी|खाली","bn":"গুটি|খালি","ur":"مہرہ|خالی","id":"Bidak|Kosong","vi":"Quân|Trống","th":"หมาก|ว่าง","fil":"Piyesa|Walang piyesa","sw":"Kete|Tupu","sr":"Figura|Prazno"};
const css='.sun-draughts{max-width:660px;margin:auto;color:#fff3ce}.sun-draughts h3{text-align:center;margin:.3rem 0}.sun-draughts__top{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap;margin:.6rem 0}.sun-draughts__top button{border:1px solid #c4a66a;background:#332b22;color:#fff3ce;border-radius:8px;padding:.6rem .8rem;cursor:pointer}.sun-draughts__board{direction:ltr;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));border:clamp(5px,1vw,12px) ridge #c09a59;border-radius:8px;overflow:hidden;position:relative;box-shadow:0 8px 26px #0008;aspect-ratio:1}.sun-draughts__cell{position:relative;display:grid;place-items:center;padding:0;border:0;min-width:0;aspect-ratio:1;background:#dfbb7a;cursor:default}.sun-draughts__cell.dark{background:#644022;cursor:pointer}.sun-draughts__cell.selected{box-shadow:inset 0 0 0 3px #ffff9a}.sun-draughts__cell:focus-visible{z-index:2;outline:3px solid white;outline-offset:-3px}.sun-draughts__piece{position:absolute;inset:12%;border-radius:50%;display:grid;place-items:center;box-sizing:border-box;border:clamp(2px,.45vw,5px) double #76552f;background:radial-gradient(circle at 35% 25%,#fff5d8,#c8a16b 75%);box-shadow:0 3px 4px #0008;color:#503411;font-size:clamp(.75rem,3vw,1.8rem);font-weight:bold;pointer-events:none}.sun-draughts__piece.black{border-color:#a17a42;background:radial-gradient(circle at 35% 25%,#795638,#261910 76%);color:#fbe5a6}.sun-draughts__piece.taken{opacity:.3}.sun-draughts__rules{font-size:.89rem;line-height:1.4;opacity:.9;margin:.6rem 0}.sun-draughts__counts{font-variant-numeric:tabular-nums;font-size:.9rem}';
/* Versioned, replay-validated local save. The engine alone determines the result/history. */
const SAVE_VERSION=1,MAX_JOURNAL=25000,MAX_SAVE_BYTES=2000000;
function snapshotKey(options){return 'sl-board-game:v1:checkers:'+(options.difficulty==='easy'?'easy':'strong');}
const pathOK=p=>Array.isArray(p)&&p.length>=1&&p.length<=21&&p.every(i=>Number.isInteger(i)&&i>=0&&i<100&&((Math.floor(i/10)+i%10)&1)===1);
function samePath(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}
function replaySnapshot(E,raw){
 if(typeof raw!=='string'||raw.length>MAX_SAVE_BYTES)return null;
 try{
  const saved=JSON.parse(raw);
  if(!saved||saved.v!==SAVE_VERSION||saved.variant!=='international-10x10'||!Array.isArray(saved.paths)||saved.paths.length>MAX_JOURNAL||!Array.isArray(saved.selection))return null;
  let state=E.initial(),paths=[];
  for(const path of saved.paths){if(!pathOK(path)||path.length<2)return null;const move=E.legalMoves(state).find(m=>samePath(m.path,path));if(!move)return null;state=E.apply(state,move);paths.push(path.slice());}
  const selection=saved.selection;
  if(selection.length){if(state.turn!=='white'||E.status(state).over||!pathOK(selection)||!E.legalMoves(state).some(m=>selection.length<m.path.length&&selection.every((v,i)=>m.path[i]===v)))return null;}
  return {state,paths,selection:selection.slice()};
 }catch(_){return null;}
}
function snapshotText(paths,selection){return JSON.stringify({v:SAVE_VERSION,variant:'international-10x10',paths,selection});}

function mount(container,options={}){
 const E=root.SunDraughts;if(!E)throw Error('Draughts engine missing');
 const lang=String(options.language||'en').toLowerCase().split('-')[0],w=words[lang==='tl'?'fil':lang==='nb'?'no':lang]||words.en,spoken=(tokenLabels[lang==='tl'?'fil':lang==='nb'?'no':lang]||tokenLabels.en).split('|');
 const wrap=document.createElement('section');wrap.className='sun-draughts';const style=document.createElement('style');style.textContent=css;wrap.append(style);
 const title=document.createElement('h3');title.textContent=w[0];wrap.append(title);
 const top=document.createElement('div');top.className='sun-draughts__top';
 const msg=document.createElement('div');msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');const resetBtn=document.createElement('button');resetBtn.type='button';resetBtn.textContent=w[7];top.append(msg,resetBtn);wrap.append(top);
 const board=document.createElement('div');board.className='sun-draughts__board';board.setAttribute('role','group');board.setAttribute('aria-label',w[0]);wrap.append(board);
 const counts=document.createElement('div');counts.className='sun-draughts__counts';wrap.append(counts);const rules=document.createElement('p');rules.className='sun-draughts__rules';rules.textContent=w[11];wrap.append(rules);container.append(wrap);
 const saveKey=snapshotKey(options);let saved=null;
 try{const raw=root.localStorage.getItem(saveKey);if(raw!==null){saved=replaySnapshot(E,raw);if(!saved)root.localStorage.removeItem(saveKey);}}catch(_){}
 let state=saved?.state||E.initial(),journal=saved?.paths||[],selection=saved?.selection||[],busy=false,version=0,dead=false,controller=null,focusCell=selection[selection.length-1]??61;
 function persist(){try{root.localStorage.setItem(saveKey,snapshotText(journal,selection));}catch(_){}}
 const cells=Array.from({length:100},(_,i)=>{
 const el=document.createElement('button');el.type='button';el.className='sun-draughts__cell'+((Math.floor(i/10)+i%10)%2?' dark':'');el.tabIndex=i===focusCell?0:-1;el.dataset.cellIndex=String(i);el.disabled=!el.classList.contains('dark');el.addEventListener('click',()=>{setFocus(i);click(i)});board.append(el);return el;});
 function setFocus(i,focus=false){if(!cells[i]||cells[i].disabled)return;cells[focusCell].tabIndex=-1;focusCell=i;cells[i].tabIndex=0;if(focus)cells[i].focus();}
 board.addEventListener('focusin',e=>{if(e.target.dataset.cellIndex!==undefined)setFocus(Number(e.target.dataset.cellIndex));});
 board.addEventListener('keydown',e=>{if(e.target.dataset.cellIndex===undefined)return;const i=Number(e.target.dataset.cellIndex),row=Math.floor(i/10),col=i%10;let r=row,c=col;
 switch(e.key){case 'ArrowLeft':c-=2;break;case 'ArrowRight':c+=2;break;case 'ArrowUp':r--;c+=col%2? -1:1;break;case 'ArrowDown':r++;c+=col%2? -1:1;break;case 'Home':r=e.ctrlKey?0:r;c=r%2?0:1;break;case 'End':r=e.ctrlKey?9:r;c=r%2?8:9;break;default:return;}
 e.preventDefault();if(r>=0&&r<10&&c>=0&&c<10)setFocus(r*10+c,true);});
 function setStatus(text){if(msg.textContent===text)return;msg.textContent=text;if(options.onStatus)options.onStatus(text);}
 function validPrefix(m){return selection.every((v,i)=>m.path[i]===v);}
 function render(b=state.board,taken=[]){
 cells.forEach((el,i)=>{
 el.classList.toggle('selected',selection[selection.length-1]===i);el.replaceChildren();
 const p=b[i];el.classList.toggle('bg-draggable',!!p&&p.toLowerCase()==='w'&&!busy&&state.turn==='white'&&!dead&&(selection.length<2||selection[0]===i));let label=String.fromCharCode(97+i%10)+(10-Math.floor(i/10));
 if(p){const d=document.createElement('span');d.className='sun-draughts__piece'+(p.toLowerCase()==='b'?' black':'')+(taken.includes(i)?' taken':'');const k=p===p.toUpperCase();d.textContent=k?'♛':'';el.append(d);label+=' · '+(p.toLowerCase()==='w'?w[8]:w[9])+' · '+(k?w[10]:spoken[0]);}else label+=' · '+spoken[1];
 if(i%10===0||Math.floor(i/10)===9){const c=document.createElement('small');c.className='bg-draught-coordinate';c.textContent=(i%10===0?String(10-Math.floor(i/10)):'')+(Math.floor(i/10)===9?String.fromCharCode(65+i%10):'');c.setAttribute('aria-hidden','true');el.append(c);}el.setAttribute('aria-label',label);el.setAttribute('aria-pressed',String(selection[selection.length-1]===i));
 });
 counts.textContent=w[8]+': '+b.filter(p=>p&&p.toLowerCase()==='w').length+'  •  '+w[9]+': '+b.filter(p=>p&&p.toLowerCase()==='b').length;
 }
 function update(){const st=E.status(state);if(st.over)setStatus(st.winner===null?w[6]:st.winner==='white'?w[4]:w[5]);else if(state.turn==='black')setStatus(w[3]);else setStatus(E.legalMoves(state)[0].captures.length?w[2]:w[1]);render();}
 function click(i){
 if(dead||busy||state.turn!=='white'||E.status(state).over)return;
 const moves=E.legalMoves(state);
 if(selection.length){
  const choices=moves.filter(m=>validPrefix(m)&&m.path[selection.length]===i);
  if(choices.length){selection.push(i);const full=choices.find(m=>m.path.length===selection.length);if(full){play(full,false);return;}persist();render();return;}
 }
 // A chosen capture prefix is compulsory: do not permit switching pieces or erasing it.
 if(selection.length>1)return;
 if(moves.some(m=>m.from===i)){selection=[i];persist();render();}
 else {selection=[];persist();render();}
 }
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 async function play(move,isBot){
 const token=version,before=state;let after;
 try{after=E.apply(before,move);}catch(_){busy=false;update();return;}
 // Commit the complete legal move before the first asynchronous animation frame.
 // A refresh can never replay an already-committed move, even mid-animation.
 state=after;journal.push(move.path.slice());selection=[];busy=true;persist();
 // Only a newly committed legal human victory is reported, never a replay or render.
 const result=E.status(state);if(!isBot&&result.over&&result.winner==='white'){try{options.onResult?.({winner:'human'});}catch(_){}}
 render(before.board);
 const reduced=root.matchMedia&&root.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const moveMs=isBot?780:240,pauseMs=isBot?70:45,stepMs=moveMs+pauseMs;
 if(isBot&&options.onBotMove){try{options.onBotMove({from:cells[move.from],to:cells[move.to],path:move.path.map(i=>cells[i]),duration:reduced?0:stepMs*(move.path.length-1),stepDuration:reduced?0:stepMs,moveDuration:reduced?0:moveMs});}catch(e){}}
 let visual=before.board.slice(),piece=visual[move.from],captured=[];
 for(let n=1;n<move.path.length;n++){
  if(dead||version!==token)return;
  const a=move.path[n-1],z=move.path[n],from=cells[a],to=cells[z],d=from.querySelector('.sun-draughts__piece');
  if(d&&d.animate&&!reduced){const ar=from.getBoundingClientRect(),zr=to.getBoundingClientRect();from.style.zIndex='3';const anim=d.animate([{transform:'translate(0,0)'},{transform:'translate('+(zr.left-ar.left)+'px,'+(zr.top-ar.top)+'px)'}],{duration:moveMs,easing:'ease-in-out',fill:'forwards'});try{await anim.finished;}catch(e){}from.style.zIndex='';}
  if(dead||version!==token)return;
  visual[a]=null;visual[z]=piece;if(move.captures[n-1]!=null)captured.push(move.captures[n-1]);render(visual,captured);if(!reduced)await sleep(pauseMs);
 }
 if(dead||version!==token)return;
 busy=false;update();
 if(!E.status(state).over&&state.turn==='black')bot();
 }
 async function bot(){
 const token=version;busy=true;setStatus(w[3]);render();controller=new AbortController();
 const difficulty=options.difficulty==='easy'?'easy':options.difficulty==='medium'?'medium':options.difficulty==='hard'?'hard':'expert';
 let move;
 try{move=await E.chooseMove(state,{difficulty,signal:controller.signal});}catch(e){move=E.legalMoves(state)[0];}
 if(dead||version!==token)return;
 if(move)await play(move,true);else{busy=false;update();}
 }
 const drag=root.SLBoardDrag?.(board,{source:e=>e.closest('.sun-draughts__cell.bg-draggable'),piece:b=>b.querySelector('.sun-draughts__piece'),select:b=>{const i=Number(b.dataset.cellIndex);if(selection.length>1&&selection[0]!==i)return;if(selection[0]!==i){selection=[];click(i)}},drop:e=>{const b=e?.closest('.sun-draughts__cell');if(b&&board.contains(b)&&!b.disabled&&selection.length)click(Number(b.dataset.cellIndex));else if(selection.length<2){selection=[];persist();render()}},cancel:()=>{if(dead)return;if(selection.length<2){selection=[];persist();render()}}});
 function reset(){drag?.cancel();version++;if(controller)controller.abort();state=E.initial();journal=[];busy=false;selection=[];try{root.localStorage.removeItem(saveKey)}catch(_){}try{options.onNewRound?.()}catch(_){}update();}
 resetBtn.addEventListener('click',reset);update();if(state.turn==='black'&&!E.status(state).over)void bot();
 return {reset,destroy(){dead=true;drag?.destroy();version++;if(controller)controller.abort();wrap.remove();}};
}
root.SLBoardGames=root.SLBoardGames||{};root.SLBoardGames.checkers={mount};
})(typeof window!=='undefined'?window:globalThis);
