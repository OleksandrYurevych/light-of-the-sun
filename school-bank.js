/* Sunlight Education: original parameterized exercises (100 per level).
References: OpenStax Biology 2e, USGS map-reading guide, NASA/JPL constants,
NC State binary/hexadecimal teaching materials. */
(function(){
const q=(topic,givens,ask,unit,formula,calc,answer)=>({topic,givens,ask,unit,steps:[formula,calc+' = '+answer+(unit?' '+unit:'')],answer});
const B=[
[
i=>{let n=i+1;return q(['Cell division: all cells double once','Поділ клітин: усі клітини подвоюються один раз','Деление клеток: все клетки удваиваются один раз'],['N₀ = '+n,'k = 1'],'N','', 'N = N₀ × 2ᵏ',n+' × 2',2*n)},
i=>{let n=i+2;return q(['Total legs of insects (6 each)','Кількість ніг комах (по 6)','Количество ног насекомых (по 6)'],['N = '+n,'L₁ = 6'],'L','', 'L = N × 6',n+' × 6',n*6)},
i=>{let n=i+1;return q(['DNA: complementary base pairs','ДНК: комплементарні пари основ','ДНК: комплементарные пары оснований'],['A = '+n,'T = A','G = '+(n+5),'C = G'],'A + T + G + C','', 'N = 2(A + G)','2 × ('+n+' + '+(n+5)+')',4*n+10)}
],
[
i=>{let n=i+1;return q(['Ideal cell growth: all cells double each cycle','Ідеальний ріст: усі клітини подвоюються за цикл','Идеальный рост: все клетки удваиваются за цикл'],['N₀ = '+n,'k = 5'],'N','', 'N = N₀ × 2ᵏ',n+' × 32',32*n)},
i=>{let n=i+1;return q(['Population density','Щільність популяції','Плотность популяции'],['N = '+n*12,'S = 4 km²'],'D','1/km²','D = N/S',n*12+' ÷ 4',3*n)},
i=>{let n=i+1;return q(['Diploid cells: chromosomes in normal haploid gametes','Диплоїдні клітини: хромосоми у нормальних гаплоїдних гаметах','Диплоидные клетки: хромосомы в нормальных гаплоидных гаметах'],['2n = '+2*(n+5)],'n','', 'n = 2n ÷ 2',2*(n+5)+' ÷ 2',n+5)}
],
[
i=>{let n=i+1;return q(['Mendelian Aa × Aa: expected aa offspring','Схрещування Aa × Aa: очікувана кількість aa','Скрещивание Aa × Aa: ожидаемое число aa'],['N = '+n*4,'Aa × Aa'],'E(aa)','', 'P(aa) = 1/4; E = N × P',n*4+' ÷ 4',n)},
i=>{let n=i+1;return q(['Population change (births and deaths only)','Зміна популяції (лише народження і смерті)','Изменение популяции (только рождения и смерти)'],['N₀ = '+(100+n*10),'B = 12','D = 7'],'N₁','', 'N₁ = N₀ + B − D',(100+n*10)+' + 12 − 7',105+n*10)},
i=>{let n=i+1;return q(['Microscope total magnification','Загальне збільшення мікроскопа','Общее увеличение микроскопа'],['M₁ = 10×','M₂ = '+n+'×'],'M','×','M = M₁ × M₂','10 × '+n,n*10)}
]];
const G=[
[
i=>{let n=i+1;return q(['Map scale: ground distance','Масштаб карти: відстань на місцевості','Масштаб карты: расстояние на местности'],['1 : 100 000','d = '+n+' cm'],'D','km','1 cm = 1 km',n+' × 1',n)},
i=>{let n=i+1;return q(['Elevation difference','Перепад висот','Перепад высот'],['h₁ = '+(100+n*20)+' m','h₂ = 100 m'],'Δh','m','Δh = h₁ − h₂',(100+n*20)+' − 100',n*20)},
i=>{let n=i+1;return q(['Population density of a region','Густота населення регіону','Плотность населения региона'],['N = '+n*1000,'S = 100 km²'],'D','1/km²','D = N/S',n*1000+' ÷ 100',n*10)}
],
[
i=>{let n=i+1;return q(['Map scale: ground distance','Масштаб карти: відстань на місцевості','Масштаб карты: расстояние на местности'],['1 : 250 000','d = '+n+' cm'],'D','km','1 cm = 2.5 km',n+' × 2.5',n*2.5)},
i=>{let n=i+1;return q(['Contour intervals: elevation gain','Горизонталі: приріст висоти','Горизонтали: прирост высоты'],['Δh₁ = 20 m','k = '+n],'Δh','m','Δh = k × Δh₁',n+' × 20',n*20)},
i=>{let n=i+1;return q(['Mean annual temperature (two equal half-years)','Середня річна температура (два рівні півріччя)','Средняя годовая температура (два равных полугодия)'],['T₁ = '+(n-10)+' °C','T₂ = 20 °C'],'T','°C','T = (T₁ + T₂)/2','('+ (n-10)+' + 20) ÷ 2',(n+10)/2)}
],
[
i=>{let n=i+1;return q(['Map distance at 1:50,000','Відстань на карті 1:50 000','Расстояние на карте 1:50 000'],['1 : 50 000','D = '+n+' km'],'d','cm','1 cm = 0.5 km; d = D/0.5',n+' ÷ 0.5',n*2)},
i=>{let n=i+1;return q(['Local mean solar time: eastward longitude difference (not time zones)','Місцевий середній сонячний час: на схід (не часові пояси)','Местное среднее солнечное время: к востоку (не часовые пояса)'],['Δλ = '+n+'°','360° = 24 h'],'Δt','min','1° = 4 min',n+' × 4',n*4)},
i=>{let n=i+1;return q(['Average terrain slope (vertical rise / horizontal run)','Середній ухил (перепад висот / горизонтальна відстань)','Средний уклон (перепад высот / горизонтальное расстояние)'],['Δh = '+n*10+' m','d = 1000 m'],'s','%','s = Δh/d × 100%',n*10+' ÷ 1000 × 100',n)}
]];
const A=[
[
i=>{let n=i+1;return q(['Light travel in vacuum (rounded speed)','Поширення світла у вакуумі (округлена швидкість)','Распространение света в вакууме (округлённая скорость)'],['c ≈ 300 000 km/s','t = '+n+' s'],'d','km','d ≈ ct','300000 × '+n,300000*n)},
i=>{let n=i+1;return q(['Astronomical units (rounded)','Астрономічні одиниці (округлено)','Астрономические единицы (округлённо)'],['1 au ≈ 150 million km','d = '+n+' au'],'d','10⁶ km','d ≈ n × 150',n+' × 150',n*150)},
i=>{let n=i+1;return q(['Idealized Earth rotations: 24 h per cycle','Умовні оберти Землі: 24 год за цикл','Условные обороты Земли: 24 ч за цикл'],['N = '+n,'T = 24 h'],'t','h','t = NT',n+' × 24',n*24)}
],
[
i=>{let n=i+1;return q(['One-way light travel time (rounded)','Час проходження світла в один бік (округлено)','Время прохождения света в одну сторону (округлённо)'],['c ≈ 300 000 km/s','d = '+n*600000+' km'],'t','s','t ≈ d/c',n*600000+' ÷ 300000',n*2)},
i=>{let n=i+1;return q(['Hypothetical planet: radius to diameter','Умовна планета: радіус і діаметр','Условная планета: радиус и диаметр'],['r = '+n*500+' km'],'D','km','D = 2r','2 × '+n*500,n*1000)},
i=>{let n=i+1;return q(['Hypothetical spacecraft: constant speed','Умовний космічний апарат: стала швидкість','Условный космический аппарат: постоянная скорость'],['v = '+n+' km/s','t = 5 min'],'d','km','t = 300 s; d = vt',n+' × 300',n*300)}
],
[
i=>{let n=i+1;return q(['Radio echo: round-trip light time','Радіолокація: час сигналу туди й назад','Радиолокация: время сигнала туда и обратно'],['c ≈ 300 000 km/s','t = '+n*2+' s'],'d','km','d ≈ ct/2','300000 × '+n*2+' ÷ 2',n*300000)},
i=>{let n=i+1;return q(['Circular orbit: idealized period (constant speed)','Кругова орбіта: умовний період (стала швидкість)','Круговая орбита: условный период (постоянная скорость)'],['L = '+n*12000+' km','v = 4 km/s'],'T','s','T = L/v',n*12000+' ÷ 4',n*3000)},
i=>{let n=i+1;return q(['Light travel delay from a hypothetical star','Затримка світла від умовної зорі','Задержка света от условной звезды'],['d = '+n+' ly','t₀ = 2026 yr'],'t(emission)','yr','1 ly = light travel in 1 yr; t = t₀ − d','2026 − '+n,2026-n)}
]];
const I=[
[
i=>{let n=i+1;return q(['Bytes to bits','Байти в біти','Байты в биты'],['B = '+n+' B','1 B = 8 bit'],'b','bit','b = 8B',n+' × 8',n*8)},
i=>{let n=i+1;const b=n.toString(2);const s=[...b].reverse().map((v,j)=>Number(v)*2**j).reverse().join(' + ');return q(['Binary to decimal','Двійкова система в десяткову','Двоичная система в десятичную'],[b+'₂'],'N₁₀','', 'N = Σ bᵢ2ⁱ',s,n)},
i=>{let n=i+1;return q(['Unsigned bit patterns','Кількість беззнакових бітових комбінацій','Количество беззнаковых битовых комбинаций'],['k = '+n+' bit'],'N','', 'N = 2ᵏ','2^'+n,2**n)}
],
[
i=>{let n=i+1;return q(['Kibibytes to bytes','Кібібайти в байти','Кибибайты в байты'],['K = '+n+' KiB','1 KiB = 1024 B'],'B','B','B = K × 1024',n+' × 1024',n*1024)},
i=>{let n=i+16;let h=n.toString(16).toUpperCase();return q(['Hexadecimal to decimal','Шістнадцяткова система в десяткову','Шестнадцатеричная система в десятичную'],[h+'₁₆'],'N₁₀','', 'N = 16a + b',parseInt(h[0],16)+' × 16 + '+parseInt(h[1],16),n)},
i=>{let n=i+1;return q(['Algorithm: repeat addition','Алгоритм: повторюване додавання','Алгоритм: повторяющееся сложение'],['x = 3','repeat '+n+': x ← x + 4'],'x','', 'x = 3 + 4k','3 + 4 × '+n,3+4*n)}
],
[
i=>{let n=i+1;return q(['Uncompressed monochrome bitmap (no padding or header)','Нестиснене монохромне зображення (без заголовка й доповнення)','Несжатое монохромное изображение (без заголовка и дополнения)'],['w = '+n*8+' px','h = 16 px','1 bit/px','1 B = 8 bit'],'S','B','S = wh/8',n*8+' × 16 ÷ 8',n*16)},
i=>{let n=i+1;return q(['Data transfer (constant rate, no overhead)','Передавання даних (стала швидкість, без накладних витрат)','Передача данных (постоянная скорость, без накладных расходов)'],['S = '+n*4+' MB','v = 8 Mbit/s','1 MB = 8 Mbit'],'t','s','t = 8S/v',n*4+' × 8 ÷ 8',n*4)},
i=>{let n=i+1;return q(['Nested loops: count executions','Вкладені цикли: кількість виконань','Вложенные циклы: количество выполнений'],['for i = 1…'+n,'  for j = 1…5','    count ← count + 1','count₀ = 0'],'count','', 'count = n × 5',n+' × 5',n*5)}
]];
const banks={biology:B,geography:G,astronomy:A,informatics:I};
window.SunlightSchoolBank=Object.fromEntries(Object.entries(banks).map(([key,levels])=>[key,levels.map((templates,l)=>Array.from({length:100},(_,j)=>({...templates[j%3](Math.floor(j/3)),id:l*100+j+1})))]));
})();