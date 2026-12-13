/* Sunlight Education: 300 exercises per subject.
Learning references: OpenStax Introduction to Sociology 3e and Introductory Statistics 2e;
University of Notre Dame Architecture Terms; American Red Cross Home Fire Safety; CISA Secure Our World.
Original wording, numerical models and spaced-practice variants. */
(()=>{
const tr=(...x)=>x,q=(topic,givens,ask,unit,formula,calc,answer)=>({topic,givens,ask,unit,steps:[formula,calc+' = '+answer+(unit?' '+unit:'')],answer});
const parse=s=>s.trim().split('\n').map(l=>{const a=l.split('|');if(a.length!==6)throw Error(l);return [a.slice(0,3),a.slice(3)]});
const sociology=parse(`Society|Суспільство|Общество|People connected through enduring social relationships|Люди, пов’язані сталими соціальними відносинами|Люди, связанные устойчивыми социальными отношениями
Culture|Культура|Культура|Shared meanings, practices and values of a group|Спільні значення, практики й цінності групи|Общие смыслы, практики и ценности группы
Socialization|Соціалізація|Социализация|Learning the norms and roles of a society|Засвоєння норм і ролей суспільства|Усвоение норм и ролей общества
Norm|Норма|Норма|Shared expectation of behavior|Спільне очікування щодо поведінки|Общее ожидание относительно поведения
Value|Цінність|Ценность|Shared idea of what is important or desirable|Спільне уявлення про важливе або бажане|Общее представление о важном или желательном
Social role|Соціальна роль|Социальная роль|Behavior expected of a person in a social position|Поведінка, очікувана від людини в соціальній позиції|Поведение, ожидаемое от человека в социальной позиции
Status|Статус|Статус|Recognized position within a social structure|Визнана позиція в соціальній структурі|Признанная позиция в социальной структуре
Institution|Соціальна інституція|Социальный институт|Durable system of norms and roles addressing social needs|Стала система норм і ролей для суспільних потреб|Устойчивая система норм и ролей для общественных потребностей
Primary group|Первинна група|Первичная группа|Group with close and enduring personal ties|Група з близькими сталими особистими зв’язками|Группа с близкими устойчивыми личными связями
Secondary group|Вторинна група|Вторичная группа|Group organized mainly around an impersonal goal|Група, організована переважно навколо безособової мети|Группа, организованная преимущественно вокруг безличной цели
Reference group|Референтна група|Референтная группа|Group used as a standard for evaluating oneself|Група, з якою людина порівнює себе|Группа, с которой человек сравнивает себя
Social stratification|Соціальна стратифікація|Социальная стратификация|Structured inequality between social categories|Структурована нерівність між соціальними категоріями|Структурированное неравенство между социальными категориями
Social mobility|Соціальна мобільність|Социальная мобильность|Movement between social positions|Перехід між соціальними позиціями|Переход между социальными позициями
Urbanization|Урбанізація|Урбанизация|Increasing share of people living in urban areas|Зростання частки населення міст|Рост доли населения городов
Migration|Міграція|Миграция|Movement of people between places of residence|Переміщення людей між місцями проживання|Перемещение людей между местами проживания
Demography|Демографія|Демография|Study of human populations and their change|Вивчення населення та його змін|Изучение населения и его изменений
Social network|Соціальна мережа|Социальная сеть|Pattern of connections between social actors|Система зв’язків між соціальними суб’єктами|Система связей между социальными субъектами
Sanction|Санкція|Санкция|Social response that encourages or discourages behavior|Соціальна реакція, що заохочує або стримує поведінку|Социальная реакция, поощряющая или сдерживающая поведение
Deviance|Девіація|Девиация|Behavior that violates a social norm|Поведінка, що порушує соціальну норму|Поведение, нарушающее социальную норму
Ethnocentrism|Етноцентризм|Этноцентризм|Judging other cultures by one's own cultural standards|Оцінювання інших культур за стандартами власної|Оценивание других культур по стандартам собственной
Cultural relativism|Культурний релятивізм|Культурный релятивизм|Understanding practices in their own cultural context|Розуміння практик у їхньому культурному контексті|Понимание практик в их культурном контексте
Survey|Опитування|Опрос|Collecting responses through standardized questions|Збирання відповідей за стандартними запитаннями|Сбор ответов с помощью стандартных вопросов
Interview|Інтерв’ю|Интервью|Research conversation used to obtain information|Дослідницька розмова для отримання інформації|Исследовательская беседа для получения информации
Participant observation|Включене спостереження|Включённое наблюдение|Studying a group while taking part in its activities|Вивчення групи через участь у її діяльності|Изучение группы через участие в её деятельности
Sample|Вибірка|Выборка|Subset of a population selected for study|Частина генеральної сукупності, обрана для дослідження|Часть генеральной совокупности, выбранная для исследования`);
const architecture=parse(`Arch|Арка|Арка|Curved element spanning an opening|Криволінійний елемент над отвором|Криволинейный элемент над проёмом
Column|Колона|Колонна|Upright structural member often with base and capital|Вертикальний елемент, часто з базою та капітеллю|Вертикальный элемент, часто с базой и капителью
Capital|Капітель|Капитель|Uppermost portion of a column|Верхня частина колони|Верхняя часть колонны
Plinth|Плінт|Плинт|Flat block supporting a base or pedestal|Плоский блок під базою або постаментом|Плоский блок под базой или постаментом
Lintel|Перемичка|Перемычка|Horizontal member over a doorway or window|Горизонтальний елемент над дверним чи віконним отвором|Горизонтальный элемент над дверным или оконным проёмом
Buttress|Контрфорс|Контрфорс|Projecting support that reinforces a wall against thrust|Виступна опора стіни проти розпору|Выступающая опора стены против распора
Vault|Склепіння|Свод|Arched ceiling covering an interior space|Аркове перекриття внутрішнього простору|Арочное перекрытие внутреннего пространства
Dome|Купол|Купол|Rounded roof spanning a space|Округле покриття над простором|Округлое покрытие над пространством
Oculus|Окулюс|Окулюс|Circular opening in a wall or dome|Круглий отвір у стіні чи куполі|Круглое отверстие в стене или куполе
Arcade|Аркада|Аркада|Series of arches supported by columns or piers|Ряд арок на колонах або стовпах|Ряд арок на колоннах или столбах
Colonnade|Колонада|Колоннада|Row of columns supporting or defining a space|Ряд колон, що підтримує або окреслює простір|Ряд колонн, поддерживающий или очерчивающий пространство
Portico|Портик|Портик|Roofed entrance supported by columns|Критий вхід на колонах|Крытый вход на колоннах
Pediment|Фронтон|Фронтон|Classical gable above an entablature|Класичне завершення над антаблементом|Классическое завершение над антаблементом
Cornice|Карниз|Карниз|Projecting horizontal molding crowning a wall|Виступний горизонтальний профіль угорі стіни|Выступающий горизонтальный профиль вверху стены
Frieze|Фриз|Фриз|Horizontal band between architrave and cornice in a classical entablature|Горизонтальна смуга між архітравом і карнизом|Горизонтальная полоса между архитравом и карнизом
Pilaster|Пілястра|Пилястра|Shallow rectangular column-like projection from a wall|Неглибокий прямокутний виступ стіни на зразок колони|Неглубокий прямоугольный выступ стены наподобие колонны
Facade|Фасад|Фасад|Exterior face of a building|Зовнішня сторона будівлі|Внешняя сторона здания
Atrium|Атріум|Атриум|Central open or roof-lit interior space|Центральний відкритий або освітлений згори простір|Центральное открытое или освещённое сверху пространство
Nave|Нава|Неф|Main longitudinal space of a church|Головний поздовжній простір церкви|Главное продольное пространство церкви
Transept|Трансепт|Трансепт|Crosswise part of a cruciform church|Поперечна частина хрестоподібної церкви|Поперечная часть крестообразной церкви
Apse|Апсида|Апсида|Usually semicircular or polygonal recess at a church end|Зазвичай напівкруглий чи багатокутний виступ у кінці церкви|Обычно полукруглый или многоугольный выступ в конце церкви
Floor plan|План поверху|План этажа|Horizontal section showing spatial layout|Горизонтальний розріз, що показує планування|Горизонтальный разрез, показывающий планировку
Elevation|Фасадне креслення|Чертёж фасада|Orthographic drawing of a vertical face|Ортогональне креслення вертикальної сторони|Ортогональный чертёж вертикальной стороны
Section|Розріз|Разрез|Drawing showing interior through a cutting plane|Креслення внутрішньої будови через січну площину|Чертёж внутреннего устройства через секущую плоскость
Foundation|Фундамент|Фундамент|Structure transmitting building loads to the ground|Конструкція, що передає навантаження будівлі ґрунту|Конструкция, передающая нагрузки здания грунту`);
const safety=parse(`Smoke alarm|Димовий сповіщувач|Дымовой извещатель|Device that warns occupants about detected smoke|Прилад, що попереджає мешканців про виявлений дим|Прибор, предупреждающий жильцов об обнаруженном дыме
Fire escape plan|План евакуації при пожежі|План эвакуации при пожаре|Prepared routes and meeting arrangements for leaving a burning building|Заздалегідь визначені шляхи виходу та місце зустрічі|Заранее определённые пути выхода и место встречи
Meeting point|Місце збору|Место сбора|Agreed safe location outside for checking who has escaped|Узгоджене безпечне місце зовні для перевірки евакуації людей|Согласованное безопасное место снаружи для проверки эвакуации людей
Emergency exit|Аварійний вихід|Аварийный выход|Marked route out of a building in an emergency|Позначений шлях виходу з будівлі при небезпеці|Обозначенный путь выхода из здания при опасности
Evacuation|Евакуація|Эвакуация|Moving people away from a dangerous area|Переміщення людей із небезпечної зони|Перемещение людей из опасной зоны
Emergency services|Екстрені служби|Экстренные службы|Professional responders called to urgent incidents|Професійні служби реагування на невідкладні події|Профессиональные службы реагирования на неотложные происшествия
Emergency alert|Екстрене сповіщення|Экстренное оповещение|Official warning about a danger or urgent situation|Офіційне попередження про небезпеку чи невідкладну ситуацію|Официальное предупреждение об опасности или неотложной ситуации
Emergency kit|Аварійний запас|Аварийный запас|Prepared essential supplies for disruptions|Заздалегідь зібрані необхідні запаси на випадок перебоїв|Заранее собранные необходимые запасы на случай перебоев
Flashlight|Ліхтарик|Фонарик|Portable light useful during power outages|Переносне світло, корисне при зникненні електрики|Переносной источник света, полезный при отключении электричества
First aid kit|Аптечка першої допомоги|Аптечка первой помощи|Collection of basic supplies for initial assistance|Набір базових засобів для початкової допомоги|Набор базовых средств для первоначальной помощи
Seat belt|Ремінь безпеки|Ремень безопасности|Vehicle restraint that helps protect occupants in a crash|Утримувальний засіб, що допомагає захистити людей при зіткненні|Удерживающее средство, помогающее защитить людей при столкновении
Helmet|Шолом|Шлем|Protective headgear designed for a specific activity|Захисний головний убір для певної діяльності|Защитный головной убор для определённой деятельности
Life jacket|Рятувальний жилет|Спасательный жилет|Wearable flotation device intended to help keep a person afloat|Натільний засіб плавучості, що допомагає триматися на воді|Нательное средство плавучести, помогающее держаться на воде
Reflector|Світловідбивач|Светоотражатель|Material reflecting light back toward its source to improve visibility|Матеріал, що відбиває світло до джерела для кращої видимості|Материал, отражающий свет к источнику для лучшей видимости
Hazard|Небезпечний чинник|Опасный фактор|Potential source of injury or damage|Потенційне джерело травми або шкоди|Потенциальный источник травмы или ущерба
Risk|Ризик|Риск|Combination of likelihood and severity of possible harm|Поєднання ймовірності й тяжкості можливої шкоди|Сочетание вероятности и тяжести возможного вреда
Safety drill|Тренування з безпеки|Тренировка по безопасности|Practice of procedures before a real emergency|Відпрацювання дій до справжньої надзвичайної ситуації|Отработка действий до настоящей чрезвычайной ситуации
Phishing|Фішинг|Фишинг|Deceptive message attempting to obtain data or induce unsafe clicks|Оманливе повідомлення для отримання даних або небезпечних переходів|Обманное сообщение для получения данных или опасных переходов
Password manager|Менеджер паролів|Менеджер паролей|Tool for storing and generating unique passwords|Інструмент зберігання та створення унікальних паролів|Инструмент хранения и создания уникальных паролей
Multifactor authentication|Багатофакторна автентифікація|Многофакторная аутентификация|Account verification using more than one category of evidence|Перевірка облікового запису за кількома категоріями доказів|Проверка учётной записи по нескольким категориям подтверждений
Software update|Оновлення програм|Обновление программ|New software version that may repair security weaknesses|Нова версія програми, що може виправити вразливості|Новая версия программы, которая может исправить уязвимости
Backup|Резервна копія|Резервная копия|Separate copy of data for recovery after loss|Окрема копія даних для відновлення після втрати|Отдельная копия данных для восстановления после потери
Malware|Шкідливе ПЗ|Вредоносное ПО|Software designed to harm or compromise systems|Програми, створені для шкоди чи компрометації систем|Программы, созданные для причинения вреда или компрометации систем
Privacy|Приватність|Конфиденциальность|Control and protection of personal information|Контроль і захист особистої інформації|Контроль и защита личной информации
Reporting phishing|Повідомлення про фішинг|Сообщение о фишинге|Flagging suspicious messages through trusted reporting channels without opening links|Позначення підозрілих повідомлень через довірені канали без відкриття посилань|Отметка подозрительных сообщений через доверенные каналы без открытия ссылок`);
const join=(a,b)=>a.map((x,i)=>x+' — '+b[i]);
const mc=(topic,options,explain,localizedGivens=[])=>({topic,options,answer:0,explain,localizedGivens,givens:[],steps:[],ask:'',unit:''});
function concepts(data){const levels=[[],[],[]];for(let j=0;j<25;j++)for(let v=0;v<4;v++){const [a,b]=data[j],ix=[j,(j+1+v)%25,(j+7+v)%25,(j+13+v)%25],exp=join(a,b);levels[0].push(mc(tr('Identify the concept','Визначте поняття','Определите понятие'),ix.map(k=>data[k][0]),exp,[b]));levels[1].push(mc(tr('Choose the definition','Оберіть визначення','Выберите определение'),ix.map(k=>data[k][1]),exp,[a]));levels[2].push(mc(tr('Choose the correct pair','Оберіть правильну пару','Выберите правильную пару'),[exp,...ix.slice(1).map((k,m)=>join(data[k][0],data[(k+2+m+v)%25][1]))],exp))}return levels}
const S=[
[n=>q(tr('Arithmetic mean','Середнє арифметичне','Среднее арифметическое'),[[n,n+2,n+4].join(', ')],'x̄','','x̄ = Σx/3','('+n+' + '+(n+2)+' + '+(n+4)+') ÷ 3',n+2),
n=>q(tr('Median of five observations','Медіана п’яти спостережень','Медиана пяти наблюдений'),[[n+4,n,n+8,n+2,n+6].join(', ')],'Me','','Me = sorted value 3',''+n+' + 4',n+4),
n=>q(tr('Range of observations','Розмах спостережень','Размах наблюдений'),[[5,n+10,9,6].join(', ')],'R','','R = max − min',(n+10)+' − 5',n+5),
n=>q(tr('Probability of drawing a red ball (uniform draw)','Імовірність витягнути червону кулю (рівноймовірно)','Вероятность вытянуть красный шар (равновероятно)'),['N = 100','N(red) = '+n],'P','%','P = N(red)/N × 100%',n+' ÷ 100 × 100',n)],
[n=>q(tr('Weighted mean','Зважене середнє','Взвешенное среднее'),['x₁ = '+n,'w₁ = 1','x₂ = '+(n+6),'w₂ = 2'],'x̄','','x̄ = (x₁+2x₂)/3','('+n+' + 2 × '+(n+6)+') ÷ 3',n+4),
n=>q(tr('Median of four observations','Медіана чотирьох спостережень','Медиана четырёх наблюдений'),[[n+8,n+2,n,n+4].join(', ')],'Me','','Me = (x₂+x₃)/2','('+ (n+2)+' + '+(n+4)+') ÷ 2',n+3),
n=>q(tr('Complement probability','Імовірність протилежної події','Вероятность противоположного события'),['P(A) = '+n+'%'],'P(not A)','%','P(not A) = 100% − P(A)','100 − '+n,100-n),
n=>q(tr('Relative frequency','Відносна частота','Относительная частота'),['f = '+2*n,'N = 100'],'r','%','r = f/N × 100%',2*n+' ÷ 100 × 100',2*n)],
[n=>q(tr('Independent events: both occur','Незалежні події: обидві відбудуться','Независимые события: обе произойдут'),['P(A) = '+2*n+'%','P(B) = 50%'],'P(A∩B)','%','P(A∩B) = P(A)P(B)',2*n+' × 50 ÷ 100',n),
n=>q(tr('Mutually exclusive events: either occurs','Несумісні події: відбудеться одна з них','Несовместные события: произойдёт одна из них'),['P(A) = '+n+'%','P(B) = 30%'],'P(A∪B)','%','P(A∪B) = P(A)+P(B)',n+' + 30',n+30),
n=>q(tr('Population variance of two values','Дисперсія генеральної сукупності з двох значень','Дисперсия генеральной совокупности из двух значений'),['x₁ = 0','x₂ = '+2*n,'μ = '+n],'σ²','','σ² = ((x₁−μ)²+(x₂−μ)²)/2','('+n+' × '+n+' + '+n+' × '+n+') ÷ 2',n*n),
n=>q(tr('Expected value of a random variable','Математичне сподівання випадкової величини','Математическое ожидание случайной величины'),['x₁ = 0; p₁ = 0.5','x₂ = '+2*n+'; p₂ = 0.5'],'E(X)','','E(X) = Σxp','0 × 0.5 + '+2*n+' × 0.5',n)]];
const expand=ls=>ls.map(ts=>Array.from({length:100},(_,j)=>ts[j%4](1+Math.floor(j/4))));
const banks={sociology:concepts(sociology),statistics:expand(S),architecture:concepts(architecture),safety:concepts(safety)};
window.SunlightCompleteBank=Object.fromEntries(Object.entries(banks).map(([s,ls])=>[s,ls.map((b,l)=>b.map((r,j)=>{if(r.options){const shift=(j*7+l)%r.options.length;r={...r,options:r.options.slice(shift).concat(r.options.slice(0,shift)),answer:(r.answer-shift+r.options.length)%r.options.length}}return {...r,id:l*100+j+1}}))]));
})();
/* Quality pass: retain one task per tested fact per level. Original variants remain above for future deliberate revision mode. */
(function(){const bank=window.SunlightCompleteBank;for(const subject of ["sociology","architecture","safety"])bank[subject]=bank[subject].map(level=>{const map=new Map();for(const row of level){const key=JSON.stringify(row.explain);if(map.has(key)){map.get(key).aliases.push(row.id)}else{map.set(key,{...row,aliases:[row.id]})}}return Array.from(map.values())})})();
