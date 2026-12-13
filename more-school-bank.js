/* Sunlight Education — history, logic, anatomy, ecology.
Original questions and idealized calculation models. */
(function(){
const tr=(en,uk,ru)=>[en,uk,ru], q=(topic,givens,ask,unit,formula,calc,answer)=>({topic,givens,ask,unit,steps:[formula,calc+' = '+answer+(unit?' '+unit:'')],answer});
const mc=(topic,opts,answer,explain)=>({topic,givens:[],options:opts,answer,steps:[],explain,ask:'',unit:''});
const events=[
[1066,'Norman conquest of England','Нормандське завоювання Англії','Нормандское завоевание Англии'],
[1215,'Magna Carta sealed','Видання Великої хартії вольностей','Издание Великой хартии вольностей'],
[1368,'Ming dynasty founded','Заснування династії Мін','Основание династии Мин'],
[1446,'Publication of Hangul','Оприлюднення хангиля','Обнародование хангыля'],
[1492,'Columbus reaches the Caribbean','Колумб досягає Карибських островів','Колумб достигает Карибских островов'],
[1498,'Vasco da Gama reaches India by sea','Васко да Гама досягає Індії морем','Васко да Гама достигает Индии морем'],
[1517,'Luther’s Ninety-five Theses','95 тез Лютера','95 тезисов Лютера'],
[1543,'Copernicus publishes De revolutionibus','Коперник публікує працю Про обертання','Коперник публикует труд Об обращениях'],
[1687,'Newton publishes Principia','Ньютон публікує Математичні начала','Ньютон публикует Математические начала'],
[1776,'US Declaration of Independence','Декларація незалежності США','Декларация независимости США'],
[1789,'French Revolution begins','Початок Французької революції','Начало Французской революции'],
[1791,'Haitian Revolution begins','Початок Гаїтянської революції','Начало Гаитянской революции'],
[1804,'Haiti declares independence','Гаїті проголошує незалежність','Гаити провозглашает независимость'],
[1822,'Brazil declares independence','Бразилія проголошує незалежність','Бразилия провозглашает независимость'],
[1859,'Darwin publishes On the Origin of Species','Дарвін публікує Походження видів','Дарвин публикует Происхождение видов'],
[1865,'US Thirteenth Amendment ratified','Ратифікація 13-ї поправки США','Ратификация 13-й поправки США'],
[1869,'Suez Canal opens','Відкриття Суецького каналу','Открытие Суэцкого канала'],
[1896,'First modern Olympic Games','Перші сучасні Олімпійські ігри','Первые современные Олимпийские игры'],
[1903,'Wright brothers’ first powered flight','Перший моторний політ братів Райт','Первый моторный полёт братьев Райт'],
[1945,'United Nations founded','Заснування ООН','Основание ООН'],
[1957,'Sputnik 1 launched','Запуск Супутника-1','Запуск Спутника-1'],
[1969,'First crewed Moon landing','Перша висадка людей на Місяць','Первая высадка людей на Луну'],
[1989,'Berlin Wall opens','Відкриття Берлінського муру','Открытие Берлинской стены'],
[1991,'Ukraine declares independence','Україна проголошує незалежність','Украина провозглашает независимость'],
[2002,'Euro banknotes and coins introduced','Введення банкнот і монет євро','Введение банкнот и монет евро']];
const label=e=>e.slice(1), date=e=>tr(...Array(3).fill(String(e[0]))), join=(a,b)=>a.map((s,i)=>s+' / '+b[i]), explain=(a,b)=>a.slice(1).map((s,i)=>s+' — '+a[0]+'; '+b[i+1]+' — '+b[0]);
const pairs=[];for(let gap=1;gap<events.length;gap++)for(let i=0;i+gap<events.length;i++)pairs.push([events[i],events[i+gap]]);
const H=[Array.from({length:100},(_,j)=>{if(j<25){const e=events[j],opts=[e,events[(j+4)%25],events[(j+9)%25],events[(j+16)%25]].map(date);return mc(tr('In what year? '+e[1],'У якому році? '+e[2],'В каком году? '+e[3]),opts,0,date(e))}const [a,b]=pairs[j-25];return mc(tr('Which event happened earlier?','Яка подія відбулася раніше?','Какое событие произошло раньше?'),[label(a),label(b)],0,explain(a,b))}),Array.from({length:100},(_,j)=>{const [a,b]=pairs[j+75];return mc(tr('Which event happened later?','Яка подія відбулася пізніше?','Какое событие произошло позже?'),[label(a),label(b)],1,explain(a,b))}),Array.from({length:100},(_,j)=>{const [a,b]=pairs[j+175];return {topic:tr('Years between the events','Років між подіями','Лет между событиями'),givens:[],localizedGivens:[label(a),label(b)],ask:'Δt',unit:'',steps:[b[0]+' − '+a[0]+' = '+(b[0]-a[0])],answer:b[0]-a[0]}})];
const facts=[
['Pumps blood','Перекачує кров','Перекачивает кровь','Heart','Серце','Сердце'],
['Main organ of gas exchange','Основний орган газообміну','Основной орган газообмена','Lungs','Легені','Лёгкие'],
['Filters blood and forms urine','Фільтрує кров та утворює сечу','Фильтрует кровь и образует мочу','Kidneys','Нирки','Почки'],
['Produces bile','Утворює жовч','Образует желчь','Liver','Печінка','Печень'],
['Stores bile','Накопичує жовч','Накапливает желчь','Gallbladder','Жовчний міхур','Жёлчный пузырь'],
['Produces insulin','Виробляє інсулін','Вырабатывает инсулин','Pancreas','Підшлункова залоза','Поджелудочная железа'],
['Main site of nutrient absorption','Основне місце всмоктування поживних речовин','Основное место всасывания питательных веществ','Small intestine','Тонка кишка','Тонкая кишка'],
['Stores urine','Накопичує сечу','Накапливает мочу','Urinary bladder','Сечовий міхур','Мочевой пузырь'],
['Largest organ by surface area','Найбільший орган за площею поверхні','Крупнейший орган по площади поверхности','Skin','Шкіра','Кожа'],
['Contains the vocal folds','Містить голосові складки','Содержит голосовые складки','Larynx','Гортань','Гортань'],
['Produces most blood cells in adults','Утворює більшість клітин крові у дорослих','Образует большинство клеток крови у взрослых','Red bone marrow','Червоний кістковий мозок','Красный костный мозг'],
['Main muscle of quiet inspiration','Основний м’яз спокійного вдиху','Основная мышца спокойного вдоха','Diaphragm','Діафрагма','Диафрагма'],
['Connects muscle to bone','З’єднує м’яз із кісткою','Соединяет мышцу с костью','Tendon','Сухожилля','Сухожилие'],
['Connects bones at a joint','З’єднує кістки в суглобі','Соединяет кости в суставе','Ligament','Зв’язка','Связка'],
['Carries oxygen via hemoglobin','Переносить кисень завдяки гемоглобіну','Переносит кислород благодаря гемоглобину','Red blood cell','Еритроцит','Эритроцит'],
['Cell fragments involved in clotting','Клітинні фрагменти, що беруть участь у згортанні','Клеточные фрагменты, участвующие в свёртывании','Platelets','Тромбоцити','Тромбоциты'],
['Functional unit of the kidney','Функціональна одиниця нирки','Функциональная единица почки','Nephron','Нефрон','Нефрон'],
['Gas exchange sacs in lungs','Мішечки газообміну в легенях','Мешочки газообмена в лёгких','Alveoli','Альвеоли','Альвеолы'],
['Coordinates balance and movement','Координує рівновагу та рухи','Координирует равновесие и движения','Cerebellum','Мозочок','Мозжечок'],
['Transparent front surface of eye','Прозора передня поверхня ока','Прозрачная передняя поверхность глаза','Cornea','Рогівка','Роговица']];
const anatFact=j=>{let f=facts[j];return mc(tr(...f.slice(0,3)),[f,...[3,7,11].map(k=>facts[(j+k)%facts.length])].map(x=>x.slice(3)),0,f.slice(3))};
const A=[
[ i=>q(tr('Model: heartbeats at constant rate','Модель: серцебиття зі сталою частотою','Модель: сердцебиение с постоянной частотой'),['HR = 70/min','t = '+(i+1)+' min'],'N','','N = HR × t','70 × '+(i+1),70*(i+1)),
i=>q(tr('Model: breaths at constant rate','Модель: дихання зі сталою частотою','Модель: дыхание с постоянной частотой'),['RR = 12/min','t = '+(i+1)+' min'],'N','','N = RR × t','12 × '+(i+1),12*(i+1)),
i=>q(tr('Typical adult hands: five digits each','Типові кисті дорослого: по п’ять пальців','Типичные кисти взрослого: по пять пальцев'),['N = '+(i+1),'5 / hand'],'D','','D = 5N','5 × '+(i+1),5*(i+1))],
[i=>q(tr('Cardiac output: simplified model','Серцевий викид: спрощена модель','Сердечный выброс: упрощённая модель'),['HR = '+(60+i)+' /min','SV = 70 mL'],'CO','mL/min','CO = HR × SV',(60+i)+' × 70',(60+i)*70),
i=>q(tr('Minute ventilation: simplified model','Хвилинна вентиляція: спрощена модель','Минутная вентиляция: упрощённая модель'),['RR = '+(12+i)+' /min','V = 500 mL'],'VE','mL/min','VE = RR × V',(12+i)+' × 500',(12+i)*500),
i=>q(tr('Model: cardiac cycle count','Модель: кількість серцевих циклів','Модель: число сердечных циклов'),['HR = 72/min','t = '+(i+1)+' h'],'N','','N = HR × 60 × t','72 × 60 × '+(i+1),4320*(i+1))],
[i=>q(tr('Model: blood volume pumped','Модель: об’єм перекачаної крові','Модель: объём перекачанной крови'),['HR = 60/min','SV = 50 mL','t = '+(i+1)+' min'],'V','mL','V = HR × SV × t','60 × 50 × '+(i+1),3000*(i+1)),
i=>q(tr('Model: alveolar ventilation','Модель: альвеолярна вентиляція','Модель: альвеолярная вентиляция'),['VT = 500 mL','VD = 150 mL','RR = '+(12+i)+' /min'],'VA','mL/min','VA = (VT − VD) × RR','(500 − 150) × '+(12+i),350*(12+i)),
i=>q(tr('Model: average heart rate','Модель: середня частота серцебиття','Модель: средняя частота сердцебиения'),['N = '+(i+1)*(60+i),'t = '+(i+1)+' min'],'HR','1/min','HR = N/t',(i+1)*(60+i)+' ÷ '+(i+1),60+i)]];
const L=[
[i=>q(tr('Arithmetic sequence','Арифметична послідовність','Арифметическая последовательность'),[Array.from({length:4},(_,k)=>i+2+3*k).join(', ')],'a₅','','a₅ = a₄ + 3',(i+11)+' + 3',i+14),i=>q(tr('Repeated doubling','Послідовне подвоєння','Последовательное удвоение'),[[i+1,2*(i+1),4*(i+1),8*(i+1)].join(', ')],'a₅','','a₅ = 2a₄',8*(i+1)+' × 2',16*(i+1)),i=>q(tr('Alternating +2, +5','Чергування +2, +5','Чередование +2, +5'),[[i+1,i+3,i+8,i+10].join(', ')],'a₅','','a₅ = a₄ + 5',(i+10)+' + 5',i+15)],
[i=>q(tr('Increasing differences','Зростаючі різниці','Растущие разности'),[[i+2,i+6,i+12,i+20,i+30].join(', ')],'a₆','','Δ = 4, 6, 8, 10, 12',(i+30)+' + 12',i+42),i=>q(tr('Sum of previous two terms','Сума двох попередніх членів','Сумма двух предыдущих членов'),[[i+1,2,i+3,i+5].join(', ')],'a₅','','a₅ = a₃ + a₄',(i+3)+' + '+(i+5),2*i+8),i=>q(tr('Two interleaved sequences (+3 and +2)','Дві переплетені послідовності (+3 та +2)','Две чередующиеся последовательности (+3 и +2)'),[[i+1,100+i,i+4,102+i,i+7].join(', ')],'a₆','','a₆ = a₄ + 2',(102+i)+' + 2',104+i)],
[i=>q(tr('Square numbers plus a constant','Квадрати чисел плюс стала','Квадраты чисел плюс константа'),[Array.from({length:5},(_,k)=>(k+1)**2+i).join(', ')],'a₆','','aₙ = n² + '+i,'36 + '+i,36+i),i=>q(tr('Each term is twice the previous plus one','Кожний член удвічі більший за попередній плюс один','Каждый член вдвое больше предыдущего плюс один'),[[i+1,2*i+3,4*i+7,8*i+15].join(', ')],'a₅','','a₅ = 2a₄ + 1','2 × '+(8*i+15)+' + 1',16*i+31),i=>q(tr('Handshakes: everyone shakes hands once with everyone else','Рукостискання: кожен з кожним один раз','Рукопожатия: каждый с каждым один раз'),['N = '+(i+3)],'H','','H = N(N−1)/2',(i+3)+' × '+(i+2)+' ÷ 2',(i+3)*(i+2)/2)]];
const E=[
[i=>q(tr('Water conservation: daily savings','Економія води за день','Экономия воды за день'),['V = '+(i+1)+' L/day','t = 7 day'],'S','L','S = Vt',(i+1)+' × 7',7*(i+1)),i=>q(tr('Recycling: mass collected','Перероблення: зібрана маса','Переработка: собранная масса'),['N = '+(i+1),'m = 3 kg'],'M','kg','M = Nm',(i+1)+' × 3',3*(i+1)),i=>q(tr('Population density','Щільність популяції','Плотность популяции'),['N = '+10*(i+1),'S = 5 km²'],'D','1/km²','D = N/S',10*(i+1)+' ÷ 5',2*(i+1))],
[i=>q(tr('Energy transfer: assumed efficiency 10%','Передача енергії: умовна ефективність 10%','Передача энергии: условная эффективность 10%'),['E₀ = '+100*(i+1)+' kJ','η = 10%'],'E₁','kJ','E₁ = E₀ × 0.1',100*(i+1)+' ÷ 10',10*(i+1)),i=>q(tr('Recycling rate','Частка перероблення','Доля переработки'),['m₀ = 100 kg','m₁ = '+2*(i+1)+' kg'],'r','%','r = m₁/m₀ × 100%',2*(i+1)+' ÷ 100 × 100',2*(i+1)),i=>q(tr('Population: births, deaths and migration','Популяція: народження, смерті та міграція','Популяция: рождения, смерти и миграция'),['N₀ = '+(100+i*5),'B = 20','D = 10','I = 6','E = 4'],'N₁','','N₁ = N₀ + B − D + I − E',(100+i*5)+' + 20 − 10 + 6 − 4',112+i*5)],
[i=>q(tr('Two trophic transfers, assumed 10% each','Два трофічні переходи, умовно по 10%','Два трофических перехода, условно по 10%'),['E₀ = '+1000*(i+1)+' kJ','η₁ = η₂ = 10%'],'E₂','kJ','E₂ = E₀ × 0.1 × 0.1',1000*(i+1)+' ÷ 100',10*(i+1)),i=>q(tr('Habitat restoration: percentage of area','Відновлення оселища: частка площі','Восстановление среды: доля площади'),['S₀ = 200 ha','S₁ = '+(i+1)*4+' ha'],'r','%','r = S₁/S₀ × 100%',(i+1)*4+' ÷ 200 × 100',2*(i+1)),i=>q(tr('Electricity savings: reduced daily consumption','Економія електроенергії: зменшення споживання','Экономия электроэнергии: снижение потребления'),['E₀ = 20 kWh/day','E₁ = 15 kWh/day','t = '+(i+1)+' day'],'S','kWh','S = (E₀ − E₁)t','(20 − 15) × '+(i+1),5*(i+1))]];
const expand=levels=>levels.map(ts=>Array.from({length:100},(_,j)=>ts[j%3](Math.floor(j/3))));
const anatomy=expand(A);for(let j=0;j<20;j++)anatomy[0][j]=anatFact(j);
const banks={history:H,logic:expand(L),anatomy,ecology:expand(E)};
window.SunlightMoreBank=Object.fromEntries(Object.entries(banks).map(([s,levels])=>[s,levels.map((b,l)=>b.map((r,j)=>{if(r.options){const shift=(j*7+l)%r.options.length;r={...r,options:r.options.slice(shift).concat(r.options.slice(0,shift)),answer:(r.answer-shift+r.options.length)%r.options.length}}return {...r,id:l*100+j+1}}))]));
})();