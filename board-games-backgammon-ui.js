/* Scoped, local-only board-game UI. */
(function(w){
'use strict';
const A=w.SLBackgammon;if(!A)return;
const words={
en:'Roll dice|New game|Your turn|Bot turn|Thinking…|You won!|Bot won|No legal move; turn passed.|Select a highlighted checker, then its destination.|Borne off|Bar|Opening roll|Choose die|Rules|Point',
uk:'Кинути кубики|Нова гра|Ваш хід|Хід бота|Обмірковує…|Ви перемогли!|Бот переміг|Немає дозволеного ходу; хід передано.|Оберіть підсвічену шашку, потім пункт призначення.|Знято|Бар|Початковий кидок|Оберіть кубик|Правила|Пункт',
ru:'Бросить кости|Новая игра|Ваш ход|Ход бота|Думает…|Вы победили!|Бот победил|Нет допустимого хода; ход передан.|Выберите подсвеченную шашку, затем пункт назначения.|Снято|Бар|Начальный бросок|Выберите кость|Правила|Пункт',
pl:'Rzuć kośćmi|Nowa gra|Twój ruch|Ruch bota|Myśli…|Wygrana!|Bot wygrał|Brak legalnego ruchu; kolejka oddana.|Wybierz podświetlony pionek, potem cel.|Zdjęte|Bar|Rzut początkowy|Wybierz kość|Zasady|Pole',
ka:'გააგორე კამათელი|ახალი თამაში|თქვენი სვლა|ბოტის სვლა|ფიქრობს…|თქვენ მოიგეთ!|ბოტმა მოიგო|სვლა არ არის; რიგი გადადის.|აირჩიეთ მონიშნული ქვა და შემდეგ დანიშნულების ადგილი.|მოხსნილი|ბარი|საწყისი გაგორება|აირჩიეთ კამათელი|წესები|პუნქტი',
hy:'Գցել զառերը|Նոր խաղ|Ձեր քայլը|Բոտի քայլը|Մտածում է…|Դուք հաղթեցիք։|Բոտը հաղթեց|Թույլատրելի քայլ չկա, հերթը փոխանցվեց։|Ընտրեք լուսավորված խաղաքարը, ապա նպատակակետը։|Հանված|Բար|Սկզբնական նետում|Ընտրել զառը|Կանոններ|Կետ',
ar:'ارمِ النرد|لعبة جديدة|دورك|دور الروبوت|يفكر…|لقد فزت!|فاز الروبوت|لا توجد حركة قانونية؛ انتقل الدور.|اختر القطعة المميزة ثم وجهتها.|المخرجة|الحاجز|رمية البداية|اختر النرد|القواعد|النقطة',
ro:'Aruncă zarurile|Joc nou|Rândul tău|Rândul botului|Se gândește…|Ai câștigat!|Botul a câștigat|Nicio mutare permisă; rândul a trecut.|Alege piesa evidențiată, apoi destinația.|Scoase|Bară|Aruncare inițială|Alege zarul|Reguli|Punct',
de:'Würfeln|Neues Spiel|Dein Zug|Bot am Zug|Denkt nach…|Du hast gewonnen!|Bot gewinnt|Kein legaler Zug; Zug abgegeben.|Markierten Stein, dann Zielfeld wählen.|Abgetragen|Bar|Eröffnungswurf|Würfel wählen|Regeln|Punkt',
fr:'Lancer les dés|Nouvelle partie|À vous|Tour du robot|Réflexion…|Vous avez gagné !|Le robot a gagné|Aucun coup légal ; tour passé.|Choisissez un pion surligné puis sa destination.|Sortis|Barre|Jet initial|Choisir le dé|Règles|Point',
es:'Tirar dados|Nueva partida|Tu turno|Turno del bot|Pensando…|¡Has ganado!|Ganó el bot|Sin jugada legal; turno cedido.|Elige una ficha resaltada y su destino.|Retiradas|Barra|Tirada inicial|Elige dado|Reglas|Punto',
it:'Lancia i dadi|Nuova partita|Tuo turno|Turno del bot|Sta pensando…|Hai vinto!|Il bot ha vinto|Nessuna mossa legale; turno passato.|Scegli una pedina evidenziata e la destinazione.|Uscite|Barra|Lancio iniziale|Scegli dado|Regole|Punto',
pt:'Lançar dados|Novo jogo|A tua vez|Vez do bot|A pensar…|Ganhaste!|O bot ganhou|Sem jogada legal; turno passado.|Escolhe uma peça destacada e o destino.|Retiradas|Barra|Lançamento inicial|Escolher dado|Regras|Ponto',
nl:'Dobbelstenen gooien|Nieuw spel|Jouw beurt|Bot aan zet|Denkt na…|Je hebt gewonnen!|Bot heeft gewonnen|Geen legale zet; beurt overgeslagen.|Kies een gemarkeerde schijf en bestemming.|Uitgespeeld|Bar|Openingsworp|Kies dobbelsteen|Regels|Punt',
sv:'Kasta tärningarna|Nytt spel|Din tur|Botens tur|Tänker…|Du vann!|Boten vann|Inget lagligt drag; turen går vidare.|Välj en markerad bricka och mål.|Utspelade|Bar|Öppningskast|Välj tärning|Regler|Punkt',
no:'Kast terningene|Nytt spill|Din tur|Botens tur|Tenker…|Du vant!|Boten vant|Ingen lovlige trekk; turen går videre.|Velg en markert brikke og målet.|Tatt av|Bar|Åpningskast|Velg terning|Regler|Punkt',
da:'Kast terningerne|Nyt spil|Din tur|Bottens tur|Tænker…|Du vandt!|Botten vandt|Intet lovligt træk; turen går videre.|Vælg en markeret brik og mål.|Taget ud|Bar|Åbningskast|Vælg terning|Regler|Punkt',
fi:'Heitä noppaa|Uusi peli|Sinun vuorosi|Botin vuoro|Miettii…|Voitit!|Botti voitti|Ei sallittua siirtoa; vuoro vaihtui.|Valitse korostettu nappula ja kohde.|Poistetut|Baari|Aloitusheitto|Valitse noppa|Säännöt|Piste',
lt:'Mesti kauliukus|Naujas žaidimas|Tavo ėjimas|Roboto ėjimas|Galvoja…|Laimėjai!|Robotas laimėjo|Nėra leistino ėjimo; eilė perduota.|Pasirink pažymėtą šaškę ir tikslą.|Nuimta|Baras|Pradinis metimas|Pasirink kauliuką|Taisyklės|Taškas',
lv:'Mest kauliņus|Jauna spēle|Tavs gājiens|Bota gājiens|Domā…|Tu uzvarēji!|Bots uzvarēja|Nav atļauta gājiena; kārta nodota.|Izvēlies izceltu kauliņu un mērķi.|Noņemti|Bārs|Sākuma metiens|Izvēlies kauliņu|Noteikumi|Punkts',
et:'Veereta täringuid|Uus mäng|Sinu käik|Boti käik|Mõtleb…|Sa võitsid!|Bot võitis|Seaduslik käik puudub; käik läheb edasi.|Vali esiletõstetud nupp ja sihtkoht.|Välja võetud|Baar|Avavise|Vali täring|Reeglid|Punkt',
cs:'Hoď kostkami|Nová hra|Tvůj tah|Tah bota|Přemýšlí…|Vyhrál jsi!|Bot vyhrál|Žádný povolený tah; tah předán.|Vyber zvýrazněný kámen a cíl.|Vyřazené|Bar|Úvodní hod|Vyber kostku|Pravidla|Bod',
sk:'Hoď kockami|Nová hra|Tvoj ťah|Ťah bota|Premýšľa…|Vyhral si!|Bot vyhral|Žiadny povolený ťah; ťah odovzdaný.|Vyber zvýraznený kameň a cieľ.|Vyradené|Bar|Úvodný hod|Vyber kocku|Pravidlá|Bod',
hu:'Dobj a kockákkal|Új játék|Te jössz|A bot jön|Gondolkodik…|Nyertél!|A bot nyert|Nincs szabályos lépés; kör átadva.|Válassz kiemelt korongot, majd célpontot.|Levett|Sorompó|Kezdődobás|Válassz kockát|Szabályok|Pont',
bg:'Хвърли заровете|Нова игра|Твой ход|Ход на бота|Мисли…|Ти спечели!|Ботът спечели|Няма допустим ход; редът е предаден.|Избери осветена пулка и цел.|Извадени|Бар|Начално хвърляне|Избери зар|Правила|Пункт',
el:'Ρίξε τα ζάρια|Νέο παιχνίδι|Η σειρά σου|Σειρά του bot|Σκέφτεται…|Κέρδισες!|Το bot κέρδισε|Καμία νόμιμη κίνηση· η σειρά πέρασε.|Επίλεξε τονισμένο πούλι και προορισμό.|Εκτός|Μπάρα|Αρχική ζαριά|Επίλεξε ζάρι|Κανόνες|Σημείο',
tr:'Zar at|Yeni oyun|Senin sıran|Botun sırası|Düşünüyor…|Kazandın!|Bot kazandı|Geçerli hamle yok; sıra geçti.|Vurgulanan pulu ve hedefi seç.|Toplanan|Bar|Açılış zarı|Zar seç|Kurallar|Hane',
he:'הטל קוביות|משחק חדש|התור שלך|תור הבוט|חושב…|ניצחת!|הבוט ניצח|אין מהלך חוקי; התור עבר.|בחר כלי מודגש ואז יעד.|הוצאו|בר|הטלה ראשונה|בחר קובייה|כללים|נקודה',
fa:'تاس بریز|بازی جدید|نوبت شما|نوبت ربات|در حال فکر…|شما برنده شدید!|ربات برنده شد|حرکت مجاز نیست؛ نوبت منتقل شد.|مهره برجسته و سپس مقصد را انتخاب کنید.|خارج‌شده|بار|تاس آغازین|انتخاب تاس|قواعد|خانه',
az:'Zərləri at|Yeni oyun|Sənin növbən|Botun növbəsi|Düşünür…|Qalib gəldin!|Bot qalib gəldi|Qanuni gediş yoxdur; növbə ötürüldü.|İşıqlanan daşı və sonra hədəfi seç.|Çıxarılan|Bar|İlk zər|Zər seç|Qaydalar|Xana',
kk:'Текшелерді лақтыр|Жаңа ойын|Сіздің жүрісіңіз|Боттың жүрісі|Ойланып жатыр…|Сіз жеңдіңіз!|Бот жеңді|Рұқсат етілген жүріс жоқ; кезек берілді.|Белгіленген дойбыны, сосын межені таңдаңыз.|Шығарылған|Бар|Алғашқы лақтыру|Текшені таңдаңыз|Ереже|Ұяшық',
zh:'掷骰子|新游戏|你的回合|电脑回合|思考中…|你赢了！|电脑获胜|无合法走法，回合已跳过。|选择高亮棋子，再选择目标。|已移出|中栏|开局掷骰|选择骰子|规则|点位',
ja:'サイコロを振る|新しいゲーム|あなたの番|ボットの番|考え中…|あなたの勝ち！|ボットの勝ち|合法手なし。手番を渡します。|強調表示された駒と移動先を選択。|取り除いた駒|バー|開始の出目|サイコロを選択|ルール|ポイント',
ko:'주사위 굴리기|새 게임|내 차례|봇 차례|생각 중…|승리했습니다!|봇 승리|합법적인 수가 없어 차례를 넘겼습니다.|강조된 말을 선택한 뒤 목적지를 선택하세요.|빼낸 말|바|첫 주사위|주사위 선택|규칙|지점',
hi:'पासे फेंकें|नया खेल|आपकी बारी|बॉट की बारी|सोच रहा है…|आप जीत गए!|बॉट जीत गया|वैध चाल नहीं; बारी छोड़ी।|चिह्नित गोटी और फिर लक्ष्य चुनें।|बाहर निकलीं|बार|पहला पासा|पासा चुनें|नियम|बिंदु',
bn:'পাশা ফেলুন|নতুন খেলা|আপনার পালা|বটের পালা|ভাবছে…|আপনি জিতেছেন!|বট জিতেছে|বৈধ চাল নেই; পালা পেরিয়েছে।|হাইলাইট করা গুটি এবং গন্তব্য বাছুন।|বের হয়েছে|বার|প্রথম পাশা|পাশা বাছুন|নিয়ম|পয়েন্ট',
ur:'پانسے پھینکیں|نیا کھیل|آپ کی باری|بوٹ کی باری|سوچ رہا ہے…|آپ جیت گئے!|بوٹ جیت گیا|درست چال نہیں؛ باری منتقل ہوئی۔|نمایاں مہرہ اور پھر منزل منتخب کریں۔|باہر نکالے گئے|بار|ابتدائی پانسے|پانسہ منتخب کریں|اصول|نقطہ',
id:'Lempar dadu|Gim baru|Giliranmu|Giliran bot|Berpikir…|Kamu menang!|Bot menang|Tidak ada langkah sah; giliran dilewati.|Pilih bidak yang disorot lalu tujuannya.|Dikeluarkan|Bar|Lemparan awal|Pilih dadu|Aturan|Titik',
vi:'Gieo xúc xắc|Ván mới|Lượt của bạn|Lượt của bot|Đang suy nghĩ…|Bạn đã thắng!|Bot thắng|Không có nước hợp lệ; chuyển lượt.|Chọn quân được tô sáng rồi điểm đến.|Đã ra|Thanh giữa|Gieo mở đầu|Chọn xúc xắc|Luật|Điểm',
th:'ทอยลูกเต๋า|เกมใหม่|ตาคุณ|ตาบอต|กำลังคิด…|คุณชนะ!|บอตชนะ|ไม่มีตาเดินที่ถูกต้อง จึงผ่านตา|เลือกหมากที่ไฮไลต์แล้วเลือกจุดหมาย|นำออกแล้ว|บาร์|ทอยเปิดเกม|เลือกลูกเต๋า|กติกา|จุด',
fil:'Ihagis ang dice|Bagong laro|Turn mo|Turn ng bot|Nag-iisip…|Nanalo ka!|Nanalo ang bot|Walang legal na tira; nilaktawan ang turn.|Piliin ang naka-highlight na piyesa at destinasyon.|Nailabas|Bar|Unang hagis|Piliin ang dice|Mga tuntunin|Punto',
sw:'Tupa kete|Mchezo mpya|Zamu yako|Zamu ya roboti|Inafikiri…|Umeshinda!|Roboti imeshinda|Hakuna hatua halali; zamu imepita.|Chagua kicheki kilichoangaziwa kisha lengo.|Zilizotolewa|Bar|Tupa ya kwanza|Chagua kete|Kanuni|Nukta',
sr:'Баци коцкице|Нова игра|Твој потез|Потез бота|Размишља…|Победио си!|Бот је победио|Нема дозвољеног потеза; ред је предат.|Изабери означени жетон па одредиште.|Изнето|Бар|Почетно бацање|Изабери коцкицу|Правила|Поље',
hr:'Baci kockice|Nova igra|Tvoj potez|Potez bota|Razmišlja…|Pobijedio si!|Bot je pobijedio|Nema dopuštenog poteza; red je predan.|Odaberi označenu figuru pa odredište.|Izneseno|Bar|Početno bacanje|Odaberi kockicu|Pravila|Polje'
};
words.tl=words.fil;
const rules={
en:['Move all 15 checkers into your home board, then bear them off. Opposing single checkers can be hit; re-enter from the bar first. Doubles play four times; use maximum dice and the higher die if only one can be used.','Both colours travel in the same direction from opposite heads. No capture: any occupied opponent point is blocked. One checker leaves the head per turn; the second player’s first 3-3, 4-4 or 6-6 permits two. No six-point block that imprisons all opposing checkers. Bear off once all are home.'],
uk:['Переведіть усі 15 шашок у свій дім і зніміть їх. Одиночну шашку суперника можна збити; спершу поверніться з бара. Дублі виконуються чотири рази. Використовуйте максимум кубиків, а якщо можливий лише один — більший.','Обидва кольори рухаються в одному напрямку з протилежних голів. Збивання немає: пункт із шашкою суперника заблокований. З голови знімають одну шашку за хід; перший дубль 3-3, 4-4, 6-6 другого гравця дозволяє дві. Не можна заблокувати всі шашки суперника шістьма пунктами. Знімати можна, коли всі вдома.'],
ru:['Переведите все 15 шашек в свой дом и снимите их. Одиночную шашку соперника можно сбить; сначала вернитесь с бара. Дубли разыгрываются четыре раза. Используйте максимум костей, а если можно сыграть только одну — старшую.','Оба цвета движутся в одном направлении с противоположных голов. Сбивания нет: пункт с шашкой соперника закрыт. С головы снимают одну шашку за ход; первый дубль 3-3, 4-4, 6-6 второго игрока разрешает две. Нельзя блокировать все шашки соперника шестью пунктами. Снимать можно, когда все дома.']
};
const css=`
.sl-bg{max-width:880px;margin:auto;color:inherit;display:grid;gap:10px}.sl-bg button{font:inherit;color:inherit;cursor:pointer}.sl-bg button:disabled{cursor:default}.sl-bg .bg-controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}.sl-bg .bg-controls button,.sl-bg .bg-off,.sl-bg .bg-die{border:1px solid #cbb66d;background:#26344a;border-radius:9px;padding:8px 12px;min-height:42px;color:#f9efda}.sl-bg .bg-controls button:disabled{opacity:.55}.sl-bg .bg-status{min-height:1.6em;text-align:center;font-weight:700}.sl-bg .bg-board{direction:ltr;display:grid;grid-template-columns:repeat(6,minmax(0,1fr)) minmax(22px,.68fr) repeat(6,minmax(0,1fr));grid-template-rows:repeat(2,minmax(145px,1fr));aspect-ratio:1.64;max-height:510px;width:100%;box-sizing:border-box;background:linear-gradient(120deg,#9b6133,#452b23 48%,#815029);border:6px solid #4c2c19;border-radius:13px;padding:4px;box-shadow:inset 0 0 18px #1a110d,0 5px 14px #0004;gap:0;overflow:hidden}.sl-bg .bg-point{position:relative;display:flex;flex-direction:column;align-items:center;gap:0;min-width:0;min-height:0;border:0;border-radius:0;background:#714727;color:#fff;padding:3px 0;isolation:isolate;overflow:hidden}.sl-bg .bg-point:before{content:"";position:absolute;inset:3px 0 9px;background:#d5a36e;clip-path:polygon(0 0,100% 0,50% 100%);z-index:-1}.sl-bg .bg-point:nth-of-type(even):before{background:#51243b}.sl-bg .bg-point.bottom{flex-direction:column-reverse}.sl-bg .bg-point.bottom:before{inset:9px 0 3px;clip-path:polygon(50% 0,100% 100%,0 100%)}.sl-bg .bg-point b{font-size:10px;line-height:12px;background:#1e1917c9;border-radius:4px;padding:0 2px}.sl-bg .bg-checker{width:84%;max-width:44px;aspect-ratio:1;border:1px solid #3a3024;border-radius:50%;box-sizing:border-box;box-shadow:0 2px 3px #0008,inset 0 0 0 3px #0002;flex:none;display:grid;place-items:center;font-size:clamp(9px,2vw,17px);font-weight:bold}.sl-bg .bg-white{background:radial-gradient(circle at 35% 25%,#fff9e0,#e1c58d);color:#38271c}.sl-bg .bg-black{background:radial-gradient(circle at 35% 25%,#65566e,#2a203b);color:#fff}.sl-bg .bg-bar{grid-column:7;grid-row:1/3;display:grid;grid-template-rows:1fr 1fr;background:#342317;border:0;padding:0;min-width:0}.sl-bg .bg-bar button{height:100%;min-width:0;border:0;background:transparent;padding:3px 1px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;overflow:hidden}.sl-bg .bg-bar .bg-checker{width:96%;font-size:12px}.sl-bg .bg-source{box-shadow:inset 0 0 0 2px #86f6a8;z-index:2}.sl-bg .bg-target{box-shadow:inset 0 0 0 3px #56f5fd;z-index:3}.sl-bg .bg-selected{box-shadow:inset 0 0 0 3px #ffe05a;z-index:4}.sl-bg .bg-last{outline:2px dashed #fff7b0;outline-offset:-4px}.sl-bg .bg-counters{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}.sl-bg .bg-off{min-width:100px}.sl-bg .bg-off.bg-target{border:3px solid #57f3fd}.sl-bg .bg-dice{display:flex;gap:5px;align-items:center;justify-content:center;flex-wrap:wrap}.sl-bg .bg-die{font-size:20px;min-width:42px;padding:4px 8px}.sl-bg .bg-die[aria-pressed=true]{outline:2px solid #f9e776}.sl-bg .bg-rules{font-size:.85rem;line-height:1.5}.sl-bg .bg-rules a{color:inherit}.sl-bg .bg-rule-body{margin-top:5px}.sl-bg .bg-turn{white-space:normal;overflow-wrap:anywhere;text-align:center}.sl-bg .bg-bar[hidden]{display:none}.sl-bg .bg-board.bg-long .bg-bar{background:#5e3b26}.sl-bg button:focus-visible{outline:3px solid #fff;outline-offset:-3px}.sl-bg .bg-die.used{opacity:.4}.sl-bg .bg-checker[data-count='1'] span{display:none}
@media(max-width:550px){.sl-bg .bg-board{grid-template-rows:repeat(2,minmax(112px,1fr));aspect-ratio:1.25;border-width:4px;grid-template-columns:repeat(6,minmax(0,1fr)) minmax(15px,.6fr) repeat(6,minmax(0,1fr))}.sl-bg .bg-point{padding:2px 0}.sl-bg .bg-point b{font-size:8px}.sl-bg .bg-controls button,.sl-bg .bg-off{padding:6px 8px;min-height:40px}.sl-bg .bg-checker{width:94%;box-shadow:0 1px 2px #0007,inset 0 0 0 2px #0002}}
`;
function install(){if(document.getElementById('sl-bg-style'))return;let st=document.createElement('style');st.id='sl-bg-style';st.textContent=css;document.head.append(st);}
function mount(container,opts={},variant){
 install();const l=String(opts.language||'en').split('-')[0],t=(words[l]||words.en).split('|'),r=rules[l]||rules.en;
 let state=A.create(variant),selected=null,chosen=null,alive=true,epoch=0,busy=false,passNotice=null;
 const wrap=document.createElement('section');wrap.className='sl-bg';container.append(wrap);
 const make=(tag,cls,parent,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;if(parent)parent.append(e);return e;};
 const button=(parent,cls,txt,fn)=>{let e=make('button',cls,parent,txt);e.type='button';if(fn)e.addEventListener('click',fn);return e;};
 const counters=make('div','bg-counters',wrap),off=[button(counters,'bg-off','',()=>chooseDestination(A.OFF)),button(counters,'bg-off','',null)];
 const status=make('div','bg-status',wrap);status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const controls=make('div','bg-controls',wrap),rollBtn=button(controls,'',t[0],playerRoll),diceBox=make('div','bg-dice',controls),resetBtn=button(controls,'',t[1],reset);
 const board=make('div','bg-board'+(variant==='long'?' bg-long':''),wrap),cells=[];
 for(let i=0;i<24;i++){
  const top=i>=12,col=top?i-11:12-i;
  const b=button(board,'bg-point '+(top?'top':'bottom'),null,()=>cellClick(i));
  b.style.gridColumn=String(col>6?col+1:col);b.style.gridRow=top?'1':'2';cells[i]=b;
 }
 const bar=make('div','bg-bar',board),bars=[button(bar,'','',()=>cellClick(A.BAR)),button(bar,'','',null)];
 const help=make('div','bg-turn',wrap,t[8]),details=make('details','bg-rules',wrap),summary=make('summary','',details,t[13]),body=make('div','bg-rule-body',details);
 body.textContent=r[variant==='long'?1:0]+' ';
 const link=make('a','',body,variant==='long'?'Federation · Art. 20':'USBGF');link.href=variant==='long'?'https://sportnardy.ru/images/NARDI/Pravila_Nardy_30.04.2025.pdf':'https://usbgf.org/backgammon-basics-how-to-play/';link.target='_blank';link.rel='noopener noreferrer';
 function stack(el,n,p){if(!n)return;const count=Math.min(4,n);
  for(let k=0;k<count;k++){const c=make('span','bg-checker '+(p===0?'bg-white':'bg-black'),el);c.setAttribute('aria-hidden','true');c.dataset.count=String(n);if(k===count-1&&n>1)make('span','',c,String(n));}
 }
 function activeMoves(){return alive&&!busy&&state.turn===0&&state.phase==='move'?A.legal(state):[];}
 function render(){
  const lm=activeMoves();
  for(let i=0;i<24;i++){
   const b=cells[i],n=state.points[i];b.replaceChildren();make('b','',b,String(i+1));stack(b,Math.abs(n),n<0?1:0);
   b.classList.toggle('bg-source',lm.some(m=>m.from===i));b.classList.toggle('bg-target',selected!==null&&lm.some(m=>m.from===selected&&m.to===i&&(chosen==null||m.die===chosen)));b.classList.toggle('bg-selected',selected===i);b.classList.toggle('bg-last',state.lastMove?.to===i);b.setAttribute('aria-label',t[14]+' '+(i+1)+' · '+(n>=0?'○':'●')+' '+Math.abs(n));
  }
  for(let p=0;p<2;p++){
   bars[p].replaceChildren();if(variant==='short'){make('small','',bars[p],(p===0?'○':'●')+' '+state.bar[p]);stack(bars[p],Math.min(1,state.bar[p]),p);}
   bars[p].classList.toggle('bg-source',p===0&&lm.some(m=>m.from===A.BAR));bars[p].classList.toggle('bg-selected',p===0&&selected===A.BAR);bars[p].setAttribute('aria-label',t[10]+' '+(p===0?'○':'●')+' '+state.bar[p]);
   off[p].textContent=(p===0?'○ ':'● ')+t[9]+' '+state.off[p]+'/15';off[p].classList.toggle('bg-target',p===0&&selected!==null&&lm.some(m=>m.from===selected&&m.to===A.OFF&&(chosen==null||m.die===chosen)));off[p].disabled=p===1;
  }
  rollBtn.textContent=state.phase==='opening'?t[11]:t[0];rollBtn.disabled=busy||!(state.phase==='opening'||state.phase==='roll'&&state.turn===0);
  const existing=state.remaining.slice(),display=state.phase==='move'?state.remaining:state.dice;
  diceBox.replaceChildren();
  for(const d of display){let e=button(diceBox,'bg-die',String.fromCodePoint(0x2680+d-1)+' '+d,()=>{chosen=chosen===d?null:d;render();});e.disabled=!lm.length;e.setAttribute('aria-pressed',String(chosen===d));e.setAttribute('aria-label',t[12]+' '+d);}
  const msg=state.winner===0?t[5]:state.winner===1?t[6]:busy?t[4]:state.phase==='opening'?t[11]:state.turn===0?t[2]:t[3];
  status.textContent=(passNotice!==null?t[7]+' ':'')+msg;passNotice=null;
  if(typeof opts.onStatus==='function')opts.onStatus(status.textContent);
 }
 function cellClick(i){const lm=activeMoves();if(!lm.length)return;
  if(selected!==null&&lm.some(m=>m.from===selected&&m.to===i&&(chosen==null||m.die===chosen))){chooseDestination(i);return;}
  if(lm.some(m=>m.from===i)){selected=selected===i?null:i;render();}
 }
 function chooseDestination(to){
  const lm=activeMoves();if(selected===null)return;
  let choices=lm.filter(m=>m.from===selected&&m.to===to&&(chosen==null||m.die===chosen));if(!choices.length)return;
  if(choices.length>1&&chosen===null){chosen=Math.max(...choices.map(m=>m.die));render();return;}
  const m=choices[0];state=A.move(state,m.from,m.to,m.die);selected=chosen=null;render();queueBot();
 }
 function playerRoll(){if(rollBtn.disabled)return;state=A.roll(state);if(state.passed!==null)passNotice=state.passed;selected=chosen=null;render();queueBot();}
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 function cell(i,p){return i===A.BAR?bars[p]:i===A.OFF?off[p]:cells[i];}
 async function queueBot(){
  if(!alive||busy||state.winner!==null||state.turn!==1||state.phase==='opening')return;
  const token=epoch;busy=true;render();await wait(300);if(!alive||token!==epoch)return;
  if(state.phase==='roll'){state=A.roll(state);if(state.passed!==null)passNotice=state.passed;render();await wait(230);}
  if(!alive||token!==epoch)return;
  if(state.phase==='move'&&state.turn===1){
   let path=await A.bot(state,opts.difficulty||'strong');if(!alive||token!==epoch)return;
   for(const m of path){
    if(!alive||token!==epoch||state.winner!==null||state.turn!==1||state.phase!=='move')break;
    if(typeof opts.onBotMove==='function')opts.onBotMove({from:cell(m.from,1),to:cell(m.to,1)});
    await wait(220);if(!alive||token!==epoch)return;
    const next=A.move(state,m.from,m.to,m.die);if(next===state)break;state=next;render();
   }
  }
  if(!alive||token!==epoch)return;
  busy=false;selected=chosen=null;render();
  if(state.turn===1&&state.phase!=='won')queueBot();
 }
 function reset(){epoch++;state=A.create(variant);busy=false;selected=chosen=null;passNotice=null;render();}
 render();
 return {destroy(){alive=false;epoch++;wrap.remove();},reset,getState:()=>state};
}
const registry=w.SLBoardGames=w.SLBoardGames||{};
registry.backgammon={mount:(c,o)=>mount(c,o,'short')};
registry.longBackgammon={mount:(c,o)=>mount(c,o,'long')};
})(window);
