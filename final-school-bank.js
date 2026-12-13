/* Sunlight Education — original exercises. 300 per subject, three levels.
References: OpenStax Prealgebra and Physics; Open Music Theory; National Gallery of Art;
Poetry Foundation glossary. Author/work and artist/work matching uses a curated starter set. */
(function(){
const tr=(en,uk,ru)=>[en,uk,ru];
const q=(topic,givens,ask,unit,formula,calc,answer)=>({topic,givens,ask,unit,steps:[formula,calc+' = '+answer+(unit?' '+unit:'')],answer});
const mc=(topic,opts,answer,explain,localizedGivens=[])=>({topic,givens:[],localizedGivens,options:opts,answer,steps:[],explain,ask:'',unit:''});
const G=[
[
n=>q(tr('Square perimeter','Периметр квадрата','Периметр квадрата'),['a = '+n+' cm'],'P','cm','P = 4a','4 × '+n,4*n),
n=>q(tr('Rectangle area','Площа прямокутника','Площадь прямоугольника'),['a = '+n+' cm','b = 6 cm'],'S','cm²','S = ab',n+' × 6',6*n),
n=>q(tr('Triangle: third angle','Третій кут трикутника','Третий угол треугольника'),['α = '+(n+20)+'°','β = 60°'],'γ','°','γ = 180° − α − β','180 − '+(n+20)+' − 60',100-n),
n=>q(tr('Equilateral triangle perimeter','Периметр рівностороннього трикутника','Периметр равностороннего треугольника'),['a = '+n+' cm'],'P','cm','P = 3a','3 × '+n,3*n)
],[
n=>q(tr('Triangle area','Площа трикутника','Площадь треугольника'),['b = '+2*n+' cm','h = 5 cm'],'S','cm²','S = bh/2',2*n+' × 5 ÷ 2',5*n),
n=>q(tr('Trapezoid area','Площа трапеції','Площадь трапеции'),['a = '+n+' cm','b = '+(n+4)+' cm','h = 6 cm'],'S','cm²','S = (a+b)h/2','('+n+' + '+(n+4)+') × 6 ÷ 2',6*n+12),
n=>q(tr('Rectangular prism volume','Об’єм прямокутного паралелепіпеда','Объём прямоугольного параллелепипеда'),['a = '+n+' cm','b = 3 cm','c = 4 cm'],'V','cm³','V = abc',n+' × 3 × 4',12*n),
n=>q(tr('Regular polygon: sum of interior angles','Сума внутрішніх кутів правильного многокутника','Сумма внутренних углов правильного многоугольника'),['n = '+(n+2)],'Σ','°','Σ = (n−2)180°',n+' × 180',n*180)
],[
n=>q(tr('Right triangle hypotenuse','Гіпотенуза прямокутного трикутника','Гипотенуза прямоугольного треугольника'),['a = '+3*n+' cm','b = '+4*n+' cm'],'c','cm','c = √(a²+b²) = 5n','5 × '+n,5*n),
n=>q(tr('Cube surface area','Площа поверхні куба','Площадь поверхности куба'),['a = '+n+' cm'],'S','cm²','S = 6a²','6 × '+n+' × '+n,6*n*n),
n=>q(tr('Similar figures: area scale','Подібні фігури: масштаб площі','Подобные фигуры: масштаб площади'),['S₁ = '+n+' cm²','k = 3'],'S₂','cm²','S₂ = S₁k²',n+' × 9',n*9),
n=>q(tr('Cylinder volume (use π = 3.14)','Об’єм циліндра (π = 3.14)','Объём цилиндра (π = 3.14)'),['r = 5 cm','h = '+4*n+' cm'],'V','cm³','V = πr²h','314 × '+n,314*n)
]];
const M=[
[
n=>q(tr('Quarter notes to eighth notes','Чверті у восьмі ноти','Четверти в восьмые ноты'),['♩ × '+n,'♩ = 2 ♪'],'♪','','N = 2q',n+' × 2',2*n),
n=>q(tr('Beats in 4/4 bars','Долі в тактах 4/4','Доли в тактах 4/4'),[n+' × 4/4'],'N','','N = 4m',n+' × 4',4*n),
n=>q(tr('Half notes in quarter-note beats','Половинні ноти у чвертях','Половинные ноты в четвертях'),['𝅗𝅥 × '+n,'𝅗𝅥 = 2 ♩'],'♩','','N = 2h',n+' × 2',2*n),
n=>q(tr('Piano octave distance in semitones','Відстань між октавами в півтонах','Расстояние между октавами в полутонах'),['N = '+n+' oct.','1 oct. = 12'],'S','','S = 12N',n+' × 12',12*n)
],[
n=>q(tr('Dotted quarter notes in eighth-note units','Чверті з крапкою у восьмих','Четверти с точкой в восьмых'),['♩. × '+n,'♩. = 3 ♪'],'♪','','N = 3q',n+' × 3',3*n),
n=>q(tr('Constant tempo: 120 quarter-note beats per minute','Сталий темп: 120 чвертей за хвилину','Постоянный темп: 120 четвертей в минуту'),['♩ = 120 BPM','t = '+n+' min'],'N','','N = BPM × t','120 × '+n,120*n),
n=>q(tr('Duration at 60 quarter-note beats per minute','Тривалість при 60 чвертях за хвилину','Длительность при 60 четвертях в минуту'),['♩ = 60 BPM','N = '+4*n+' ♩'],'t','s','t = 60N/BPM',4*n+' × 60 ÷ 60',4*n),
n=>q(tr('Sixteenth notes in complete 3/4 bars','Шістнадцяті ноти у повних тактах 3/4','Шестнадцатые ноты в полных тактах 3/4'),[n+' × 3/4','♩ = 4 𝅘𝅥𝅯'],'𝅘𝅥𝅯','','N = 12m',n+' × 12',12*n)
],[
n=>q(tr('Duration of complete 4/4 bars at 120 BPM','Тривалість тактів 4/4 при 120 BPM','Длительность тактов 4/4 при 120 BPM'),[n+' × 4/4','♩ = 120 BPM'],'t','s','t = 4m × 60/120',n+' × 2',2*n),
n=>q(tr('Mixed note values in eighth-note units','Змішані тривалості у восьмих','Смешанные длительности в восьмых'),[n+' × 𝅗𝅥','3 × ♩','2 × ♪'],'♪','','N = 4h + 2q + e','4 × '+n+' + 6 + 2',4*n+8),
n=>q(tr('Equal temperament: octaves and semitones','Рівномірна темперація: октави й півтони','Равномерная темперация: октавы и полутона'),[n+' oct.','+ 7 semitones'],'S','','S = 12N + 7','12 × '+n+' + 7',12*n+7),
n=>q(tr('Compound meter 6/8: eighth notes in complete bars','Складний розмір 6/8: восьмі ноти в повних тактах','Сложный размер 6/8: восьмые ноты в полных тактах'),[n+' × 6/8','4 × 3/8'],'♪','','N = 6m + 3k','6 × '+n+' + 12',6*n+12)
]];
const T=[
[
n=>q(tr('Ideal lever: equal arms','Ідеальний важіль: рівні плечі','Идеальный рычаг: равные плечи'),['F₁ = '+n+' N','l₁ = l₂'],'F₂','N','F₁l₁ = F₂l₂',n+' × 1',n),
n=>q(tr('Material cut into equal pieces (no loss)','Матеріал розрізано порівну (без втрат)','Материал разрезан поровну (без потерь)'),['L = '+4*n+' cm','N = 4'],'l','cm','l = L/N',4*n+' ÷ 4',n),
n=>q(tr('Total assembly time','Загальний час складання','Общее время сборки'),['N = '+n,'t₁ = 5 min'],'t','min','t = Nt₁',n+' × 5',5*n),
n=>q(tr('Ideal transmission: output speed half of input','Ідеальна передача: вихідна швидкість удвічі менша','Идеальная передача: выходная скорость вдвое меньше'),['ω₁ = '+20*n+' rpm','i = 2'],'ω₂','rpm','ω₂ = ω₁/i',20*n+' ÷ 2',10*n)
],[
n=>q(tr('Ideal lever in equilibrium','Ідеальний важіль у рівновазі','Идеальный рычаг в равновесии'),['F₁ = '+n+' N','l₁ = 30 cm','l₂ = 10 cm'],'F₂','N','F₂ = F₁l₁/l₂',n+' × 3',3*n),
n=>q(tr('Gear pair: output speed magnitude','Зубчаста пара: модуль вихідної швидкості','Зубчатая пара: модуль выходной скорости'),['z₁ = 20','z₂ = 40','ω₁ = '+20*n+' rpm'],'ω₂','rpm','ω₂ = ω₁z₁/z₂',20*n+' ÷ 2',10*n),
n=>q(tr('Ideal pulley: two supporting strands','Ідеальний блок: дві несучі гілки','Идеальный блок: две несущие ветви'),['F(load) = '+10*n+' N','N = 2'],'F','N','F = F(load)/2',10*n+' ÷ 2',5*n),
n=>q(tr('Production output at constant rate','Випуск продукції за сталої швидкості','Выпуск продукции при постоянной скорости'),['r = '+n+' /min','t = 30 min'],'N','','N = rt',n+' × 30',30*n)
],[
n=>q(tr('Ideal two-stage gear reduction','Ідеальна двоступенева редукція','Идеальная двухступенчатая редукция'),['ω₁ = '+60*n+' rpm','i₁ = 2','i₂ = 3'],'ω₃','rpm','ω₃ = ω₁/(i₁i₂)',60*n+' ÷ 6',10*n),
n=>q(tr('Ideal inclined plane (no friction)','Ідеальна похила площина (без тертя)','Идеальная наклонная плоскость (без трения)'),['F(load) = '+20*n+' N','L = 4 m','h = 1 m'],'F','N','F = F(load)h/L',20*n+' ÷ 4',5*n),
n=>q(tr('Machine efficiency','ККД механізму','КПД механизма'),['Wᵢₙ = 1000 J','Wₒᵤₜ = '+(500+10*n)+' J'],'η','%','η = Wₒᵤₜ/Wᵢₙ × 100%',(500+10*n)+' ÷ 10',50+n),
n=>q(tr('Material cost, including 10% reserve','Вартість матеріалу з 10% запасом','Стоимость материала с 10% запасом'),['N = '+10*n,'p = 5','reserve = 10%'],'C','','C = N × 1.1 × p',11*n+' × 5',55*n)
]];
const books=[
['Homer','Гомер','Гомер','Iliad','Іліада','Илиада'],
['Dante Alighieri','Данте Аліг’єрі','Данте Алигьери','Divine Comedy','Божественна комедія','Божественная комедия'],
['William Shakespeare','Вільям Шекспір','Уильям Шекспир','Hamlet','Гамлет','Гамлет'],
['Miguel de Cervantes','Мігель де Сервантес','Мигель де Сервантес','Don Quixote','Дон Кіхот','Дон Кихот'],
['Daniel Defoe','Даніель Дефо','Даниэль Дефо','Robinson Crusoe','Робінзон Крузо','Робинзон Крузо'],
['Jonathan Swift','Джонатан Свіфт','Джонатан Свифт','Gulliver’s Travels','Мандри Гуллівера','Путешествия Гулливера'],
['Jane Austen','Джейн Остін','Джейн Остин','Pride and Prejudice','Гордість і упередження','Гордость и предубеждение'],
['Mary Shelley','Мері Шеллі','Мэри Шелли','Frankenstein','Франкенштейн','Франкенштейн'],
['Victor Hugo','Віктор Гюго','Виктор Гюго','Les Misérables','Знедолені','Отверженные'],
['Alexandre Dumas (père)','Александр Дюма (батько)','Александр Дюма (отец)','The Three Musketeers','Три мушкетери','Три мушкетёра'],
['Charles Dickens','Чарльз Дікенс','Чарльз Диккенс','Oliver Twist','Олівер Твіст','Оливер Твист'],
['Charlotte Brontë','Шарлотта Бронте','Шарлотта Бронте','Jane Eyre','Джейн Ейр','Джейн Эйр'],
['Emily Brontë','Емілі Бронте','Эмили Бронте','Wuthering Heights','Буремний перевал','Грозовой перевал'],
['Jules Verne','Жуль Верн','Жюль Верн','Around the World in Eighty Days','Навколо світу за 80 днів','Вокруг света за 80 дней'],
['Lewis Carroll','Льюїс Керролл','Льюис Кэрролл','Alice’s Adventures in Wonderland','Аліса в Країні Див','Алиса в Стране чудес'],
['Mark Twain','Марк Твен','Марк Твен','The Adventures of Tom Sawyer','Пригоди Тома Соєра','Приключения Тома Сойера'],
['Robert Louis Stevenson','Роберт Луїс Стівенсон','Роберт Льюис Стивенсон','Treasure Island','Острів скарбів','Остров сокровищ'],
['Oscar Wilde','Оскар Вайльд','Оскар Уайльд','The Picture of Dorian Gray','Портрет Доріана Ґрея','Портрет Дориана Грея'],
['Arthur Conan Doyle','Артур Конан Дойл','Артур Конан Дойл','The Hound of the Baskervilles','Собака Баскервілів','Собака Баскервилей'],
['Jack London','Джек Лондон','Джек Лондон','White Fang','Біле Ікло','Белый Клык'],
['Franz Kafka','Франц Кафка','Франц Кафка','The Metamorphosis','Перевтілення','Превращение'],
['Antoine de Saint-Exupéry','Антуан де Сент-Екзюпері','Антуан де Сент-Экзюпери','The Little Prince','Маленький принц','Маленький принц'],
['Ernest Hemingway','Ернест Гемінґвей','Эрнест Хемингуэй','The Old Man and the Sea','Старий і море','Старик и море'],
['George Orwell','Джордж Орвелл','Джордж Оруэлл','Animal Farm','Колгосп тварин','Скотный двор'],
['Taras Shevchenko','Тарас Шевченко','Тарас Шевченко','Kobzar','Кобзар','Кобзар']];
const art=[
['Leonardo da Vinci','Леонардо да Вінчі','Леонардо да Винчи','Mona Lisa','Мона Ліза','Мона Лиза'],
['Michelangelo','Мікеланджело','Микеланджело','David (marble sculpture, Florence)','Давид (мармурова скульптура, Флоренція)','Давид (мраморная скульптура, Флоренция)'],
['Raphael','Рафаель','Рафаэль','The School of Athens','Афінська школа','Афинская школа'],
['Sandro Botticelli','Сандро Боттічеллі','Сандро Боттичелли','The Birth of Venus','Народження Венери','Рождение Венеры'],
['Jan van Eyck','Ян ван Ейк','Ян ван Эйк','Arnolfini Portrait','Портрет подружжя Арнольфіні','Портрет четы Арнольфини'],
['Hieronymus Bosch','Ієронім Босх','Иероним Босх','The Garden of Earthly Delights','Сад земних насолод','Сад земных наслаждений'],
['Albrecht Dürer','Альбрехт Дюрер','Альбрехт Дюрер','Melencolia I','Меланхолія I','Меланхолия I'],
['Pieter Bruegel the Elder','Пітер Брейгель Старший','Питер Брейгель Старший','The Hunters in the Snow','Мисливці на снігу','Охотники на снегу'],
['Caravaggio','Караваджо','Караваджо','The Calling of Saint Matthew','Покликання апостола Матвія','Призвание апостола Матфея'],
['Diego Velázquez','Дієго Веласкес','Диего Веласкес','Las Meninas','Меніни','Менины'],
['Rembrandt','Рембрандт','Рембрандт','The Night Watch','Нічна варта','Ночной дозор'],
['Johannes Vermeer','Ян Вермер','Ян Вермеер','Girl with a Pearl Earring','Дівчина з перловою сережкою','Девушка с жемчужной серёжкой'],
['Francisco Goya','Франсіско Гоя','Франсиско Гойя','The Third of May 1808','Третє травня 1808 року','Третье мая 1808 года'],
['Eugène Delacroix','Ежен Делакруа','Эжен Делакруа','Liberty Leading the People','Свобода, що веде народ','Свобода, ведущая народ'],
['Hokusai','Кацусіка Хокусай','Кацусика Хокусай','The Great Wave off Kanagawa','Велика хвиля в Канаґаві','Большая волна в Канагаве'],
['Édouard Manet','Едуар Мане','Эдуар Мане','Olympia','Олімпія','Олимпия'],
['Claude Monet','Клод Моне','Клод Моне','Impression, Sunrise','Враження. Схід сонця','Впечатление. Восход солнца'],
['Vincent van Gogh','Вінсент ван Гог','Винсент ван Гог','The Starry Night','Зоряна ніч','Звёздная ночь'],
['Georges Seurat','Жорж Сера','Жорж Сёра','A Sunday Afternoon on the Island of La Grande Jatte','Недільний день на острові Гранд-Жатт','Воскресный день на острове Гранд-Жатт'],
['Edvard Munch','Едвард Мунк','Эдвард Мунк','The Scream','Крик','Крик'],
['Gustav Klimt','Густав Клімт','Густав Климт','The Kiss (painting)','Поцілунок (картина)','Поцелуй (картина)'],
['Pablo Picasso','Пабло Пікассо','Пабло Пикассо','Guernica','Герніка','Герника'],
['Salvador Dalí','Сальвадор Далі','Сальвадор Дали','The Persistence of Memory','Постійність пам’яті','Постоянство памяти'],
['Grant Wood','Грант Вуд','Грант Вуд','American Gothic','Американська готика','Американская готика'],
['Frida Kahlo','Фріда Кало','Фрида Кало','The Two Fridas','Дві Фріди','Две Фриды']];
const terms=[
[tr('Comparison using like/as or equivalents','Порівняння зі словами як, мов','Сравнение со словами как, словно'),tr('Simile','Порівняння','Сравнение')],
[tr('Figurative identification of one thing with another','Перенесення назви за подібністю','Перенос названия по сходству'),tr('Metaphor','Метафора','Метафора')],
[tr('Deliberate exaggeration','Навмисне перебільшення','Намеренное преувеличение'),tr('Hyperbole','Гіпербола','Гипербола')],
[tr('Giving human qualities to nonhuman things','Надання людських рис неживим предметам','Наделение нечеловеческих объектов человеческими чертами'),tr('Personification','Уособлення','Олицетворение')],
[tr('Repetition of initial consonant sounds','Повтор початкових приголосних звуків','Повтор начальных согласных звуков'),tr('Alliteration','Алітерація','Аллитерация')],
[tr('Imitation of sounds through words','Імітація звуків словами','Подражание звукам словами'),tr('Onomatopoeia','Звуконаслідування','Звукоподражание')],
[tr('A traditional fourteen-line poem','Традиційний вірш із чотирнадцяти рядків','Традиционное стихотворение из четырнадцати строк'),tr('Sonnet','Сонет','Сонет')],
[tr('A stanza of four lines','Строфа з чотирьох рядків','Строфа из четырёх строк'),tr('Quatrain','Катрен','Катрен')],
[tr('A stanza of three lines','Строфа з трьох рядків','Строфа из трёх строк'),tr('Tercet','Терцет','Терцет')],
[tr('Two consecutive lines forming a unit','Два послідовні рядки, що утворюють єдність','Две последовательные строки, образующие целое'),tr('Couplet','Двовірш','Двустишие')]];
const artTerms=[
[tr('A continuous mark connecting points','Неперервний слід, що з’єднує точки','Непрерывный след, соединяющий точки'),tr('Line','Лінія','Линия')],
[tr('A two-dimensional enclosed area','Двовимірна замкнена ділянка','Двумерная замкнутая область'),tr('Shape','Площинна форма','Плоская форма')],
[tr('Three-dimensional shape','Тривимірна форма','Трёхмерная форма'),tr('Form','Об’ємна форма','Объёмная форма')],
[tr('Surface quality, actual or implied','Якість поверхні, реальна або уявна','Качество поверхности, реальное или изображённое'),tr('Texture','Фактура','Фактура')],
[tr('Lightness or darkness of a tone','Світлість або темність тону','Светлота или темнота тона'),tr('Value','Тональна світлість','Тональная светлота')],
[tr('Area around and between forms','Ділянка навколо та між формами','Область вокруг и между формами'),tr('Space','Простір','Пространство')],
[tr('Repeated visual motif','Повторюваний візуальний мотив','Повторяющийся визуальный мотив'),tr('Pattern','Візерунок','Узор')],
[tr('Visual center of attention','Візуальний центр уваги','Визуальный центр внимания'),tr('Emphasis','Акцент','Акцент')],
[tr('Relative size of parts to one another','Співвідношення розмірів частин','Соотношение размеров частей'),tr('Proportion','Пропорція','Пропорция')],
[tr('Illusion of depth using converging lines','Ілюзія глибини за допомогою збіжних ліній','Иллюзия глубины с помощью сходящихся линий'),tr('Linear perspective','Лінійна перспектива','Линейная перспектива')]];
const join=(a,b)=>a.map((s,i)=>s+' — '+b[i]);
function cultural(rows,defs,kind){
const people=rows.map(r=>r.slice(0,3)),works=rows.map(r=>r.slice(3)),len=rows.length;
const words=kind==='literature'?{
who:tr('Who wrote this work?','Хто написав цей твір?','Кто написал это произведение?'),
which:tr('Which work is by this author?','Який твір належить цьому автору?','Какое произведение принадлежит этому автору?'),
match:tr('Choose the correct author–work pair','Оберіть правильну пару автор — твір','Выберите правильную пару автор — произведение')
}:{
who:tr('Who created this artwork?','Хто створив цей твір мистецтва?','Кто создал это произведение искусства?'),
which:tr('Which artwork is by this artist?','Який твір створив цей митець?','Какое произведение создал этот художник?'),
match:tr('Choose the correct artist–artwork pair','Оберіть правильну пару митець — твір','Выберите правильную пару художник — произведение')
};
const pick=(j,v)=>[j,(j+1+v)%len,(j+7+v)%len,(j+13+v)%len];
const levels=[[],[],[]];
for(let j=0;j<len;j++)for(let v=0;v<3;v++){
const ix=pick(j,v);
levels[0].push(mc(words.who,ix.map(k=>people[k]),0,join(people[j],works[j]),[works[j]]));
levels[1].push(mc(words.which,ix.map(k=>works[k]),0,join(people[j],works[j]),[people[j]]));
levels[2].push(mc(words.match,[join(people[j],works[j]),...ix.slice(1).map((k,m)=>join(people[k],works[(k+3+m+v)%len]))],0,join(people[j],works[j])));
}
for(let l=0;l<3;l++)for(let j=0;j<25;j++){
const k=j%defs.length,v=Math.floor(j/defs.length),d=defs[k],others=[1+v,4+v,7+v].map(z=>defs[(k+z)%defs.length]);
if(l===0)levels[l].push(mc(tr('Identify the term','Визначте термін','Определите термин'),[d[1],...others.map(x=>x[1])],0,join(d[1],d[0]),[d[0]]));
else if(l===1)levels[l].push(mc(tr('Choose the definition','Оберіть визначення','Выберите определение'),[d[0],...others.map(x=>x[0])],0,join(d[1],d[0]),[d[1]]));
else levels[l].push(mc(tr('Choose the correct term–definition pair','Оберіть правильну пару термін — визначення','Выберите правильную пару термин — определение'),[join(d[1],d[0]),...others.map((x,m)=>join(x[1],defs[(k+2+v+m)%defs.length][0]))],0,join(d[1],d[0])));
}
return levels}
const expand=levels=>levels.map(ts=>Array.from({length:100},(_,j)=>ts[j%4](1+Math.floor(j/4))));
const banks={geometry:expand(G),literature:cultural(books,terms,'literature'),music:expand(M),art:cultural(art,artTerms,'art'),technology:expand(T)};
window.SunlightFinalBank=Object.fromEntries(Object.entries(banks).map(([s,levels])=>[s,levels.map((b,l)=>b.map((r,j)=>{if(r.options){const shift=(j*7+l)%r.options.length;r={...r,options:r.options.slice(shift).concat(r.options.slice(0,shift)),answer:(r.answer-shift+r.options.length)%r.options.length}}return {...r,id:l*100+j+1}}))]));
})();
/* Quality pass: retain one task per tested fact per level. Original variants remain above for future deliberate revision mode. */
(function(){const bank=window.SunlightFinalBank;for(const subject of ["literature","art"])bank[subject]=bank[subject].map(level=>{const map=new Map();for(const row of level){const key=JSON.stringify(row.explain);if(map.has(key)){map.get(key).aliases.push(row.id)}else{map.set(key,{...row,aliases:[row.id]})}}return Array.from(map.values())})})();

/* Cross-level diversity revision */
(function rebuild(bank, additions){for(const [subject,raw] of Object.entries(additions)){const old=bank[subject],groups=new Map();for(let l=0;l<3;l++)for(const r of old[l]){const k=JSON.stringify(r.explain);if(!groups.has(k))groups.set(k,[]);groups.get(k).push({l,r})}const levels=[[],[],[]];let j=0;for(const group of groups.values()){const l=j++%3;const r=(group.find(x=>x.l===l)||group[0]).r;levels[l].push({...r,aliases:[...new Set(group.flatMap(x=>[x.r.id,...(x.r.aliases||[])]))]})}const a=raw.trim().split('\n').map(x=>x.split('|'));if(a.length%4||a.some(x=>x.length!==6||x.some(v=>!v.trim())))throw Error(subject+' input');for(let i=0;i<a.length;i++){const l=Math.floor(i/4)%3,start=4*Math.floor(i/4),choices=[0,1,2,3].map(v=>a[start+(i%4+v)%4].slice(3));const shift=(i*3+l)%4;const opts=choices.slice(shift).concat(choices.slice(0,shift));const answer=(4-shift)%4;levels[l].push({id:301+i,topic:a[i].slice(0,3),givens:[],localizedGivens:[],options:opts,answer,explain:a[i].slice(3),steps:[],ask:'',unit:''})}bank[subject]=levels.map(l=>{const fresh=l.filter(r=>r.id>=301),base=l.filter(r=>r.id<301),out=[];for(let i=0;i<Math.max(fresh.length,base.length);i++){if(i<fresh.length)out.push(fresh[i]);if(i<base.length)out.push(base[i])}return out});}})(window.SunlightFinalBank,{"literature":"In which work do the characters Romeo and Juliet appear?|У якому творі діють Ромео і Джульєтта?|В каком произведении действуют Ромео и Джульетта?|Romeo and Juliet|Ромео і Джульєтта|Ромео и Джульетта\nWhich novel follows the sailor Ishmael on a whaling voyage?|У якому романі моряк Ізмаїл вирушає на китобійний промисел?|В каком романе моряк Измаил отправляется на китобойный промысел?|Moby-Dick|Мобі Дік|Моби Дик\nIn which novel is Elizabeth Bennet a central character?|У якому романі Елізабет Беннет є головною героїнею?|В каком романе Элизабет Беннет — главная героиня?|Pride and Prejudice|Гордість і упередження|Гордость и предубеждение\nWhich novel features Captain Nemo aboard the Nautilus?|У якому романі капітан Немо перебуває на «Наутілусі»?|В каком романе капитан Немо находится на «Наутилусе»?|Twenty Thousand Leagues Under the Seas|Двадцять тисяч льє під водою|Двадцать тысяч льё под водой\nA narrator says “I opened the door.” Which narrative perspective is used?|Оповідач каже: «Я відчинив двері». Яка це перспектива?|Рассказчик говорит: «Я открыл дверь». Какова перспектива повествования?|First person|Перша особа|Первое лицо\nA story addresses its central character as “you.” Which perspective is this?|У творі до головного героя звертаються «ти». Яка це перспектива?|В произведении к главному герою обращаются «ты». Какова перспектива?|Second person|Друга особа|Второе лицо\nA narrator reveals the private thoughts of several characters. What kind of narrator is this?|Оповідач розкриває думки кількох персонажів. Який це оповідач?|Рассказчик раскрывает мысли нескольких персонажей. Какой это рассказчик?|Third-person omniscient|Всезнаючий оповідач від третьої особи|Всеведущий рассказчик от третьего лица\nA third-person narrator reveals only one character's inner thoughts. What perspective is this?|Оповідач від третьої особи розкриває думки лише одного героя. Яка це перспектива?|Рассказчик от третьего лица раскрывает мысли только одного героя. Какова перспектива?|Third-person limited|Обмежена перспектива третьої особи|Ограниченная перспектива третьего лица\nA novel briefly returns to a childhood event before continuing the present action. Which device is used?|Роман ненадовго повертається до події дитинства. Який це прийом?|Роман ненадолго возвращается к событию детства. Какой это приём?|Flashback|Ретроспекція|Ретроспекция\nAn early detail hints at an event that will occur later. Which device is used?|Рання деталь натякає на майбутню подію. Який це прийом?|Ранняя деталь намекает на будущее событие. Какой это приём?|Foreshadowing|Передвіщення|Предвосхищение\nThe audience knows a secret that a character does not know. Which device creates tension?|Глядачі знають таємницю, якої не знає герой. Який прийом створює напруження?|Зрители знают тайну, неизвестную герою. Какой приём создаёт напряжение?|Dramatic irony|Драматична іронія|Драматическая ирония\nA secondary story encloses the main tale, explaining how it is told. Which structure is used?|Другорядна історія обрамляє основну оповідь. Яка це структура?|Второстепенная история обрамляет основное повествование. Какова структура?|Frame narrative|Рамкова оповідь|Рамочное повествование","art":"Which technique paints with pigments in water on fresh wet plaster?|Яка техніка передбачає розпис водними пігментами по свіжій вологій штукатурці?|Какая техника предполагает роспись водными пигментами по свежей влажной штукатурке?|Fresco|Фреска|Фреска\nWhich technique assembles small pieces of glass or stone into an image?|Яка техніка складає зображення з дрібних шматочків скла або каменю?|Какая техника составляет изображение из мелких кусочков стекла или камня?|Mosaic|Мозаїка|Мозаика\nWhich technique attaches paper or fabric fragments to a surface?|Яка техніка прикріплює фрагменти паперу чи тканини до поверхні?|Какая техника прикрепляет фрагменты бумаги или ткани к поверхности?|Collage|Колаж|Коллаж\nWhich technique prints an image from a carved wooden block?|Яка техніка друкує зображення з вирізьбленої дерев’яної дошки?|Какая техника печатает изображение с резной деревянной доски?|Woodcut|Ксилографія|Ксилография\nWhich movement emphasized fleeting impressions of light and color in outdoor scenes?|Який напрям наголошував на мінливих враженнях світла й кольору в пейзажах?|Какое направление подчёркивало мимолётные впечатления света и цвета в пейзажах?|Impressionism|Імпресіонізм|Импрессионизм\nWhich movement often depicts objects from multiple viewpoints in fragmented geometric forms?|Який напрям часто зображує предмети з кількох ракурсів фрагментованими геометричними формами?|Какое направление часто изображает предметы с нескольких ракурсов фрагментированными геометрическими формами?|Cubism|Кубізм|Кубизм\nWhich movement explored dreams and unexpected combinations influenced by the unconscious?|Який напрям досліджував сни та несподівані поєднання під впливом несвідомого?|Какое направление исследовало сны и неожиданные сочетания под влиянием бессознательного?|Surrealism|Сюрреалізм|Сюрреализм\nWhich movement associated with intense colors and distorted forms emphasizes subjective feeling?|Який напрям із насиченими кольорами та деформованими формами підкреслює суб’єктивні почуття?|Какое направление с насыщенными цветами и деформированными формами подчёркивает субъективные чувства?|Expressionism|Експресіонізм|Экспрессионизм\nAn artist creates a portrait using sharp contrasts of light and shadow. Which technique is prominent?|Митець створює портрет за допомогою сильних контрастів світла й тіні. Яка це техніка?|Художник создаёт портрет с резкими контрастами света и тени. Какая это техника?|Chiaroscuro|Світлотінь|Светотень\nAn artist uses tiny distinct dots of pure color that blend visually at a distance. Which method is this?|Митець використовує дрібні крапки чистих кольорів, які зливаються на відстані. Який це метод?|Художник использует мелкие точки чистых цветов, сливающиеся на расстоянии. Какой это метод?|Pointillism|Пуантилізм|Пуантилизм\nA painting has softened transitions and smoky contours rather than sharp outlines. Which technique is this?|Картина має м’які переходи й димчасті контури замість різких меж. Яка це техніка?|Картина имеет мягкие переходы и дымчатые контуры вместо резких границ. Какая это техника?|Sfumato|Сфумато|Сфумато\nA painter applies thick layers of paint with visible raised brushstrokes. Which technique is this?|Живописець наносить густі шари фарби з рельєфними мазками. Яка це техніка?|Живописец наносит густые слои краски с рельефными мазками. Какая это техника?|Impasto|Імпасто|Импасто"});
