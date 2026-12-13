/* Original educational practice. Sources: WHO self-care and hand hygiene;
USGS rock cycle; NOAA weather observations; AIA archaeology glossary;
MIT OpenCourseWare Engineering Drawing and Sketching. */
(()=>{
const tr=(...a)=>a, q=(topic,givens,ask,unit,formula,calc,answer)=>({topic,givens,ask,unit,steps:[formula,calc+' = '+answer+(unit?' '+unit:'')],answer});
const parse=s=>s.trim().split('\n').map(l=>{const a=l.split('|');if(a.length!==6)throw Error(l);return [a.slice(0,3),a.slice(3)]});
const health=parse(`Hand hygiene|Гігієна рук|Гигиена рук|Cleaning hands to reduce spread of germs|Очищення рук для зменшення поширення мікробів|Очищение рук для уменьшения распространения микробов
Oral hygiene|Гігієна ротової порожнини|Гигиена полости рта|Care of teeth and gums|Догляд за зубами та яснами|Уход за зубами и дёснами
Balanced diet|Збалансоване харчування|Сбалансированное питание|Varied food intake meeting nutritional needs|Різноманітне харчування відповідно до потреб організму|Разнообразное питание с учётом потребностей организма
Hydration|Гідратація|Гидратация|Maintaining the body's water balance|Підтримання водного балансу організму|Поддержание водного баланса организма
Physical activity|Фізична активність|Физическая активность|Bodily movement requiring energy expenditure|Рух тіла, що потребує витрат енергії|Движение тела, требующее затрат энергии
Sleep|Сон|Сон|Recurring state of rest with reduced responsiveness|Періодичний стан відпочинку зі зниженою реакцією на довкілля|Периодическое состояние отдыха со сниженной реакцией на окружение
Vaccination|Вакцинація|Вакцинация|Administration of a vaccine to promote immune protection|Введення вакцини для формування імунного захисту|Введение вакцины для формирования иммунной защиты
Prevention|Профілактика|Профилактика|Measures to reduce risk of disease or injury|Заходи для зменшення ризику хвороб або травм|Меры по снижению риска заболеваний или травм
Health literacy|Грамотність у питаннях здоров’я|Грамотность в вопросах здоровья|Ability to access, understand and use health information|Здатність знаходити, розуміти й використовувати інформацію про здоров’я|Способность находить, понимать и использовать информацию о здоровье
Infection|Інфекція|Инфекция|Entry and multiplication of an infectious agent in a host|Проникнення й розмноження збудника в організмі|Проникновение и размножение возбудителя в организме
Pathogen|Патоген|Патоген|An agent capable of causing disease|Агент, здатний викликати хворобу|Агент, способный вызывать заболевание
Immunity|Імунітет|Иммунитет|Ability to defend against infectious agents|Здатність захищатися від інфекційних агентів|Способность защищаться от инфекционных агентов
Antibody|Антитіло|Антитело|Immune protein that binds a specific antigen|Імунний білок, що зв’язує певний антиген|Иммунный белок, связывающий определённый антиген
Antigen|Антиген|Антиген|Structure recognized by components of the adaptive immune system|Структура, яку розпізнають компоненти адаптивної імунної системи|Структура, распознаваемая компонентами адаптивной иммунной системы
Fiber|Харчові волокна|Пищевые волокна|Dietary carbohydrates resistant to digestion in the small intestine|Харчові вуглеводи, стійкі до травлення в тонкій кишці|Пищевые углеводы, устойчивые к перевариванию в тонкой кишке
Protein|Білок|Белок|Nutrient built from amino acids|Поживна речовина, утворена амінокислотами|Питательное вещество, образованное аминокислотами
Vitamin|Вітамін|Витамин|Organic micronutrient needed in small amounts|Органічний мікронутрієнт, потрібний у малих кількостях|Органический микронутриент, необходимый в малых количествах
Allergy|Алергія|Аллергия|Immune hypersensitivity to a normally harmless substance|Імунна гіперчутливість до зазвичай нешкідливої речовини|Иммунная гиперчувствительность к обычно безвредному веществу
Symptom|Симптом|Симптом|Subjective experience of a possible health problem|Суб’єктивне відчуття можливої проблеми зі здоров’ям|Субъективное ощущение возможной проблемы со здоровьем
Screening|Скринінг|Скрининг|Testing people without symptoms for possible disease or risk|Обстеження людей без симптомів для виявлення можливої хвороби чи ризику|Обследование людей без симптомов для выявления возможной болезни или риска
Rehabilitation|Реабілітація|Реабилитация|Interventions to improve functioning and reduce disability|Втручання для поліпшення функціонування та зменшення обмежень|Вмешательства для улучшения функционирования и уменьшения ограничений
Sanitation|Санітарія|Санитария|Systems for hygienic management of human waste|Системи гігієнічного поводження з людськими відходами|Системы гигиеничного обращения с отходами жизнедеятельности человека
First aid|Перша допомога|Первая помощь|Initial assistance before professional care is available|Початкова допомога до отримання професійної допомоги|Первичная помощь до получения профессиональной помощи
Ergonomics|Ергономіка|Эргономика|Adapting tasks and environments to human capabilities|Пристосування завдань і середовища до можливостей людини|Приспособление задач и среды к возможностям человека
Mental health|Психічне здоров’я|Психическое здоровье|Mental well-being supporting coping and daily functioning|Психічне благополуччя, що підтримує повсякденне функціонування|Психическое благополучие, поддерживающее повседневное функционирование`);
const geology=parse(`Mineral|Мінерал|Минерал|Naturally occurring inorganic substance with ordered structure|Природна неорганічна речовина з упорядкованою структурою|Природное неорганическое вещество с упорядоченной структурой
Rock|Гірська порода|Горная порода|Natural solid aggregate of minerals or mineral matter|Природний твердий агрегат мінералів або мінеральної речовини|Природный твёрдый агрегат минералов или минерального вещества
Igneous rock|Магматична порода|Магматическая порода|Rock formed by solidification of molten material|Порода, утворена застиганням розплаву|Порода, образованная затвердеванием расплава
Sedimentary rock|Осадова порода|Осадочная порода|Rock formed by accumulation and lithification of sediment or precipitation|Порода, утворена накопиченням і літифікацією осаду або осадженням|Порода, образованная накоплением и литификацией осадка или осаждением
Metamorphic rock|Метаморфічна порода|Метаморфическая порода|Rock transformed in the solid state by heat, pressure or fluids|Порода, змінена у твердому стані теплом, тиском або флюїдами|Порода, преобразованная в твёрдом состоянии теплом, давлением или флюидами
Magma|Магма|Магма|Molten rock beneath Earth's surface|Розплавлена порода під поверхнею Землі|Расплавленная порода под поверхностью Земли
Lava|Лава|Лава|Molten rock erupted onto the surface|Розплавлена порода, що вийшла на поверхню|Расплавленная порода, вышедшая на поверхность
Weathering|Вивітрювання|Выветривание|Breakdown or alteration of rock in place|Руйнування або зміна породи на місці|Разрушение или изменение породы на месте
Erosion|Ерозія|Эрозия|Removal and transport of material by natural agents|Винесення і перенесення матеріалу природними агентами|Удаление и перенос материала природными агентами
Deposition|Накопичення осаду|Накопление осадка|Settling or accumulation of transported material|Осідання або накопичення перенесеного матеріалу|Оседание или накопление перенесённого материала
Fossil|Викопний залишок|Ископаемый остаток|Preserved remains or traces of ancient life|Збережені рештки або сліди давнього життя|Сохранившиеся остатки или следы древней жизни
Fault|Розлом|Разлом|Fracture along which rock has moved|Тріщина, уздовж якої відбулося зміщення породи|Трещина, вдоль которой произошло смещение породы
Fold|Складка|Складка|Bending of rock layers|Вигин шарів гірських порід|Изгиб слоёв горных пород
Crust|Земна кора|Земная кора|Outermost compositional layer of Earth|Зовнішній шар Землі за складом|Внешний слой Земли по составу
Mantle|Мантія|Мантия|Layer between Earth's crust and core|Шар між земною корою та ядром|Слой между земной корой и ядром
Core|Ядро|Ядро|Central compositional region of Earth|Центральна область Землі за складом|Центральная область Земли по составу
Epicenter|Епіцентр|Эпицентр|Surface point directly above an earthquake focus|Точка поверхні безпосередньо над осередком землетрусу|Точка поверхности непосредственно над очагом землетрясения
Hypocenter|Гіпоцентр|Гипоцентр|Underground point where earthquake rupture begins|Підземна точка початку розриву під час землетрусу|Подземная точка начала разрыва при землетрясении
Seismograph|Сейсмограф|Сейсмограф|Instrument recording ground motion|Прилад для запису руху ґрунту|Прибор для записи движения грунта
Mohs scale|Шкала Мооса|Шкала Мооса|Relative ranking of mineral scratch hardness|Відносне ранжування твердості мінералів за дряпанням|Относительное ранжирование твёрдости минералов по царапанию
Cleavage|Спайність|Спайность|Tendency of a mineral to break along structural planes|Здатність мінералу розколюватися вздовж структурних площин|Способность минерала раскалываться вдоль структурных плоскостей
Streak|Риска мінералу|Черта минерала|Color of a mineral's powder|Колір порошку мінералу|Цвет порошка минерала
Luster|Блиск|Блеск|Appearance of reflected light from a mineral surface|Вигляд відбиття світла від поверхні мінералу|Характер отражения света от поверхности минерала
Porosity|Пористість|Пористость|Fraction of bulk volume occupied by pores|Частка загального об’єму, зайнята порами|Доля общего объёма, занятая порами
Permeability|Проникність|Проницаемость|Ability of a material to transmit fluid through connected pathways|Здатність матеріалу пропускати рідину через зв’язані канали|Способность материала пропускать жидкость через связанные каналы`);
const archaeology=parse(`Artifact|Артефакт|Артефакт|Portable object made or modified by people|Переносний предмет, виготовлений або змінений людьми|Переносной предмет, изготовленный или изменённый людьми
Feature|Археологічний об’єкт|Археологический объект|Nonportable archaeological evidence such as a hearth or wall|Непереносне археологічне свідчення, наприклад вогнище чи стіна|Непереносимое археологическое свидетельство, например очаг или стена
Ecofact|Екофакт|Экофакт|Natural remains that provide evidence of past human activities|Природні рештки, що свідчать про діяльність людей у минулому|Природные остатки, свидетельствующие о деятельности людей в прошлом
Site|Археологічна пам’ятка|Археологический памятник|Place containing evidence of past human activity|Місце зі свідченнями людської діяльності в минулому|Место со свидетельствами человеческой деятельности в прошлом
Context|Контекст знахідки|Контекст находки|Relationship of a find to its location and surroundings|Зв’язок знахідки з її місцем та оточенням|Связь находки с её местом и окружением
Stratigraphy|Стратиграфія|Стратиграфия|Study of successive archaeological deposits or layers|Вивчення послідовних археологічних відкладів або шарів|Изучение последовательных археологических отложений или слоёв
Superposition|Принцип нашарування|Принцип суперпозиции|In undisturbed deposits, lower layers generally precede upper layers|У непорушених відкладах нижні шари зазвичай давніші за верхні|В ненарушенных отложениях нижние слои обычно древнее верхних
Relative dating|Відносне датування|Относительное датирование|Establishing earlier or later order without a calendar age|Встановлення порядку подій без календарного віку|Установление порядка событий без календарного возраста
Absolute dating|Абсолютне датування|Абсолютное датирование|Estimation of age in calendar years or ranges|Оцінювання віку в календарних роках або діапазонах|Оценка возраста в календарных годах или диапазонах
Radiocarbon dating|Радіовуглецеве датування|Радиоуглеродное датирование|Age estimation of suitable organic remains using carbon-14|Оцінювання віку придатних органічних решток за вуглецем-14|Оценка возраста подходящих органических остатков по углероду-14
Dendrochronology|Дендрохронологія|Дендрохронология|Dating and studying wood through annual growth rings|Датування та вивчення деревини за річними кільцями|Датирование и изучение древесины по годичным кольцам
Typology|Типологія|Типология|Classification of finds by shared characteristics|Класифікація знахідок за спільними ознаками|Классификация находок по общим признакам
Seriation|Серіація|Сериация|Ordering assemblages using changes in styles or frequencies|Упорядкування комплексів за змінами стилів або частот|Упорядочивание комплексов по изменениям стилей или частот
Survey|Археологічне обстеження|Археологическое обследование|Systematic examination of an area to record sites and evidence|Систематичне обстеження території для фіксації пам’яток і свідчень|Систематическое обследование территории для фиксации памятников и свидетельств
Excavation|Археологічні розкопки|Археологические раскопки|Controlled removal and documentation of archaeological deposits|Контрольоване вилучення й документування археологічних відкладів|Контролируемое извлечение и документирование археологических отложений
Conservation|Консервація|Консервация|Measures to stabilize and preserve archaeological materials|Заходи для стабілізації та збереження археологічних матеріалів|Меры по стабилизации и сохранению археологических материалов
Ceramics|Кераміка|Керамика|Objects made from fired clay or related materials|Предмети з випаленої глини або споріднених матеріалів|Предметы из обожжённой глины или сходных материалов
Sherd|Черепок|Черепок|Fragment of a ceramic vessel|Фрагмент керамічної посудини|Фрагмент керамического сосуда
Lithics|Кам’яні вироби|Каменные изделия|Stone artifacts studied in archaeology|Кам’яні артефакти, які вивчають археологи|Каменные артефакты, изучаемые археологами
Zooarchaeology|Зооархеологія|Зооархеология|Study of animal remains from archaeological sites|Вивчення решток тварин з археологічних пам’яток|Изучение остатков животных с археологических памятников
Archaeobotany|Археоботаніка|Археоботаника|Study of plant remains from archaeological contexts|Вивчення рослинних решток з археологічних контекстів|Изучение растительных остатков из археологических контекстов
Epigraphy|Епіграфіка|Эпиграфика|Study of inscriptions on durable materials|Вивчення написів на довговічних матеріалах|Изучение надписей на долговечных материалах
Numismatics|Нумізматика|Нумизматика|Study of coins and related monetary objects|Вивчення монет і споріднених грошових предметів|Изучение монет и связанных денежных предметов
Provenience|Точне місце знахідки|Точное место находки|Recorded spatial location of an archaeological find|Зафіксоване просторове розташування археологічної знахідки|Зафиксированное пространственное положение археологической находки
Assemblage|Комплекс знахідок|Комплекс находок|Group of archaeological finds associated with a defined context or collection|Група знахідок, пов’язаних із визначеним контекстом або колекцією|Группа находок, связанных с определённым контекстом или коллекцией`);
const join=(a,b)=>a.map((x,i)=>x+' — '+b[i]);
const mc=(topic,opts,explain,localizedGivens=[])=>({topic,options:opts,answer:0,explain,localizedGivens,givens:[],steps:[],ask:'',unit:''});
function concepts(data){const levels=[[],[],[]];for(let j=0;j<25;j++)for(let v=0;v<4;v++){const [a,b]=data[j],ix=[j,(j+1+v)%25,(j+7+v)%25,(j+13+v)%25],exp=join(a,b);levels[0].push(mc(tr('Identify the concept','Визначте поняття','Определите понятие'),ix.map(k=>data[k][0]),exp,[b]));levels[1].push(mc(tr('Choose the definition','Оберіть визначення','Выберите определение'),ix.map(k=>data[k][1]),exp,[a]));levels[2].push(mc(tr('Choose the correct pair','Оберіть правильну пару','Выберите правильную пару'),[exp,...ix.slice(1).map((k,m)=>join(data[k][0],data[(k+2+m+v)%25][1]))],exp))}return levels}
const D=[
[n=>q(tr('Reduction scale 1:20','Масштаб зменшення 1:20','Масштаб уменьшения 1:20'),['L = '+20*n+' mm','1 : 20'],'l','mm','l = L/20',20*n+' ÷ 20',n),
n=>q(tr('Enlargement scale 2:1','Масштаб збільшення 2:1','Масштаб увеличения 2:1'),['L = '+n+' mm','2 : 1'],'l','mm','l = 2L',n+' × 2',2*n),
n=>q(tr('Circle radius from diameter','Радіус кола за діаметром','Радиус окружности по диаметру'),['Ø = '+2*n+' mm'],'R','mm','R = Ø/2',2*n+' ÷ 2',n),
n=>q(tr('Dimension chain: total length','Розмірний ланцюг: загальна довжина','Размерная цепь: общая длина'),['a = '+n+' mm','b = 30 mm'],'L','mm','L = a+b',n+' + 30',n+30)],
[n=>q(tr('Actual length from drawing scale 1:5','Дійсна довжина за масштабом 1:5','Действительная длина при масштабе 1:5'),['l = '+n+' mm','1 : 5'],'L','mm','L = 5l',n+' × 5',5*n),
n=>q(tr('Missing dimension in a chain','Невідомий розмір ланцюга','Неизвестный размер цепи'),['L = '+(n+50)+' mm','a = 20 mm','b = 30 mm'],'c','mm','c = L−a−b',(n+50)+' − 20 − 30',n),
n=>q(tr('Orthographic top view of rectangular block: area','Вигляд зверху прямокутного блока: площа','Вид сверху прямоугольного блока: площадь'),['L = '+n+' mm','W = 8 mm','H = 4 mm'],'S','mm²','S = LW',n+' × 8',8*n),
n=>q(tr('Equal hole spacing: center to center','Рівний крок отворів між центрами','Равный шаг отверстий между центрами'),['N = 5','L(first–last) = '+4*n+' mm'],'p','mm','p = L/(N−1)',4*n+' ÷ 4',n)],
[n=>q(tr('Drawing area at scale 1:2','Площа на кресленні в масштабі 1:2','Площадь на чертеже в масштабе 1:2'),['S = '+4*n+' mm²','1 : 2'],'s','mm²','s = S/2²',4*n+' ÷ 4',n),
n=>q(tr('Actual length from drawing at scale 5:1','Дійсна довжина за масштабом 5:1','Действительная длина при масштабе 5:1'),['l = '+5*n+' mm','5 : 1'],'L','mm','L = l/5',5*n+' ÷ 5',n),
n=>q(tr('Symmetric clearance: each side','Симетричний зазор з кожного боку','Симметричный зазор с каждой стороны'),['W = '+(50+2*n)+' mm','w = 50 mm'],'c','mm','c = (W−w)/2','('+ (50+2*n)+' − 50) ÷ 2',n),
n=>q(tr('Drawing length with unit conversion','Довжина на кресленні з перетворенням одиниць','Длина на чертеже с преобразованием единиц'),['L = '+n+' m','1 : 100'],'l','mm','l = 1000L/100',n+' × 10',10*n)]];
const W=[
[n=>q(tr('Temperature change','Зміна температури','Изменение температуры'),['T₁ = −5 °C','T₂ = '+n+' °C'],'ΔT','°C','ΔT = T₂−T₁',n+' + 5',n+5),
n=>q(tr('Total rainfall over two days','Сума опадів за два дні','Сумма осадков за два дня'),['P₁ = '+n+' mm','P₂ = 5 mm'],'P','mm','P = P₁+P₂',n+' + 5',n+5),
n=>q(tr('Daily temperature range','Добова амплітуда температури','Суточная амплитуда температуры'),['Tmax = '+(10+n)+' °C','Tmin = 10 °C'],'A','°C','A = Tmax−Tmin',(10+n)+' − 10',n),
n=>q(tr('Pressure decrease','Зниження тиску','Понижение давления'),['p₁ = 1020 hPa','p₂ = '+(1020-n)+' hPa'],'Δp','hPa','Δp = p₁−p₂','1020 − '+(1020-n),n)],
[n=>q(tr('Mean of three temperature observations','Середнє трьох вимірювань температури','Среднее трёх измерений температуры'),['T₁ = '+n+' °C','T₂ = '+(n+3)+' °C','T₃ = '+(n+6)+' °C'],'T̄','°C','T̄ = (T₁+T₂+T₃)/3','('+n+' + '+(n+3)+' + '+(n+6)+') ÷ 3',n+3),
n=>q(tr('Rainfall volume over horizontal area: 1 mm on 1 m² = 1 L','Об’єм опадів: 1 мм на 1 м² = 1 л','Объём осадков: 1 мм на 1 м² = 1 л'),['P = '+n+' mm','S = 10 m²'],'V','L','V = PS',n+' × 10',10*n),
n=>q(tr('Average precipitation rate','Середня інтенсивність опадів','Средняя интенсивность осадков'),['P = '+3*n+' mm','t = 3 h'],'r','mm/h','r = P/t',3*n+' ÷ 3',n),
n=>q(tr('Wind speed conversion','Перетворення швидкості вітру','Преобразование скорости ветра'),['v = '+5*n+' m/s'],'v','km/h','v(km/h) = 3.6v(m/s)',5*n+' × 3.6',18*n)],
[n=>q(tr('Relative humidity from vapor pressures','Відносна вологість за тиском пари','Относительная влажность по давлению пара'),['e = '+(10+n/5)+' hPa','eₛ = 20 hPa'],'RH','%','RH = e/eₛ × 100%','('+ (10+n/5)+') ÷ 20 × 100',50+n),
n=>q(tr('Pressure change per hour','Зміна тиску за годину','Изменение давления за час'),['p₀ = 1020 hPa','p₁ = '+(1020-2*n)+' hPa','t = 2 h'],'r','hPa/h','r = (p₀−p₁)/t','(1020 − '+(1020-2*n)+') ÷ 2',n),
n=>q(tr('Celsius to Fahrenheit','Цельсій у Фаренгейт','Цельсий в Фаренгейт'),['T = '+(5*n-40)+' °C'],'T','°F','F = 1.8C+32','1.8 × '+(5*n-40)+' + 32',9*n-40),
n=>q(tr('Rainfall average over equal intervals','Середня кількість опадів за рівні інтервали','Среднее количество осадков за равные интервалы'),['P₁ = '+n+' mm','P₂ = '+(n+2)+' mm','P₃ = '+(n+4)+' mm','P₄ = '+(n+6)+' mm'],'P̄','mm','P̄ = ΣP/4','('+n+' + '+(n+2)+' + '+(n+4)+' + '+(n+6)+') ÷ 4',n+3)]];
const expand=ls=>ls.map(ts=>Array.from({length:100},(_,j)=>ts[j%4](1+Math.floor(j/4))));
const banks={health:concepts(health),drawing:expand(D),geology:concepts(geology),meteorology:expand(W),archaeology:concepts(archaeology)};
window.SunlightNextBank=Object.fromEntries(Object.entries(banks).map(([s,ls])=>[s,ls.map((b,l)=>b.map((r,j)=>{if(r.options){const shift=(j*7+l)%r.options.length;r={...r,options:r.options.slice(shift).concat(r.options.slice(0,shift)),answer:(r.answer-shift+r.options.length)%r.options.length}}return {...r,id:l*100+j+1}}))]));
})();
/* Quality pass: retain one task per tested fact per level. Original variants remain above for future deliberate revision mode. */
(function(){const bank=window.SunlightNextBank;for(const subject of ["health","geology","archaeology"])bank[subject]=bank[subject].map(level=>{const map=new Map();for(const row of level){const key=JSON.stringify(row.explain);if(map.has(key)){map.get(key).aliases.push(row.id)}else{map.set(key,{...row,aliases:[row.id]})}}return Array.from(map.values())})})();
