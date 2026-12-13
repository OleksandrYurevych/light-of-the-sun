/* Sunlight Education: original practice, 300 questions per subject.
Topic references: https://openstax.org/books/principles-economics-3e/pages/1-introduction
https://openstax.org/books/psychology-2e/pages/1-summary
https://openstax.org/books/introduction-philosophy/pages/1-4-an-overview-of-contemporary-philosophy
https://www.un.org/en/about-us/universal-declaration-of-human-rights
Law section concerns the UDHR, not jurisdiction-specific legal advice. */
(()=>{
const tr=(...x)=>x, q=(topic,givens,ask,unit,formula,calc,answer)=>({topic,givens,ask,unit,steps:[formula,calc+' = '+answer+(unit?' '+unit:'')],answer});
const parse=s=>s.trim().split('\n').map(l=>{const a=l.split('|');if(a.length!==6)throw Error(l);return [a.slice(0,3),a.slice(3)]});
const psych=parse(`Attention|Увага|Внимание|Focusing mental resources on selected information|Зосередження психічних ресурсів на вибраній інформації|Сосредоточение психических ресурсов на выбранной информации
Sensation|Відчуття|Ощущение|Detection of a stimulus by sensory receptors|Виявлення подразника сенсорними рецепторами|Обнаружение раздражителя сенсорными рецепторами
Perception|Сприймання|Восприятие|Organization and interpretation of sensory input|Організація й тлумачення сенсорної інформації|Организация и интерпретация сенсорной информации
Encoding|Кодування|Кодирование|Transforming information into a form usable by memory|Перетворення інформації у форму для запам’ятовування|Преобразование информации в форму для запоминания
Retrieval|Відтворення|Извлечение из памяти|Accessing previously stored information|Отримання доступу до збереженої інформації|Получение доступа к сохранённой информации
Episodic memory|Епізодична пам’ять|Эпизодическая память|Remembering personal events|Пам’ять про особисті події|Память о личных событиях
Semantic memory|Семантична пам’ять|Семантическая память|Knowledge of facts and meanings|Знання фактів і значень|Знание фактов и значений
Procedural memory|Процедурна пам’ять|Процедурная память|Memory supporting learned skills|Пам’ять, що підтримує засвоєні навички|Память, обеспечивающая освоенные навыки
Working memory|Робоча пам’ять|Рабочая память|Holding and manipulating information briefly|Короткочасне утримання й опрацювання інформації|Кратковременное удержание и обработка информации
Habituation|Звикання|Привыкание|Reduced response after repeated harmless stimulation|Послаблення реакції після повторного нешкідливого подразнення|Ослабление реакции при повторном безвредном раздражении
Classical conditioning|Класичне обумовлення|Классическое обусловливание|Learning an association between stimuli|Навчання зв’язку між подразниками|Научение связи между стимулами
Operant conditioning|Оперантне обумовлення|Оперантное обусловливание|Learning through consequences of behavior|Навчання через наслідки поведінки|Научение через последствия поведения
Positive reinforcement|Позитивне підкріплення|Положительное подкрепление|Adding a consequence that increases a behavior|Додавання наслідку, що посилює поведінку|Добавление последствия, увеличивающего частоту поведения
Negative reinforcement|Негативне підкріплення|Отрицательное подкрепление|Removing a stimulus to increase a behavior|Усунення подразника для посилення поведінки|Устранение стимула для усиления поведения
Observational learning|Навчання через спостереження|Научение через наблюдение|Learning by watching others|Навчання через спостереження за іншими|Научение через наблюдение за другими
Intrinsic motivation|Внутрішня мотивація|Внутренняя мотивация|Doing an activity for its inherent interest|Діяльність заради власного інтересу до неї|Деятельность ради интереса к ней самой
Extrinsic motivation|Зовнішня мотивація|Внешняя мотивация|Doing an activity for an external outcome|Діяльність заради зовнішнього результату|Деятельность ради внешнего результата
Confirmation bias|Упередження підтвердження|Предвзятость подтверждения|Favoring information supporting existing beliefs|Перевага інформації, що підтримує наявні переконання|Предпочтение информации, поддерживающей существующие убеждения
Heuristic|Евристика|Эвристика|A mental shortcut for making judgments|Спрощений розумовий прийом для суджень|Упрощённый умственный приём для суждений
Algorithm|Алгоритм|Алгоритм|A defined step-by-step procedure for a task|Визначена покрокова процедура виконання завдання|Определённая пошаговая процедура решения задачи
Empathy|Емпатія|Эмпатия|Understanding or sharing another person's feelings|Розуміння або співпереживання почуттям іншого|Понимание или сопереживание чувствам другого
Metacognition|Метакогніція|Метапознание|Monitoring and thinking about one's own thinking|Спостереження за власним мисленням і його осмислення|Наблюдение за собственным мышлением и его осмысление
Correlation|Кореляція|Корреляция|Statistical association between variables|Статистичний зв’язок між змінними|Статистическая связь между переменными
Random assignment|Випадковий розподіл|Случайное распределение|Allocating participants to study groups by chance|Розподіл учасників між групами випадковим чином|Распределение участников по группам случайным образом
Placebo|Плацебо|Плацебо|An inactive comparison intervention in a study|Неактивне порівняльне втручання в дослідженні|Неактивное сравнительное вмешательство в исследовании`);
const phil=parse(`Epistemology|Епістемологія|Эпистемология|Study of knowledge and justification|Вивчення знання та обґрунтування|Изучение знания и обоснования
Metaphysics|Метафізика|Метафизика|Inquiry into fundamental reality and existence|Дослідження основ реальності та існування|Исследование основ реальности и существования
Ethics|Етика|Этика|Philosophical study of morality|Філософське вивчення моралі|Философское изучение морали
Aesthetics|Естетика|Эстетика|Inquiry into art and aesthetic experience|Дослідження мистецтва й естетичного досвіду|Исследование искусства и эстетического опыта
Logic|Логіка|Логика|Study of principles of correct inference|Вивчення принципів правильного висновування|Изучение принципов правильного вывода
Political philosophy|Політична філософія|Политическая философия|Inquiry into justice, authority and political institutions|Дослідження справедливості, влади та політичних інституцій|Исследование справедливости, власти и политических институтов
Deduction|Дедукція|Дедукция|Reasoning intended to make its conclusion necessary given the premises|Міркування, у якому висновок має необхідно випливати із засновків|Рассуждение, в котором вывод должен необходимо следовать из посылок
Induction|Індукція|Индукция|Reasoning in which premises support but need not guarantee a conclusion|Міркування, де засновки підтримують, але не гарантують висновок|Рассуждение, где посылки поддерживают, но не гарантируют вывод
Abduction|Абдукція|Абдукция|Inference to the best explanation|Висновок до найкращого пояснення|Вывод к наилучшему объяснению
Premise|Засновок|Посылка|A statement offered as support for a conclusion|Твердження на підтримку висновку|Утверждение в поддержку вывода
Conclusion|Висновок|Заключение|A claim an argument seeks to establish|Твердження, яке аргумент має обґрунтувати|Утверждение, которое аргумент должен обосновать
Validity|Логічна правильність|Логическая валидность|Property of deduction where true premises cannot yield a false conclusion|Властивість дедукції: істинні засновки не допускають хибного висновку|Свойство дедукции: истинные посылки не допускают ложного вывода
Soundness|Обґрунтованість дедукції|Обоснованность дедукции|A valid deduction with true premises|Логічно правильна дедукція з істинними засновками|Валидная дедукция с истинными посылками
Thought experiment|Уявний експеримент|Мысленный эксперимент|An imagined scenario used to examine a concept|Уявна ситуація для дослідження поняття|Воображаемая ситуация для исследования понятия
Empiricism|Емпіризм|Эмпиризм|View emphasizing experience as a source of knowledge|Погляд, що наголошує на досвіді як джерелі знання|Взгляд, подчёркивающий опыт как источник знания
Rationalism|Раціоналізм|Рационализм|View emphasizing reason as a source of knowledge|Погляд, що наголошує на розумі як джерелі знання|Взгляд, подчёркивающий разум как источник знания
Skepticism|Скептицизм|Скептицизм|Questioning whether certain knowledge claims can be justified|Сумнів щодо обґрунтованості певних претензій на знання|Сомнение в обоснованности определённых притязаний на знание
Utilitarianism|Утилітаризм|Утилитаризм|Ethical theory centered on overall welfare|Етична теорія, зосереджена на загальному добробуті|Этическая теория, ориентированная на общее благополучие
Deontology|Деонтологія|Деонтология|Ethical approach centered on duties and constraints|Етичний підхід, зосереджений на обов’язках та обмеженнях|Этический подход, ориентированный на обязанности и ограничения
Virtue ethics|Етика чеснот|Этика добродетелей|Ethical approach centered on character and virtues|Етичний підхід, зосереджений на характері й чеснотах|Этический подход, ориентированный на характер и добродетели
Consequentialism|Консеквенціалізм|Консеквенциализм|Judging moral rightness through consequences|Оцінювання моральної правильності за наслідками|Оценка моральной правильности по последствиям
Stoicism|Стоїцизм|Стоицизм|Ancient school emphasizing virtue and living in agreement with reason|Антична школа, що наголошує на чесноті й житті згідно з розумом|Античная школа, подчёркивающая добродетель и жизнь согласно разуму
Ontology|Онтологія|Онтология|Inquiry into what exists and categories of being|Дослідження того, що існує, та категорій буття|Исследование того, что существует, и категорий бытия
Applied ethics|Прикладна етика|Прикладная этика|Applying moral reasoning to concrete practical problems|Застосування моральних міркувань до конкретних практичних проблем|Применение моральных рассуждений к конкретным практическим проблемам
Metaethics|Метаетика|Метаэтика|Inquiry into the meaning and status of moral judgments|Дослідження значення і статусу моральних суджень|Исследование значения и статуса моральных суждений`);
const rights=[
[1,'Equal dignity','Рівна гідність','Равное достоинство'],[2,'Non-discrimination','Недискримінація','Недискриминация'],[3,'Life and personal security','Життя й особиста безпека','Жизнь и личная безопасность'],[4,'Ban on slavery','Заборона рабства','Запрет рабства'],[5,'Ban on torture','Заборона катувань','Запрет пыток'],[6,'Recognition as a person before the law','Визнання правосуб’єктності','Признание правосубъектности'],[7,'Equality before the law','Рівність перед законом','Равенство перед законом'],[8,'Effective legal remedy','Ефективний правовий захист','Эффективная правовая защита'],[9,'Protection from arbitrary arrest','Захист від свавільного арешту','Защита от произвольного ареста'],[10,'Fair public hearing','Справедливий публічний розгляд','Справедливое публичное разбирательство'],[11,'Presumption of innocence','Презумпція невинуватості','Презумпция невиновности'],[12,'Privacy','Приватність','Частная жизнь'],[13,'Freedom of movement','Свобода пересування','Свобода передвижения'],[14,'Seeking asylum from persecution','Пошук притулку від переслідування','Поиск убежища от преследования'],[15,'Nationality','Громадянство','Гражданство'],[16,'Marriage by free and full consent','Шлюб за вільною і повною згодою','Брак по свободному и полному согласию'],[17,'Property','Власність','Собственность'],[18,'Freedom of conscience','Свобода совісті','Свобода совести'],[19,'Freedom of expression','Свобода вираження поглядів','Свобода выражения мнений'],[20,'Peaceful assembly','Мирні зібрання','Мирные собрания'],[21,'Participation in government','Участь в управлінні державою','Участие в управлении государством'],[22,'Social security','Соціальне забезпечення','Социальное обеспечение'],[23,'Work and fair remuneration','Праця і справедлива винагорода','Труд и справедливое вознаграждение'],[24,'Rest and leisure','Відпочинок і дозвілля','Отдых и досуг'],[26,'Education','Освіта','Образование']];
const law=rights.map(([n,...right])=>[tr('UDHR Article '+n,'Стаття '+n+' ЗДПЛ','Статья '+n+' ВДПЧ'),right]);
function mc(topic,opts,correct,explain,localizedGivens=[]){return {topic,options:opts,answer:correct,explain,localizedGivens,givens:[],steps:[],ask:'',unit:''}}
const join=(a,b)=>a.map((x,i)=>x+' — '+b[i]);
function concepts(data,isLaw=false){let levels=[[],[],[]];const prompts=isLaw?[tr('Which UDHR article covers this topic?','Яка стаття ЗДПЛ охоплює цю тему?','Какая статья ВДПЧ охватывает эту тему?'),tr('Which topic belongs to this UDHR article?','Яка тема належить до цієї статті ЗДПЛ?','Какая тема относится к этой статье ВДПЧ?'),tr('Choose the correct UDHR article and topic pair','Оберіть правильну пару стаття — тема ЗДПЛ','Выберите правильную пару статья — тема ВДПЧ')]:[tr('Identify the concept','Визначте поняття','Определите понятие'),tr('Choose the correct description','Оберіть правильний опис','Выберите правильное описание'),tr('Choose the correct concept and description pair','Оберіть правильну пару поняття — опис','Выберите правильную пару понятие — описание')];
for(let j=0;j<25;j++)for(let v=0;v<4;v++){let [a,b]=data[j],ix=[j,(j+1+v)%25,(j+7+v)%25,(j+13+v)%25],exp=join(a,b);levels[0].push(mc(prompts[0],ix.map(k=>data[k][0]),0,exp,[b]));levels[1].push(mc(prompts[1],ix.map(k=>data[k][1]),0,exp,[a]));levels[2].push(mc(prompts[2],[exp,...ix.slice(1).map((k,m)=>join(data[k][0],data[(k+2+m+v)%25][1]))],0,exp))}return levels}
const E=[
[n=>q(tr('Total sales revenue','Загальний виторг','Общая выручка'),['p = 5','Q = '+n],'R','', 'R = pQ','5 × '+n,5*n),
n=>q(tr('Profit: total revenue minus total cost','Прибуток: виторг мінус витрати','Прибыль: выручка минус затраты'),['R = '+(100+10*n),'C = 100'],'π','','π = R − C',(100+10*n)+' − 100',10*n),
n=>q(tr('Average cost per unit','Середні витрати на одиницю','Средние затраты на единицу'),['C = '+8*n,'Q = 8'],'AC','','AC = C/Q',8*n+' ÷ 8',n),
n=>q(tr('Household budget remaining','Залишок бюджету домогосподарства','Остаток бюджета домохозяйства'),['Y = '+(500+20*n),'C = 500'],'S','','S = Y − C',(500+20*n)+' − 500',20*n)],
[n=>q(tr('Market shortage at given price','Дефіцит за заданої ціни','Дефицит при заданной цене'),['Qd = '+(100+3*n),'Qs = 100'],'D','','D = Qd − Qs',(100+3*n)+' − 100',3*n),
n=>q(tr('Labor productivity: units per hour','Продуктивність праці: одиниць за годину','Производительность труда: единиц в час'),['Q = '+8*n,'t = 8 h'],'P','1/h','P = Q/t',8*n+' ÷ 8',n),
n=>q(tr('Price increase from baseline 100','Зростання ціни від бази 100','Рост цены от базы 100'),['p₀ = 100','p₁ = '+(100+n)],'r','%','r = (p₁−p₀)/p₀ × 100%','('+ (100+n)+' − 100) ÷ 100 × 100',n),
n=>q(tr('Total cost: fixed plus variable costs','Загальні витрати: постійні й змінні','Общие затраты: постоянные и переменные'),['FC = 80','v = 4','Q = '+n],'TC','','TC = FC + vQ','80 + 4 × '+n,80+4*n)],
[n=>q(tr('Break-even quantity (constant unit costs)','Обсяг беззбитковості (сталі витрати на одиницю)','Объём безубыточности (постоянные удельные затраты)'),['FC = '+6*n,'p = 10','v = 4'],'Q','','Q = FC/(p−v)',6*n+' ÷ (10 − 4)',n),
n=>q(tr('Market equilibrium: Qd = Qs','Ринкова рівновага: Qd = Qs','Рыночное равновесие: Qd = Qs'),['Qd = '+4*n+' − p','Qs = p'],'p','','4n = 2p',4*n+' ÷ 2',2*n),
n=>q(tr('Profit margin relative to revenue','Рентабельність продажів','Рентабельность продаж'),['R = 200','C = '+(200-4*n)],'m','%','m = (R−C)/R × 100%','(200 − '+(200-4*n)+') ÷ 200 × 100',2*n),
n=>q(tr('GDP deflator (simplified model)','Дефлятор ВВП (спрощена модель)','Дефлятор ВВП (упрощённая модель)'),['GDPnom = '+(1000+10*n),'GDPreal = 1000'],'D','','D = GDPnom/GDPreal × 100',(1000+10*n)+' ÷ 1000 × 100',100+n)]];
const P=[
[n=>q(tr('Average running speed','Середня швидкість бігу','Средняя скорость бега'),['s = '+(40+4*n)+' m','t = 20 s'],'v','m/s','v = s/t',(40+4*n)+' ÷ 20',(40+4*n)/20),
n=>q(tr('Track laps: total distance','Кола стадіону: загальна дистанція','Круги стадиона: общая дистанция'),['L = 400 m','N = '+n],'s','m','s = LN','400 × '+n,400*n),
n=>q(tr('Training log: total time','Щоденник занять: загальний час','Дневник занятий: общее время'),['N = '+n,'t = 15 min'],'T','min','T = Nt',n+' × 15',15*n),
n=>q(tr('Successful attempts','Успішні спроби','Успешные попытки'),['N = 50','miss = '+n],'hits','','hits = N − miss','50 − '+n,50-n)],
[n=>q(tr('Accuracy of attempts','Точність спроб','Точность попыток'),['N = 50','hits = '+n],'r','%','r = hits/N × 100%',n+' ÷ 50 × 100',2*n),
n=>q(tr('Average lap time','Середній час кола','Среднее время круга'),['t = '+(60*n+10)+' s','N = 2'],'t̄','s','t̄ = t/N',(60*n+10)+' ÷ 2',30*n+5),
n=>q(tr('Total relay distance','Загальна дистанція естафети','Общая дистанция эстафеты'),['N = 4','s₁ = '+25*n+' m'],'s','m','s = 4s₁','4 × '+25*n,100*n),
n=>q(tr('Time difference between results','Різниця часу між результатами','Разница времени между результатами'),['t₁ = '+(50+n)+' s','t₂ = 50 s'],'Δt','s','Δt = t₁ − t₂',(50+n)+' − 50',n)],
[n=>q(tr('Average speed across two equal distances','Середня швидкість на двох рівних відрізках','Средняя скорость на двух равных отрезках'),['s₁ = s₂ = '+(30+6*n)+' m','t₁ = 20 s','t₂ = 40 s'],'v','m/s','v = (s₁+s₂)/(t₁+t₂)',(60+12*n)+' ÷ 60',(60+12*n)/60),
n=>q(tr('Percentage decrease in race time','Відсоток зменшення часу забігу','Процент уменьшения времени забега'),['t₀ = 100 s','t₁ = '+(100-n)+' s'],'r','%','r = (t₀−t₁)/t₀ × 100%','(100 − '+(100-n)+') ÷ 100 × 100',n),
n=>q(tr('Average points across three rounds','Середні бали за три раунди','Средние баллы за три раунда'),['p₁ = '+n,'p₂ = '+(n+3),'p₃ = '+(n+6)],'p̄','','p̄ = (p₁+p₂+p₃)/3','('+n+' + '+(n+3)+' + '+(n+6)+') ÷ 3',n+3),
n=>q(tr('Session time including intervals','Час заняття з інтервалами','Время занятия с интервалами'),['N = '+n,'t(active) = 2 min','t(rest) = 1 min'],'T','min','T = N × (2+1)',n+' × 3',3*n)]];
const expand=levels=>levels.map(ts=>Array.from({length:100},(_,j)=>ts[j%4](1+Math.floor(j/4))));
const banks={economics:expand(E),psychology:concepts(psych),philosophy:concepts(phil),law:concepts(law,true),'physical-education':expand(P)};
window.SunlightExpansionBank=Object.fromEntries(Object.entries(banks).map(([s,ls])=>[s,ls.map((b,l)=>b.map((r,j)=>{if(r.options){const shift=(j*7+l)%r.options.length;r={...r,options:r.options.slice(shift).concat(r.options.slice(0,shift)),answer:(r.answer-shift+r.options.length)%r.options.length}}return {...r,id:l*100+j+1}}))]));
})();