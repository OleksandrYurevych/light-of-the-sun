/* Original Light of the Sun editorial presentation. No course content or credentials here. */
(()=>{'use strict';
const RECOMMEND_TITLES={"en":"Founder’s recommendations","ru":"Рекомендации основателя","uk":"Рекомендації засновника","pl":"Rekomendacje założyciela","ro":"Recomandările fondatorului","de":"Empfehlungen des Gründers","fr":"Recommandations du fondateur","es":"Recomendaciones del fundador","it":"Consigli del fondatore","pt":"Recomendações do fundador","nl":"Aanbevelingen van de oprichter","cs":"Doporučení zakladatele","sk":"Odporúčania zakladateľa","hu":"Az alapító ajánlásai","bg":"Препоръки на основателя","sr":"Препоруке оснивача","hr":"Preporuke osnivača","sl":"Priporočila ustanovitelja","el":"Προτάσεις του ιδρυτή","tr":"Kurucunun önerileri","sv":"Grundarens rekommendationer","no":"Grunnleggerens anbefalinger","da":"Grundlæggerens anbefalinger","fi":"Perustajan suositukset","et":"Asutaja soovitused","lv":"Dibinātāja ieteikumi","lt":"Įkūrėjo rekomendacijos","ka":"დამფუძნებლის რეკომენდაციები","hy":"Հիմնադրի առաջարկությունները","az":"Təsisçinin tövsiyələri","kk":"Негізін қалаушының ұсыныстары","zh":"创始人推荐","ja":"創設者のおすすめ","ko":"설립자의 추천","ar":"توصيات المؤسس","hi":"संस्थापक की सिफारिशें","id":"Rekomendasi pendiri","vi":"Đề xuất của người sáng lập","th":"คำแนะนำจากผู้ก่อตั้ง","ms":"Cadangan pengasas"};
const RECOMMEND_SOURCES={"chains":["ЦЕПЕЛОГИЯ","https://www.youtube.com/playlist?list=PLju6SfatbvGWD7Gb7AYHMUeRQSoQPazRK"],"making":["ЦЕПИ. Расчет и изготовление","https://www.youtube.com/playlist?list=PLju6SfatbvGVSmi90CB6ZPcmZ7PH1Aame"],"notes":["ЗАМЕТКИ ЮВЕЛИРА","https://www.youtube.com/playlist?list=PLju6SfatbvGV3Mbju5uE3lgcRLH0pqBKx"],"tools":["ЮВЕЛИРКА. ИНСТРУМЕНТ и ИЗДЕЛИЯ","https://www.youtube.com/playlist?list=PLju6SfatbvGW0iIyeH2bZUG2G6bSsg1_T"],"tumble":["Электромагнитная галтовка своими руками","https://www.youtube.com/playlist?list=PLju6SfatbvGXIJGrNyXG-9T2-n38Xm0AV"],"printer":["3D принтер DIY","https://www.youtube.com/playlist?list=PLju6SfatbvGX5gtZxjp0KHAveLxlRl_gV"],"cnc":["Ювелирный трехосевой ЧПУ фрезер по воску","https://www.youtube.com/playlist?list=PLju6SfatbvGWni3guWKNPvNJqODMZUqpl"],"casting":["Эксперимент литья по выплавляемым моделям","https://www.youtube.com/playlist?list=PLju6SfatbvGVBgeiW7oCW5zt8NgIeFbb6"],"clasp1":["How to make a jewelry chain lock “CRAB”","https://www.youtube.com/watch?v=EHRmSJe22Rg"],"clasp2":["Crab clasp [JEWELLER'S NOTES]","https://www.youtube.com/watch?v=uyduRQJMa20"]};
const RECOMMEND_ROUTES={"#chains":["chains","making"],"#clasps":["clasp1","clasp2"],"#workshop":["notes","tools","casting"],"#jewelry-practice":["notes","tools"],"#jewelry-filing":["tumble"],"#jewelry-wax-engraving":["cnc","casting"],"#jewelry-diy":["tumble","printer"]};
const SETTINGS_LABELS={"en":"Course settings","ru":"Настройки курса","uk":"Налаштування курсу","pl":"Ustawienia kursu","de":"Kurseinstellungen","fr":"Paramètres du cours","es":"Ajustes del curso","it":"Impostazioni del corso","pt":"Configurações do curso","nl":"Cursusinstellingen","tr":"Kurs ayarları","el":"Ρυθμίσεις μαθήματος","cs":"Nastavení kurzu","sk":"Nastavenia kurzu","hu":"Kurzusbeállítások","bg":"Настройки на курса","sr":"Подешавања курса","hr":"Postavke tečaja","sv":"Kursinställningar","no":"Kursinnstillinger","da":"Kursusindstillinger","fi":"Kurssin asetukset","lt":"Kurso nustatymai","lv":"Kursa iestatījumi","et":"Kursuse seaded","zh":"课程设置","ja":"コース設定","ko":"강좌 설정","hi":"पाठ्यक्रम सेटिंग्स","sl":"Nastavitve tečaja","az":"Kurs parametrləri","id":"Pengaturan kursus","ro":"Setări curs","ka":"კურსის პარამეტრები","hy":"Դասընթացի կարգավորումներ","ar":"إعدادات الدورة","he":"הגדרות הקורס","th":"การตั้งค่าหลักสูตร","vi":"Cài đặt khóa học","fa":"تنظیمات دوره","bn":"কোর্সের সেটিংস","ms":"Tetapan kursus","sw":"Mipangilio ya kozi"};
const BASE=new URL('./assets/jewelry-editorial/',document.currentScript?.src||location.href).href;
const seenMobileIntro=new Set();
const COVER_FALLBACKS=['editorial-hero.webp','editorial-gems.webp','editorial-craft.webp'];
const ASSETS=['portrait-0.webp','portrait-1.webp','portrait-2.webp','portrait-3.webp','portrait-4.webp','portrait-5.webp','../jewelry-wallpapers/rings.webp','../jewelry-wallpapers/chains.webp','../jewelry-wallpapers/diamonds.webp','../jewelry-wallpapers/vault.webp'];
const labels={
en:['All sections','Find a section','Pause animation','Play animation','Sound','Back to lessons'],
ru:['Все разделы','Найти раздел','Пауза анимации','Включить анимацию','Звук','К урокам'],
uk:['Усі розділи','Знайти розділ','Пауза анімації','Увімкнути анімацію','Звук','До уроків'],
pl:['Wszystkie działy','Znajdź dział','Wstrzymaj animację','Wznów animację','Dźwięk','Do lekcji'],
ro:['Toate secțiunile','Caută secțiunea','Pauză animație','Pornește animația','Sunet','Înapoi la lecții'],
de:['Alle Bereiche','Bereich finden','Animation pausieren','Animation starten','Ton','Zu den Lektionen'],
fr:['Toutes les rubriques','Trouver une rubrique','Pause de l’animation','Lire l’animation','Son','Retour aux leçons'],
es:['Todas las secciones','Buscar sección','Pausar animación','Reanudar animación','Sonido','Volver a las lecciones'],
it:['Tutte le sezioni','Cerca una sezione','Sospendi animazione','Riprendi animazione','Audio','Torna alle lezioni'],
pt:['Todas as secções','Encontrar secção','Pausar animação','Retomar animação','Som','Voltar às aulas'],
nl:['Alle onderdelen','Zoek een onderdeel','Animatie pauzeren','Animatie hervatten','Geluid','Terug naar lessen'],
cs:['Všechny sekce','Najít sekci','Pozastavit animaci','Spustit animaci','Zvuk','Zpět k lekcím'],
sk:['Všetky sekcie','Nájsť sekciu','Pozastaviť animáciu','Spustiť animáciu','Zvuk','Späť k lekciám'],
hu:['Minden rész','Rész keresése','Animáció szüneteltetése','Animáció folytatása','Hang','Vissza a leckékhez'],
bg:['Всички раздели','Намери раздел','Пауза на анимацията','Пусни анимацията','Звук','Към уроците'],
sr:['Сви одељци','Пронађи одељак','Паузирај анимацију','Покрени анимацију','Звук','Назад на лекције'],
hr:['Svi odjeljci','Pronađi odjeljak','Pauziraj animaciju','Pokreni animaciju','Zvuk','Natrag na lekcije'],
sl:['Vsi razdelki','Poišči razdelek','Zaustavi animacijo','Zaženi animacijo','Zvok','Nazaj k lekcijam'],
el:['Όλες οι ενότητες','Εύρεση ενότητας','Παύση κίνησης','Έναρξη κίνησης','Ήχος','Πίσω στα μαθήματα'],
tr:['Tüm bölümler','Bölüm ara','Animasyonu duraklat','Animasyonu başlat','Ses','Derslere dön'],
sv:['Alla avsnitt','Hitta avsnitt','Pausa animation','Starta animation','Ljud','Till lektionerna'],
no:['Alle deler','Finn en del','Sett animasjon på pause','Start animasjon','Lyd','Tilbake til leksjoner'],
da:['Alle afsnit','Find et afsnit','Sæt animation på pause','Start animation','Lyd','Tilbage til lektioner'],
fi:['Kaikki osiot','Etsi osio','Pysäytä animaatio','Käynnistä animaatio','Ääni','Takaisin oppitunteihin'],
et:['Kõik jaotised','Otsi jaotist','Peata animatsioon','Käivita animatsioon','Heli','Tagasi õppetundidesse'],
lv:['Visas sadaļas','Meklēt sadaļu','Apturēt animāciju','Atsākt animāciju','Skaņa','Atpakaļ pie nodarbībām'],
lt:['Visi skyriai','Rasti skyrių','Sustabdyti animaciją','Paleisti animaciją','Garsas','Atgal į pamokas'],
ka:['ყველა განყოფილება','განყოფილების ძებნა','ანიმაციის შეჩერება','ანიმაციის გაშვება','ხმა','გაკვეთილებზე დაბრუნება'],
hy:['Բոլոր բաժինները','Գտնել բաժինը','Դադարեցնել անիմացիան','Միացնել անիմացիան','Ձայն','Հետ դասերին'],
az:['Bütün bölmələr','Bölmə axtar','Animasiyanı dayandır','Animasiyanı başlat','Səs','Dərslərə qayıt'],
kk:['Барлық бөлімдер','Бөлімді іздеу','Анимацияны кідірту','Анимацияны қосу','Дыбыс','Сабақтарға оралу'],
zh:['全部章节','查找章节','暂停动画','播放动画','声音','返回课程'],
ja:['すべてのセクション','セクションを検索','アニメーションを一時停止','アニメーションを再生','サウンド','レッスンに戻る'],
ko:['모든 섹션','섹션 검색','애니메이션 일시 정지','애니메이션 재생','소리','수업으로 돌아가기'],
ar:['كل الأقسام','ابحث عن قسم','إيقاف الحركة مؤقتاً','تشغيل الحركة','الصوت','العودة إلى الدروس'],
hi:['सभी खंड','खंड खोजें','एनीमेशन रोकें','एनीमेशन चलाएँ','ध्वनि','पाठों पर वापस जाएँ'],
id:['Semua bagian','Cari bagian','Jeda animasi','Putar animasi','Suara','Kembali ke pelajaran'],
vi:['Tất cả chuyên mục','Tìm chuyên mục','Tạm dừng hoạt ảnh','Phát hoạt ảnh','Âm thanh','Trở lại bài học'],
th:['ทุกหมวด','ค้นหาหมวด','หยุดภาพเคลื่อนไหว','เล่นภาพเคลื่อนไหว','เสียง','กลับไปยังบทเรียน'],
ms:['Semua bahagian','Cari bahagian','Jeda animasi','Mainkan animasi','Bunyi','Kembali ke pelajaran']
};
const SECTION_ROUTES={"#gem-properties":"#sl-gem-properties","#gem-discoveries":"#sl-gem-discoveries","#gem-laboratory":"#sl-gem-laboratory","#brand-stories":"#sl-jewelry-brands","#jewelry-style":"#sl-jewelry-style","#pricing-estimate":"#sl-jewelry-pricing","#clients-marketing":"#sl-jewelry-clients-marketing","#jewelry-wax-engraving":"#sl-jewelry-wax-engraving","#jewelry-filing":"#sl-jewelry-filing","#jewelry-care":"#sl-jewelry-care","#jewelry-diy":"#sl-jewelry-diy","#jewelry-practice":"#sl-jewelry-workshop","#jewelry-demand":"#sl-jewelry-demand-section","#workshop":"#sl-jewelry-buying","#software":"#sl-jewelry-rhino"};
const SECTION_ROOTS="#sl-gem-properties,#sl-gem-discoveries,#sl-gem-laboratory,#sl-jewelry-brands,#sl-jewelry-style,#sl-jewelry-pricing,#sl-jewelry-clients-marketing,#sl-jewelry-wax-engraving,#sl-jewelry-filing,#sl-jewelry-care,#sl-jewelry-diy,#sl-jewelry-workshop,#sl-jewelry-demand-section,#sl-jewelry-buying,#sl-jewelry-rhino";
const LEAF='#sl-jewelry-diy .sl-diy-list > details:not(.sl-diy-variants),#sl-jewelry-diy .sl-diy-variant-list > details,#sl-jewelry-workshop .sl-jw-list > details,#sl-jewelry-brands .sl-jb-card,#sl-jewelry-pricing .sl-jp-card,#sl-jewelry-clients-marketing .sl-jcm-card';
const css=`
html.sl-ec-ready[data-course-user] main{width:min(100%,1540px)!important;padding:clamp(8px,2vw,28px)!important;max-width:none!important}
html.sl-ec-ready[data-course-user] .jewelry-panel{padding:clamp(12px,2.2vw,30px)!important;background:linear-gradient(155deg,rgba(17,13,18,.82),rgba(23,17,24,.72))!important;border:1px solid #c6a36566!important;border-radius:18px!important;box-shadow:0 26px 60px #0007;text-align:start}
html.sl-ec-ready[data-course-user] .jewelry-panel>.medallion{display:none}
html.sl-ec-ready[data-course-user] .jewelry-panel>.brand{font-family:Georgia,serif;letter-spacing:.18em;font-size:clamp(12px,1.6vw,15px);color:#eed5a3;text-transform:uppercase;text-align:center;margin:4px auto 8px}
html.sl-ec-ready[data-course-user] .jewelry-panel>h1{font:400 clamp(24px,3.1vw,43px)/1.2 Georgia,serif;margin:10px auto 15px;text-align:center;color:#f8ead1;letter-spacing:.02em}
html.sl-ec-ready[data-course-user] .jewelry-panel>h1:lang(ja),html.sl-ec-ready[data-course-user] .jewelry-panel>h1:lang(zh),html.sl-ec-ready[data-course-user] .jewelry-panel>h1:lang(ko),html.sl-ec-ready[data-course-user] .jewelry-panel>h1:lang(ar){font-family:system-ui,sans-serif}
.sl-ec-hero{position:relative;overflow:hidden;min-height:clamp(205px,31vw,440px);border-radius:12px;isolation:isolate;background:#100b09;display:grid;align-items:center;margin:15px 0 20px;border:1px solid #c7a46980}
.sl-ec-hero.sl-ec-mobile-intro{background:#0d0908;min-height:0!important;width:min(100%,460px);margin:10px auto 16px;display:block;aspect-ratio:512/688;transition:opacity .45s ease,max-height .45s ease;max-height:70vh}
.sl-ec-hero.sl-ec-mobile-intro:after{display:none}
.sl-ec-hero.sl-ec-mobile-intro video{display:block;width:100%;height:100%;max-height:70vh;object-fit:contain;aspect-ratio:512/688;background:#0d0908;pointer-events:none}
.sl-ec-intro-actions{position:absolute;inset-inline:8px;bottom:8px;display:flex;justify-content:flex-end;gap:7px;z-index:2}
.sl-ec-intro-actions button{color:#ffe8b2;background:#20161eea;border:1px solid #b99551;border-radius:20px;padding:7px 12px;font:600 12px/1.3 system-ui;cursor:pointer}
.sl-ec-intro-actions button[hidden]{display:none!important}
.sl-ec-hero.sl-ec-mobile-intro.is-ending{opacity:0;max-height:0;pointer-events:none}
.sl-ec-hero[hidden],.sl-ec-search[hidden],.sl-ec-nav[hidden]{display:none!important}
.sl-ec-hero img{position:absolute;top:0;right:0;left:auto;width:auto;max-width:100%;height:100%;object-fit:contain;object-position:right center;opacity:0;transition:opacity 2s ease;z-index:-2;transform:none;pointer-events:none;-webkit-mask-image:linear-gradient(to right,transparent 0%,rgba(0,0,0,.3) 8%,#000 27%);mask-image:linear-gradient(to right,transparent 0%,rgba(0,0,0,.3) 8%,#000 27%)}
.sl-ec-hero img.is-current{opacity:1;animation:slEcPan 12s ease-out both}
.sl-ec-hero.is-paused img.is-current{animation-play-state:paused}
@keyframes slEcPan{from{filter:brightness(.96)}to{filter:brightness(1.04)}}
.sl-ec-hero:after{position:absolute;inset:0;content:'';z-index:-1;background:linear-gradient(90deg,rgba(8,6,9,.81),rgba(12,8,9,.47) 43%,transparent 72%);pointer-events:none}
.sl-ec-hero[dir=rtl] img{right:auto;left:0;object-position:left center;-webkit-mask-image:linear-gradient(to left,transparent 0%,rgba(0,0,0,.3) 8%,#000 27%);mask-image:linear-gradient(to left,transparent 0%,rgba(0,0,0,.3) 8%,#000 27%)}

.sl-ec-hero[dir=rtl]:after{background:linear-gradient(270deg,rgba(8,6,9,.88),rgba(12,8,9,.47) 52%,transparent 100%)}
.sl-ec-hero-copy{max-width:min(50%,650px);padding:clamp(17px,4vw,70px);color:#fff4e0}
.sl-ec-hero-copy>span{display:block;color:#f2cb86;font:500 clamp(10px,1.2vw,14px)/1.5 system-ui;letter-spacing:.16em;text-transform:uppercase}
.sl-ec-hero-copy>h2{font:400 clamp(25px,4vw,54px)/1.1 Georgia,serif;margin:10px 0 18px;overflow-wrap:anywhere;letter-spacing:.01em;color:#fff4e0}
.sl-ec-hero-copy a{text-decoration:none!important;border:1px solid #e0bc78!important;border-radius:4px;background:#1f1819b0!important;color:#fff0ca!important;display:inline-flex;align-items:center;padding:11px 18px;font:600 13px/1.25 system-ui;min-height:38px}
.sl-ec-dots{position:absolute;inset-inline-end:15px;bottom:12px;display:flex;align-items:center;gap:7px}
.sl-ec-dots button,.sl-ec-sound{appearance:none;display:grid;place-items:center;width:34px;height:34px;border:1px solid #c4a46c99;border-radius:50%;background:#1b1216d9;color:#f6dda6;font:600 13px system-ui;cursor:pointer}
.sl-ec-dots button[aria-pressed=true]{background:#d7b275;color:#21191c}
.sl-ec-controls{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;margin:10px 0 13px}
.sl-ec-nav{min-width:0;display:flex;gap:0;overflow-x:auto;scrollbar-width:thin;scrollbar-color:#d1b078 #241c22;position:relative;align-items:center;border-bottom:1px solid #c7a46966}
.sl-ec-nav a{color:#e5dccb!important;text-decoration:none!important;font:500 13px/1.35 system-ui;white-space:nowrap;border-bottom:2px solid transparent;min-height:44px;padding:11px 14px;display:flex;align-items:center;flex:0 0 auto;cursor:pointer}
.sl-ec-nav a[aria-current=page]{color:#ffe4a7!important;border-color:#e4ba6f;font-weight:650}
.sl-ec-nav a:hover{color:#ffdf95!important;background:#f6d88e0b}
.sl-ec-search{display:flex;gap:12px;align-items:center;justify-content:space-between;margin:0 0 17px}
.sl-ec-search input{background:#f5efe6!important;color:#241c1d!important;border:1px solid #ab8753!important;padding:12px 15px!important;border-radius:4px!important;min-height:44px;font:400 15px/1.3 system-ui;flex:1;min-width:0;max-width:630px}
.sl-ec-search output{font:500 13px system-ui;color:#dfccad;white-space:nowrap}
html.sl-ec-ready[data-course-user] #jewelry-catalog{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important;margin:0!important}
html.sl-ec-ready[data-course-user] #jewelry-catalog[hidden]{display:none!important}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card{background:linear-gradient(155deg,#fbf6ee,#e9e0d4)!important;color:#272025!important;border:1px solid #b28f5e!important;border-radius:4px!important;box-shadow:0 4px 12px #0003;min-width:0!important;min-height:0!important;padding:0!important;gap:0!important;display:flex!important;flex-direction:column!important;justify-content:stretch!important;align-items:stretch!important;text-align:start!important;text-decoration:none!important;overflow:hidden;transition:transform .2s,box-shadow .2s}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card[hidden],html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card.sl-ec-filtered{display:none!important}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card:hover{transform:translateY(-3px);box-shadow:0 8px 28px #d2ad6855}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card>strong{font:600 clamp(13px,1.2vw,17px)/1.35 system-ui!important;color:#30241e!important;padding:13px 14px 15px;display:block;min-height:4.3em;overflow-wrap:anywhere}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card>strong:after{content:' ↗';color:#967440;font-weight:400}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art,.sl-ec-cover{display:block;width:100%;height:auto;aspect-ratio:1.43;overflow:hidden;border:0!important;border-bottom:1px solid #c5ae86!important;border-radius:0!important;position:relative;background:#f5f0e7}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art img,.sl-ec-cover img{display:block;width:100%;height:100%;object-fit:cover;border-radius:0!important}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art img{object-fit:contain}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art small{display:none!important}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card.has-jewelry-photo>.sl-ec-cover{display:none}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card:has(.sl-ec-cover)>.symbol{display:none}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card:has(.jewelry-card-art)>.symbol{display:none}
html.sl-ec-ready[data-course-user] #category-view{padding:clamp(12px,2vw,32px)!important;border-top:1px solid #c5a56e66;background:rgba(20,15,21,.8);border-radius:6px}
html.sl-ec-ready[data-course-user] #category-view h2,html.sl-ec-ready[data-course-user] #category-view h3{letter-spacing:.005em}
html.sl-ec-ready[data-course-user] #category-view h2{font-family:Georgia,serif;font-weight:400;color:#f8e2b5}
html.sl-ec-ready[data-course-user] #category-view p{line-height:1.68}
html.sl-ec-ready[data-course-user] .jewelry-back{border:0!important;border-bottom:1px solid #a98e5a!important;border-radius:0!important;background:transparent!important;padding:8px 0!important;color:#f6d99a!important}
html.sl-ec-ready[data-course-user] :is(#sl-jewelry-diy,#sl-jewelry-workshop,#sl-jewelry-buying,#sl-jewelry-pricing,#sl-jewelry-clients-marketing,#sl-jewelry-brands,#sl-jewelry-rhino,#sl-jewelry-filing,#sl-jewelry-wax-engraving,#sl-jewelry-care,.sl-gem-reference,.sl-jstyle) summary{border-radius:4px!important;font-weight:550!important;line-height:1.45!important;padding:15px 18px!important}
html.sl-ec-ready[data-course-user] :is(#sl-jewelry-diy,#sl-jewelry-workshop,#sl-jewelry-buying,#sl-jewelry-pricing,#sl-jewelry-clients-marketing,#sl-jewelry-brands,#sl-jewelry-rhino,#sl-jewelry-filing,#sl-jewelry-wax-engraving,#sl-jewelry-care,.sl-gem-reference,.sl-jstyle) summary::after{content:'›'!important;background:transparent!important;box-shadow:none!important;border:0!important;color:#e9c57e!important;font:400 25px/1 Georgia,serif!important;display:grid!important;place-items:center!important;flex:0 0 29px!important;width:29px!important;height:29px!important;min-width:29px!important;min-height:29px!important}
html.sl-ec-ready[data-course-user] :is(#sl-jewelry-diy,#sl-jewelry-workshop,#sl-jewelry-buying,#sl-jewelry-pricing,#sl-jewelry-clients-marketing,#sl-jewelry-brands,#sl-jewelry-rhino,#sl-jewelry-filing,#sl-jewelry-wax-engraving,#sl-jewelry-care,.sl-gem-reference,.sl-jstyle) details[open]>summary::after,
html.sl-ec-ready[data-course-user] :is(#sl-jewelry-diy,#sl-jewelry-workshop,#sl-jewelry-buying,#sl-jewelry-pricing,#sl-jewelry-clients-marketing,#sl-jewelry-brands,#sl-jewelry-rhino,#sl-jewelry-filing,#sl-jewelry-wax-engraving,#sl-jewelry-care,.sl-gem-reference,.sl-jstyle)[open]>summary::after{content:'⌄'!important;background:transparent!important}
.sl-ec-reader-group{display:block!important}
.sl-ec-reader-group>details:not(.sl-ec-reading){display:none!important}
.sl-ec-reading{display:block!important;width:100%!important;border-radius:6px!important;grid-column:1/-1!important}
.sl-ec-reading>summary{font:400 clamp(21px,2.55vw,34px)/1.25 Georgia,serif!important;background:transparent!important;border:0!important;color:#fbe2a9!important}
.sl-ec-reading>summary::after{visibility:hidden}
.sl-ec-reader-back{border:0;border-bottom:1px solid #ad8f60;background:transparent;color:#fce0a4;font:600 14px system-ui;min-height:42px;padding:9px 11px;margin:5px 0 14px;cursor:pointer}
.sl-ec-reading :is(p,li){line-height:1.7}
.sl-ec-ready :is(.sl-ec-nav a,.sl-ec-hero a,.sl-ec-dots button,.sl-ec-sound,.sl-ec-reader-back):focus-visible{outline:2px solid #ffd88d;outline-offset:3px}
@media(min-width:1450px){html.sl-ec-ready[data-course-user] #jewelry-catalog{grid-template-columns:repeat(5,minmax(0,1fr))!important}}
@media(max-width:980px){html.sl-ec-ready[data-course-user] #jewelry-catalog{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@media(max-width:600px){html.sl-ec-ready[data-course-user] #jewelry-catalog{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}.sl-ec-hero{min-height:225px}.sl-ec-hero-copy{max-width:65%;padding:18px}.sl-ec-hero-copy>h2{font-size:27px}.sl-ec-hero img{object-position:70% center}.sl-ec-hero:after{background:linear-gradient(90deg,#130d12e8,#130d12a0 52%,#120d1233)}.sl-ec-dots{gap:4px;bottom:8px;inset-inline-end:8px}.sl-ec-dots button{width:29px;height:29px}.sl-ec-nav a{padding:10px;font-size:12px}.sl-ec-search{gap:7px}.sl-ec-search input{font-size:16px!important}.sl-ec-search output{font-size:12px}html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card>strong{padding:9px;font-size:13px!important;min-height:4.4em}}
@media(prefers-reduced-motion:reduce){.sl-ec-hero img,.sl-ec-hero img.is-current{animation:none!important;transition:none!important}html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card{transition:none!important}}
.sl-ec-spark{position:fixed;width:4px;height:4px;pointer-events:none!important;z-index:2147481000;border-radius:50%;background:#ffe59b;box-shadow:0 0 7px 1px #e9b24d;animation:slEcSpark .65s ease-out forwards}
@keyframes slEcSpark{0%{opacity:.9;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.15)}}
@media(prefers-reduced-motion:reduce){.sl-ec-spark{display:none!important}}
@media print{.sl-ec-spark,.sl-ec-hero,.sl-ec-controls,.sl-ec-search,.sl-ec-reader-back{display:none!important}}
/* Compact round photo medallions, matching the main Light of the Sun desktop. */
html.sl-ec-ready[data-course-user] #jewelry-catalog{
  grid-template-columns:repeat(6,minmax(0,1fr))!important;
  gap:clamp(9px,1.25vw,20px)!important;align-items:start!important
}
html.sl-ec-ready[data-course-user].sl-ec-detail #jewelry-catalog{display:none!important}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card{
  background:transparent!important;border:1px solid transparent!important;border-radius:16px!important;
  box-shadow:none!important;align-items:center!important;justify-content:flex-start!important;
  text-align:center!important;padding:8px 3px 10px!important;gap:9px!important;color:#f7dec0!important
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card:hover{
  background:rgba(232,186,100,.075)!important;box-shadow:none!important;transform:none!important
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card:focus-visible{
  outline:2px solid #f4cd87!important;outline-offset:2px!important
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art,
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .sl-ec-cover{
  width:min(100%,clamp(105px,11vw,158px))!important;max-width:100%!important;height:auto!important;
  aspect-ratio:1/1!important;border-radius:50%!important;
  border:2px solid #c7a45f!important;box-shadow:0 0 17px #ebbc5a35,inset 0 0 11px #f0c47755;
  background:radial-gradient(circle at 39% 20%,#f6efe2,#d6c6ad)!important;
  transition:transform .2s ease,box-shadow .2s ease;flex:none!important;margin-inline:auto!important
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card.has-jewelry-photo>.sl-ec-cover{display:none!important}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art img,
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .sl-ec-cover img{
  border-radius:50%!important;box-sizing:border-box
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art img{
  padding:7%!important;object-fit:contain!important
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .sl-ec-cover img{object-fit:cover!important;object-position:75% center}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card:hover :is(.jewelry-card-art,.sl-ec-cover){
  transform:scale(1.045);box-shadow:0 0 25px #ffce7288,inset 0 0 12px #efbc4d77
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card>strong{
  color:#f9e2a9!important;text-align:center!important;min-height:2.8em!important;
  padding:0 2px!important;font-weight:560!important;line-height:1.36!important;text-shadow:0 1px 4px #08050b
}
html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card>strong:after{content:''!important}
@media(max-width:1100px){html.sl-ec-ready[data-course-user] #jewelry-catalog{grid-template-columns:repeat(5,minmax(0,1fr))!important}}
@media(max-width:850px){html.sl-ec-ready[data-course-user] #jewelry-catalog{grid-template-columns:repeat(4,minmax(0,1fr))!important}}
@media(max-width:560px){
 html.sl-ec-ready[data-course-user] #jewelry-catalog{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px!important}
 html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card{padding:5px 1px 8px!important;gap:7px!important}
 html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .jewelry-card-art,
 html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card .sl-ec-cover{width:min(100%,96px)!important}
 html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card>strong{font-size:12px!important;min-height:3em!important}
}
@media(max-width:340px){html.sl-ec-ready[data-course-user] #jewelry-catalog{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(prefers-reduced-motion:reduce){html.sl-ec-ready[data-course-user] #jewelry-catalog .jewelry-card :is(.jewelry-card-art,.sl-ec-cover){transition:none!important;transform:none!important}}

/* Persistent VIP medallion navigation. Actual lessons retain their existing private route. */
html.sl-ec-ready[data-course-user] #jewelry-catalog{display:none!important}
html.sl-ec-ready[data-course-user] .sl-ec-controls{display:flex;justify-content:flex-end;margin:6px 0 9px}
html.sl-ec-ready[data-course-user] .sl-ec-nav{
 display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(9px,1.5vw,20px);
 overflow:visible!important;border:0!important;align-items:start!important;padding:9px 5px 25px;
 margin:0 0 14px;scrollbar-width:none
}
html.sl-ec-ready[data-course-user] .sl-ec-nav::-webkit-scrollbar{display:none}
html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link{
 display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;
 gap:9px;padding:6px 2px 12px!important;min-width:0;min-height:0;white-space:normal!important;
 text-align:center;text-decoration:none!important;border:1px solid transparent!important;border-radius:14px!important;
 background:transparent!important;color:#f9e2ad!important;font:500 clamp(12px,1.12vw,15px)/1.3 system-ui!important
}
.sl-ec-medallion{
 display:grid;place-items:center;position:relative;
 width:min(100%,clamp(100px,10.5vw,148px));aspect-ratio:1/1;border-radius:50%;flex:none;
 border:2px solid #d0a65e;box-shadow:0 0 16px #d8a64d48,inset 0 0 14px #f2bf6455;
 background:radial-gradient(circle at 39% 22%,#f8f2e4,#cab28c);isolation:isolate;
 transition:box-shadow .24s ease,transform .23s ease
}
.sl-ec-medallion img{display:block;width:100%;height:100%;object-fit:contain;box-sizing:border-box;padding:7%;border-radius:50%;position:absolute;inset:0}
.sl-ec-medallion img.sl-ec-editorial-photo{padding:0;object-fit:cover;object-position:74% center}
.sl-ec-medallion .sl-ec-home-sun{font:500 clamp(35px,5vw,68px)/1 Georgia,serif;color:#fff1b2;text-shadow:0 0 13px #e29c27}
.sl-ec-medallion.sl-ec-home{
 background:radial-gradient(circle at 35% 20%,#77502d,#281c24 65%,#1b141c);
 box-shadow:0 0 15px #e9b65f55,inset 0 0 12px #ffcb6555
}
.sl-ec-med-label{display:block;overflow-wrap:anywhere;line-height:1.3;min-height:2.6em}
html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link:hover .sl-ec-medallion{
 transform:scale(1.075);box-shadow:0 0 25px 2px #ffd781b0,inset 0 0 12px #e6b95380
}
html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link[aria-current=page] .sl-ec-medallion{
 border-color:#fff0ac;box-shadow:0 0 0 3px #b98230,0 0 0 7px #f7d2814a,0 0 29px 5px #ffca67b0;
 transform:scale(1.015)
}
@media(hover:hover){html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link[aria-current=page]:hover .sl-ec-medallion{transform:scale(1.075)}html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link:hover .sl-ec-med-label{color:#fff1c7;text-shadow:0 0 9px #d7a64c90}}
@media(prefers-reduced-motion:reduce){html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link:hover .sl-ec-medallion{transform:none!important}}
.sl-ec-med-link[aria-current=page] .sl-ec-medallion:after{
 content:'';position:absolute;inset:-8px;border-radius:50%;pointer-events:none;z-index:-1;
 background:radial-gradient(circle at 15% 15%,#fff9c9 0 1.8px,transparent 3px),radial-gradient(circle at 93% 40%,#ffe7ac 0 1.5px,transparent 3px),radial-gradient(circle at 25% 92%,#fff3a7 0 1.8px,transparent 3px),radial-gradient(circle at 79% 12%,#f9d17f 0 1.5px,transparent 3px);
 animation:slEcMedGlow 2.8s ease-in-out infinite
}
@keyframes slEcMedGlow{0%,100%{opacity:.65;transform:rotate(-6deg) scale(.98)}50%{opacity:1;transform:rotate(8deg) scale(1.04)}}
html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link[aria-current=page] .sl-ec-med-label{color:#ffe3a0;font-weight:700}
html.sl-ec-ready[data-course-user] .sl-ec-nav .sl-ec-filtered{display:none!important}
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{
 position:relative;top:auto;z-index:auto;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;
 padding:10px 6px 8px;background:linear-gradient(150deg,#221b24f5,#1a141bf2);border:1px solid #bc92564a!important;
 border-radius:14px;box-shadow:0 8px 22px #09050a50;backdrop-filter:blur(12px);max-height:none;overflow-y:visible!important
}
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav a.sl-ec-med-link{gap:7px;padding:5px 2px 7px!important;font-size:11px!important}
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-medallion{width:min(100%,67px)!important}
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-home-sun{font-size:33px}
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-med-label{min-height:2.6em}
html.sl-ec-ready[data-course-user].sl-ec-detail :is(#category-view,#sl-jewelry-diy,#sl-jewelry-filing,#sl-jewelry-wax-engraving,#sl-jewelry-care,#sl-jewelry-clients-marketing,#sl-jewelry-pricing,#sl-jewelry-brands){scroll-margin-top:18px}
@media(max-width:1100px){html.sl-ec-ready[data-course-user] .sl-ec-nav{grid-template-columns:repeat(5,minmax(0,1fr))}html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{grid-template-columns:repeat(8,minmax(0,1fr))}}
@media(max-width:850px){html.sl-ec-ready[data-course-user] .sl-ec-nav{grid-template-columns:repeat(4,minmax(0,1fr))}html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{grid-template-columns:repeat(6,minmax(0,1fr))}}
@media(max-width:600px){
 html.sl-ec-ready[data-course-user] .sl-ec-nav{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:9px 3px 15px}
 html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link{padding:5px 2px 8px!important;font-size:12px!important;gap:7px}
 .sl-ec-medallion{width:min(100%,88px)}
 html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{display:grid!important;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:87px;gap:3px;overflow-x:auto!important;overflow-y:hidden!important;max-height:none;scroll-snap-type:x proximity;padding:10px 8px 5px}
 html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav a.sl-ec-med-link{scroll-snap-align:center;min-width:0;max-width:87px;font-size:11px!important}
 html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-medallion{width:53px!important}
 html.sl-ec-ready[data-course-user].sl-ec-detail :is(#category-view,#sl-jewelry-diy,#sl-jewelry-filing,#sl-jewelry-wax-engraving,#sl-jewelry-care){scroll-margin-top:12px}
}
@media(max-width:340px){html.sl-ec-ready[data-course-user]:not(.sl-ec-detail) .sl-ec-nav{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){.sl-ec-med-link[aria-current=page] .sl-ec-medallion:after{animation:none!important}.sl-ec-medallion{transition:none!important}}

/* Keep medallion dimensions consistent between All sections and a selected lesson. */
html.sl-ec-ready[data-course-user] .sl-ec-nav,
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{
 grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;padding:10px 6px 12px
}
html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link,
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav a.sl-ec-med-link{
 gap:7px;padding:5px 2px 8px!important;font-size:12px!important
}
html.sl-ec-ready[data-course-user] .sl-ec-medallion,
html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-medallion{
 width:min(100%,74px)!important
}
html.sl-ec-ready[data-course-user] .sl-ec-home-sun,html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-home-sun{font-size:34px}
@media(max-width:1100px){html.sl-ec-ready[data-course-user] .sl-ec-nav,html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{grid-template-columns:repeat(8,minmax(0,1fr))}}
@media(max-width:850px){html.sl-ec-ready[data-course-user] .sl-ec-nav,html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{grid-template-columns:repeat(6,minmax(0,1fr))}}
@media(max-width:600px){
 html.sl-ec-ready[data-course-user] .sl-ec-nav{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
 html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:79px;overflow-x:auto!important;overflow-y:hidden!important;gap:4px}
 html.sl-ec-ready[data-course-user] .sl-ec-nav a.sl-ec-med-link,html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-nav a.sl-ec-med-link{font-size:11px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-medallion,html.sl-ec-ready[data-course-user].sl-ec-detail .sl-ec-medallion{width:min(100%,60px)!important}
}
@media(max-width:340px){html.sl-ec-ready[data-course-user]:not(.sl-ec-detail) .sl-ec-nav{grid-template-columns:repeat(3,minmax(0,1fr))}}

/* Jewelry pointer: an original gilded pin with a faceted stone and precise tip. */
@media(any-hover:hover) and (any-pointer:fine){
 html.sl-ec-ready[data-course-user] :where(body,body *):not(:where(input:not([type]),input:is([type="text"],[type="search"],[type="email"],[type="password"],[type="tel"],[type="url"],[type="number"]),textarea,[contenteditable="true"],[contenteditable="true"] *,canvas,[draggable="true"],[draggable="true"] *,[data-sl-native-cursor],[data-sl-native-cursor] *,[style*="cursor:grab"],[style*="cursor: grab"],[style*="cursor:resize"],[style*="-resize"])){cursor:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2235%22%20height%3D%2235%22%20viewBox%3D%220%200%2035%2035%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23fff4b9%22%2F%3E%3Cstop%20offset%3D%22.25%22%20stop-color%3D%22%23f7cc68%22%2F%3E%3Cstop%20offset%3D%22.55%22%20stop-color%3D%22%23ad7226%22%2F%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fff0a3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a16619%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22d%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23ffffff%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23dbf2f4%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a88b64%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M3%202L10.5%2028L16%2020.2L25.5%2027L30%2020.2L3%202Z%22%20fill%3D%22%235a3911%22%20stroke%3D%22%232e210e%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M3%202L10.5%2028L16%2020.2L25.5%2027L30%2020.2L3%202Z%22%20fill%3D%22url(%23g)%22%20stroke%3D%22%23ffe8a1%22%20stroke-width%3D%221.25%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M6.2%206.5L12%2019.8L17.2%2014.2Z%22%20fill%3D%22%23fff1b6%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M18.1%2015.6L22.2%2013.8L27.1%2018.4L22.1%2024.1L17%2019.6Z%22%20fill%3D%22url(%23d)%22%20stroke%3D%22%239e6a24%22%20stroke-width%3D%22.85%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M18.1%2015.6L22.1%2024.1L22.2%2013.8M17%2019.6L27.1%2018.4%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%22.65%22%2F%3E%3Cpath%20d%3D%22M28%205l1.3%203.9%203.7%201.2-3.7%201.3L28%2015l-1.3-3.6-3.6-1.3%203.6-1.2Z%22%20fill%3D%22%23fff6b9%22%20stroke%3D%22%23e7bc5e%22%20stroke-width%3D%22.45%22%2F%3E%3C%2Fsvg%3E") 3 2,auto!important}
 html.sl-ec-ready[data-course-user] :where(a[href],button,summary,[role="button"]):not(:disabled):not([aria-disabled="true"]){cursor:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2235%22%20height%3D%2235%22%20viewBox%3D%220%200%2035%2035%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23fff4b9%22%2F%3E%3Cstop%20offset%3D%22.25%22%20stop-color%3D%22%23f7cc68%22%2F%3E%3Cstop%20offset%3D%22.55%22%20stop-color%3D%22%23ad7226%22%2F%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fff0a3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a16619%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22d%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23ffffff%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23dbf2f4%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23a88b64%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M3%202L10.5%2028L16%2020.2L25.5%2027L30%2020.2L3%202Z%22%20fill%3D%22%235a3911%22%20stroke%3D%22%232e210e%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M3%202L10.5%2028L16%2020.2L25.5%2027L30%2020.2L3%202Z%22%20fill%3D%22url(%23g)%22%20stroke%3D%22%23ffe8a1%22%20stroke-width%3D%221.25%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M6.2%206.5L12%2019.8L17.2%2014.2Z%22%20fill%3D%22%23fff1b6%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M18.1%2015.6L22.2%2013.8L27.1%2018.4L22.1%2024.1L17%2019.6Z%22%20fill%3D%22url(%23d)%22%20stroke%3D%22%239e6a24%22%20stroke-width%3D%22.85%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M18.1%2015.6L22.1%2024.1L22.2%2013.8M17%2019.6L27.1%2018.4%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%22.65%22%2F%3E%3Cpath%20d%3D%22M28%205l1.3%203.9%203.7%201.2-3.7%201.3L28%2015l-1.3-3.6-3.6-1.3%203.6-1.2Z%22%20fill%3D%22%23fff6b9%22%20stroke%3D%22%23e7bc5e%22%20stroke-width%3D%22.45%22%2F%3E%3C%2Fsvg%3E") 3 2,pointer!important}
 html.sl-ec-ready[data-course-user] :where(input:not([type]),input:is([type="text"],[type="search"],[type="email"],[type="password"],[type="tel"],[type="url"],[type="number"]),textarea,[contenteditable="true"],[contenteditable="true"] *){cursor:text!important}
 html.sl-ec-ready[data-course-user] :where(button:disabled,input:disabled,select:disabled,[aria-disabled="true"]){cursor:not-allowed!important}
}

/* Only the chosen rubric is rendered below the medallion navigation. */
html.sl-ec-ready[data-course-user] :is(#sl-gem-properties,#sl-gem-discoveries,#sl-gem-laboratory,#sl-jewelry-brands,#sl-jewelry-style,#sl-jewelry-pricing,#sl-jewelry-clients-marketing,#sl-jewelry-wax-engraving,#sl-jewelry-filing,#sl-jewelry-care,#sl-jewelry-diy,#sl-jewelry-workshop,#sl-jewelry-demand-section,#sl-jewelry-buying,#sl-jewelry-rhino):not(.sl-ec-chosen-rubric){display:none!important}
html.sl-ec-ready[data-course-user]:not(.sl-ec-detail) #category-view{display:none!important}
html.sl-ec-ready[data-course-user] .sl-ec-chosen-rubric[open]>summary{font-family:Georgia,serif;font-size:clamp(21px,3vw,32px)!important;line-height:1.3}
html.sl-ec-ready[data-course-user] .sl-ec-chosen-rubric[open]>summary:after{opacity:.6}
html.sl-ec-ready[data-course-user] .sl-ec-chosen-rubric{scroll-margin-top:18px}

/* The Courses for Yourself return link belongs inside the course header. */
html.sl-ec-ready[data-course-user] .jewelry-panel>.sl-ec-back-nav{
 display:flex!important;justify-content:flex-start;align-items:center;margin:0 0 8px!important;padding:0!important;
 min-height:34px;text-align:start
}
html.sl-ec-ready[data-course-user] .jewelry-panel>.sl-ec-back-nav #course-home-back{
 display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:7px 13px;
 border:1px solid #be9a5c;color:#f6d598;background:#2a1d27b8;border-radius:999px;
 font:500 13px/1.25 system-ui;text-decoration:none
}
@media(max-width:600px){html.sl-ec-ready[data-course-user] .jewelry-panel>.sl-ec-back-nav{margin:0 0 6px!important}}

/* Founder-curated external YouTube resources, matched to the selected rubric. */
.sl-ec-recommend{margin:18px 0 5px;padding:14px 16px;border:1px solid #b8904c80;border-radius:12px;background:linear-gradient(125deg,#37251cba,#1d1721e8);text-align:start;color:#f5dda7}
.sl-ec-youtube{display:inline-grid!important;place-items:center;vertical-align:middle;inline-size:34px;block-size:34px;margin-inline-start:12px;border-radius:50%;border:1px solid #c4a46c;background:#211821;text-decoration:none!important;box-sizing:border-box;transition:box-shadow .2s,transform .2s}
.sl-ec-youtube:hover{transform:scale(1.06);box-shadow:0 0 12px #f5c86b88}
.sl-ec-youtube-mark{display:grid;place-items:center;width:22px;height:15px;background:#e62117;border-radius:4px}
.sl-ec-youtube-mark:after{content:'';display:block;width:0;height:0;border-top:4px solid transparent;border-bottom:4px solid transparent;border-left:7px solid #fff;margin-left:2px}
.sl-ec-youtube:focus-visible{outline:2px solid #ffda8a;outline-offset:3px}
@media(prefers-reduced-motion:reduce){.sl-ec-youtube:hover{transform:none}}
.sl-ec-recommend>strong{display:block;font-size:15px;margin-bottom:9px}
.sl-ec-recommend-list{display:flex;flex-wrap:wrap;gap:8px}
.sl-ec-recommend-list a{display:inline-flex;align-items:center;gap:7px;flex:1 1 210px;max-width:100%;padding:10px 12px;min-height:38px;box-sizing:border-box;border:1px solid #bb955c;border-radius:8px;background:#281f27;color:#f8dca0!important;text-decoration:none!important;overflow-wrap:anywhere;font:500 13px/1.35 system-ui}
.sl-ec-recommend-list a:hover{box-shadow:0 0 15px #e2b75d44;border-color:#f2d794}
.sl-ec-recommend-channel{display:inline-block;margin-top:10px;font:500 12px system-ui;color:#f6c77c!important}
@media(max-width:600px){.sl-ec-recommend-list a{flex:1 1 100%}}
/* Compact course settings, preserving original preference controls and credits. */
html.sl-ec-ready[data-course-user] .sl-ec-back-nav{position:relative!important;z-index:30}
.sl-ec-settings{position:static!important;flex:none;margin:0!important;padding:0!important;border:0!important;background:none!important}
.sl-ec-settings>summary{display:inline-grid!important;place-items:center;width:36px;height:36px;min-width:36px;box-sizing:border-box;padding:0!important;border:1px solid #c2a061;border-radius:50%;background:linear-gradient(135deg,#31252b,#201922);color:#f8db9d;font:500 23px/1 system-ui;list-style:none;cursor:pointer}
.sl-ec-settings>summary::-webkit-details-marker{display:none}.sl-ec-settings>summary::marker,.sl-ec-settings>summary::after,.sl-ec-settings>summary::before{content:none!important;display:none!important}
.sl-ec-settings[open]>summary,.sl-ec-settings>summary:hover{box-shadow:0 0 14px #d4a96070;background:#50392c}
.sl-ec-settings:not([open])>.sl-ec-settings-menu{display:none!important}
.sl-ec-settings-menu{position:absolute;inset-inline-start:0;top:calc(100% + 7px);width:min(390px,100%);z-index:80;padding:12px;box-sizing:border-box;border:1px solid #c2a061;border-radius:13px;background:#211920;box-shadow:0 12px 36px #000a;text-align:start;max-height:70vh;overflow:auto}
.sl-ec-settings-menu>.sl-ec-settings-title{font-size:14px;color:#f8db9d;display:block;margin:0 0 8px}
.sl-ec-settings-motion{display:block;width:100%;margin:0 0 9px;padding:8px 10px;border:1px solid #b99a63;border-radius:8px;background:#332630;color:#f8db9d;text-align:start;font:500 13px/1.3 system-ui}
.sl-ec-settings-menu .sl-course-email-host{margin:0!important;max-width:100%!important}
.sl-ec-settings-menu .sl-course-email-choice{margin:0 0 8px!important;padding:9px!important;border-radius:8px!important}
.sl-ec-settings-menu #jewelry-photo-credits{margin:5px 0 0!important;max-width:100%!important;text-align:start!important}
.sl-ec-settings>summary:focus-visible{outline:2px solid #ffd88d;outline-offset:3px}
/* Unified top controls and a low-profile digital progress rail. */
html.sl-ec-ready[data-course-user] .jewelry-panel>.sl-ec-back-nav{
 display:flex!important;flex-wrap:wrap!important;justify-content:flex-start!important;align-items:center!important;
 gap:8px!important;min-height:37px!important;margin:0 0 10px!important;overflow:visible!important
}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav .sl-jc-toolbar{
 display:inline-flex!important;align-items:center!important;justify-content:flex-start!important;
 flex:0 1 auto!important;gap:8px!important;width:auto!important;max-width:100%!important;margin:0!important;min-width:0!important
}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language{margin:0!important;width:auto!important;min-width:0!important;flex:0 1 auto!important}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav :is(#course-home-back,#jewelry-language > summary,#sl-jewelry-community .sl-jc-link,#sl-project-refresh-button){
 box-sizing:border-box!important;min-height:36px!important;height:36px!important;padding:6px 12px!important;
 background:linear-gradient(135deg,#31252be6,#201922f0)!important;color:#f8db9d!important;
 border:1px solid #c2a061!important;border-radius:999px!important;box-shadow:0 2px 7px #0003;
 font:500 13px/1.15 system-ui!important;text-decoration:none!important;white-space:nowrap!important
}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav #sl-project-refresh-button{
 width:36px!important;min-width:36px!important;max-width:36px!important;padding:0!important;display:inline-grid!important;place-items:center!important
}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav #sl-project-refresh-button span{font-size:19px!important}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language>summary{display:flex!important;align-items:center!important;gap:7px!important;min-width:120px!important;max-width:205px!important}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language>summary img{width:23px!important;height:16px!important;object-fit:cover;border-radius:2px}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav #sl-jewelry-community{margin:0!important;flex:0 1 auto!important;max-width:none!important}
html.sl-ec-ready[data-course-user] .sl-ec-back-nav :is(#course-home-back,#jewelry-language>summary,#sl-jewelry-community .sl-jc-link,#sl-project-refresh-button):hover{background:linear-gradient(135deg,#50392c,#2c2330)!important;box-shadow:0 0 15px #d4a96050}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress{
 display:grid!important;grid-template-columns:minmax(140px,1fr) minmax(100px,3fr) max-content!important;
 grid-template-areas:"heading bar continue" "status status continue";align-items:center!important;
 column-gap:14px!important;row-gap:4px!important;margin:3px 0 12px!important;padding:8px 12px!important;
 border:1px solid #b28f5d66!important;border-radius:10px!important;background:linear-gradient(135deg,#26202a99,#201921bd)!important;
 font:500 12px/1.2 system-ui!important;box-shadow:0 2px 6px #0002
}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>div:first-child{
 grid-area:heading;gap:8px!important;flex-wrap:nowrap!important;font-size:12px!important;white-space:nowrap!important
}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>div:first-child span{font-variant-numeric:tabular-nums;font-weight:600;color:#efd099}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>progress{
 grid-area:bar;height:5px!important;appearance:none;border:0!important;border-radius:6px;background:#8a755752;
 overflow:hidden;accent-color:#e2bd70
}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>progress::-webkit-progress-bar{background:#55473c;border-radius:6px}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>progress::-webkit-progress-value{background:linear-gradient(90deg,#ad7630,#ffe09a);border-radius:6px;box-shadow:0 0 9px #edc06b80}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>progress::-moz-progress-bar{background:linear-gradient(90deg,#ad7630,#ffe09a);border-radius:6px}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>.sl-learning-status{grid-area:status;font-size:10px!important;line-height:1.15}
html.sl-ec-ready[data-course-user] #jewelry-learning-progress>button.sl-learning-button{
 grid-area:continue;justify-self:end;align-self:center;width:auto!important;max-width:100%!important;
 min-height:31px!important;height:auto!important;border-radius:999px!important;padding:6px 12px!important;
 background:linear-gradient(135deg,#eed28c,#b88a43)!important;color:#211821!important;border:1px solid #e1bb74!important;
 font:600 12px/1.2 system-ui!important;box-shadow:0 2px 7px #0004
}
@media(max-width:640px){html.sl-ec-ready[data-course-user] #jewelry-learning-progress{grid-template-columns:minmax(0,1fr) max-content!important;grid-template-areas:"heading continue" "bar continue" "status continue";gap:5px 9px!important;padding:7px 9px!important}html.sl-ec-ready[data-course-user] #jewelry-learning-progress>div:first-child{flex-wrap:wrap!important;font-size:11px!important}html.sl-ec-ready[data-course-user] #jewelry-learning-progress>button.sl-learning-button{max-width:140px!important;font-size:11px!important;min-height:32px!important;padding:5px 9px!important}}
@media(max-width:410px){html.sl-ec-ready[data-course-user] .sl-ec-back-nav{gap:6px!important}html.sl-ec-ready[data-course-user] .sl-ec-back-nav .sl-jc-toolbar{gap:6px!important}html.sl-ec-ready[data-course-user] .sl-ec-back-nav :is(#course-home-back,#jewelry-language>summary,#sl-jewelry-community .sl-jc-link){font-size:12px!important;padding-inline:8px!important}html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language>summary{min-width:95px!important}}

/* Keep chain identity above the realistic image; description remains below. */
html.sl-ec-ready[data-course-user] #chain-panel .chain-card{display:flex!important;flex-direction:column!important}
html.sl-ec-ready[data-course-user] #chain-panel .chain-card>.chain-info{display:contents!important}
html.sl-ec-ready[data-course-user] #chain-panel .chain-card>.chain-info>h3{order:-3!important;padding:12px 12px 3px!important}
html.sl-ec-ready[data-course-user] #chain-panel .chain-card>.chain-info>.chain-international{order:-2!important;padding:0 12px 4px!important}
html.sl-ec-ready[data-course-user] #chain-panel .chain-card>.chain-info>p{order:2!important;padding:0 12px 12px!important;margin-top:8px!important}

/* Mobile: all five header controls stay in a single row, with accessible full labels. */
@media(max-width:760px){
 html.sl-ec-ready[data-course-user] .jewelry-panel>.sl-ec-back-nav{flex-wrap:nowrap!important;gap:5px!important;justify-content:flex-start!important;min-height:40px!important;min-width:0!important;width:100%!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav :is(#course-home-back,#sl-project-refresh-button,.sl-ec-settings>summary){display:inline-grid!important;place-items:center!important;box-sizing:border-box!important;flex:0 0 40px!important;min-width:40px!important;width:40px!important;max-width:40px!important;height:40px!important;min-height:40px!important;padding:0!important;border-radius:50%!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #course-home-back{font-size:0!important;gap:0!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #course-home-back::before{content:"←";font:600 21px/1 system-ui}
 html[dir=rtl].sl-ec-ready[data-course-user] .sl-ec-back-nav #course-home-back::before{content:"→"}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #sl-project-refresh-button span{font-size:21px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav .sl-ec-settings>summary{font-size:23px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav :is(.sl-jc-toolbar,.sl-refresh-lang-group){display:flex!important;flex:1 1 0!important;min-width:0!important;width:auto!important;max-width:none!important;gap:5px!important;align-items:center!important;margin:0!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language{flex:0 0 52px!important;min-width:52px!important;width:52px!important;max-width:52px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language>summary{box-sizing:border-box!important;min-width:52px!important;width:52px!important;max-width:52px!important;min-height:40px!important;height:40px!important;padding:0 6px!important;justify-content:center!important;gap:4px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language-name{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip-path:inset(50%);white-space:nowrap!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language>summary img{flex:none!important;width:23px!important;height:16px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #sl-jewelry-community:not(.sl-jc-empty){flex:1 1 0!important;min-width:0!important;max-width:none!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #sl-jewelry-community .sl-jc-link{display:block!important;box-sizing:border-box!important;width:100%!important;min-height:40px!important;height:40px!important;padding:0 7px!important;font:500 11px/38px system-ui!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;text-align:center!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language .jewelry-language-menu{min-inline-size:min(210px,calc(100vw - 48px))!important;max-inline-size:calc(100vw - 48px)!important;inset-inline-start:auto!important;inset-inline-end:0!important}
}
@media(max-width:350px){
 html.sl-ec-ready[data-course-user] .jewelry-panel>.sl-ec-back-nav,html.sl-ec-ready[data-course-user] .sl-ec-back-nav :is(.sl-jc-toolbar,.sl-refresh-lang-group){gap:4px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav :is(#course-home-back,#sl-project-refresh-button,.sl-ec-settings>summary){flex-basis:36px!important;width:36px!important;min-width:36px!important;max-width:36px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language{flex-basis:46px!important;min-width:46px!important;width:46px!important;max-width:46px!important}
 html.sl-ec-ready[data-course-user] .sl-ec-back-nav #jewelry-language>summary{min-width:46px!important;width:46px!important;max-width:46px!important;padding-inline:4px!important}
}

html.sl-ec-ready[data-course-user] .jewelry-category-real-extras details.intro-jewelry-diagram[open]>summary{display:none!important}

`;
const $=(tag,cl='',txt='')=>{const e=document.createElement(tag);if(cl)e.className=cl;if(txt)e.textContent=txt;return e};
let instance;
function mount({client,state,uid,language='en'}){
 if(!uid||!client||document.documentElement.dataset.courseUser!==uid||!(state?.admin||state?.access?.includes('jewelry')))return;
 instance?.hide();
 const catalog=document.querySelector('#jewelry-catalog');if(!catalog?.parentElement)return;
 const panel=catalog.closest('.jewelry-panel'),courseBack=document.querySelector('#course-home-back'),courseBackNav=courseBack?.closest('nav');const previousBackParent=courseBackNav?.parentElement,previousBackNext=courseBackNav?.nextSibling;if(panel&&courseBackNav&&courseBackNav.parentElement!==panel){courseBackNav.classList.add('sl-ec-back-nav');panel.prepend(courseBackNav);}
 let alive=true,allowed=true,frame=0,slide=0,timer=null,reader=null,ctx=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,sound=true;
 const root=document.documentElement;
 const stage=$('section','sl-ec-hero'),copy=$('div','sl-ec-hero-copy'),brand=$('span','','LIGHT OF THE SUN'),heroTitle=$('h2'),jump=$('a'),pause=$('button','sl-ec-settings-motion');pause.type='button';jump.href='#catalog';copy.append(brand,heroTitle);
 const frames=ASSETS.map((src,i)=>{const im=$('img');im.alt='';im.src=BASE+src;im.decoding='async';im.loading=i===0?'eager':'lazy';im.setAttribute('aria-hidden','true');if(i===0)im.classList.add('is-current');stage.append(im);return im});stage.append(copy);
 const nav=$('nav','sl-ec-nav');
 const settings=$('details','sl-ec-settings'),settingsToggle=$('summary','','⚙'),settingsMenu=$('div','sl-ec-settings-menu'),settingsTitle=$('strong','sl-ec-settings-title');settingsMenu.append(settingsTitle);settings.append(settingsToggle,settingsMenu);
 const movedSettings=new Map();
 const moveSetting=(node)=>{if(!node||settingsMenu.contains(node))return;movedSettings.set(node,{parent:node.parentElement,next:node.nextSibling});settingsMenu.append(node)};
 const closeSettings=e=>{if(settings.open&&!settings.contains(e.target))settings.open=false};
 const escapeSettings=e=>{if(e.key==='Escape'&&settings.open){settings.open=false;settingsToggle.focus()}};
 document.addEventListener('click',closeSettings);document.addEventListener('keydown',escapeSettings);
 const firstSection=[...catalog.parentElement.children].find(x=>x===catalog||(x.id||'').startsWith('sl-jewelry-')||x.classList.contains('sl-gem-reference')||x.classList.contains('sl-jstyle'))||catalog;firstSection.before(stage,nav);
 const style=$('style');style.textContent=css;document.head.append(style);root.classList.add('sl-ec-ready');
 const mobileIntro=matchMedia('(max-width:767px)').matches, introMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!mobileIntro)settingsMenu.append(pause);
 let introDone=mobileIntro&&(seenMobileIntro.has(uid)||introMotion||!(!location.hash||location.hash==='#catalog')),introVideo=null,introSkip=null,introPlay=null,introTimeout=null,introHideTimer=null;
 if(mobileIntro){
  seenMobileIntro.add(uid);stage.classList.add('sl-ec-mobile-intro');stage.replaceChildren();
  if(!introDone){
   introVideo=$('video');introVideo.muted=true;introVideo.defaultMuted=true;introVideo.playsInline=true;introVideo.autoplay=true;introVideo.loop=false;introVideo.preload='auto';introVideo.setAttribute('playsinline','');introVideo.setAttribute('aria-hidden','true');
   const actions=$('div','sl-ec-intro-actions');introSkip=$('button');introSkip.type='button';introPlay=$('button');introPlay.type='button';introPlay.hidden=true;actions.append(introPlay,introSkip);stage.append(introVideo,actions);
   introVideo.addEventListener('ended',()=>finishIntro(true));introVideo.addEventListener('error',()=>finishIntro(false));introVideo.addEventListener('playing',()=>{introPlay.hidden=true;clearTimeout(introTimeout);introTimeout=setTimeout(()=>finishIntro(true),15000)});
   introSkip.addEventListener('click',()=>finishIntro(true));introPlay.addEventListener('click',()=>playIntro());
   introVideo.src=BASE+'intro-mobile.mp4';
  }
 }
 function finishIntro(animate=false){if(!mobileIntro||introDone)return;introDone=true;clearTimeout(introTimeout);introVideo?.pause();if(animate&&!introMotion){stage.classList.add('is-ending');introHideTimer=setTimeout(()=>{stage.hidden=true},450)}else stage.hidden=true}
 function playIntro(){if(!introVideo||introDone)return;introVideo.play().catch(()=>{if(!introDone&&introPlay)introPlay.hidden=false});clearTimeout(introTimeout);introTimeout=setTimeout(()=>finishIntro(false),18000)}
 const lang=()=>{let k=(root.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return labels[k]||labels.en};
 const own=()=>root.dataset.courseUser===uid;
 const visible=()=>alive&&allowed&&own();
 const overview=()=>!location.hash||location.hash==='#catalog';
 const tileCards=()=>[...catalog.querySelectorAll(':scope > .jewelry-card')].filter(c=>!c.hidden&&c.querySelector('strong')?.textContent.trim()&&c.getAttribute('href')?.startsWith('#'));
 // Jewelry-only bubble feedback. Real pointer travel, not layout-generated pointerover,
 // activates a rubric; one short sound may play at a time and nothing is queued on hover.
 let audioLast=-Infinity,audioBusyUntil=0,audioUnlocked=false,audioResume=null,audioPendingUntil=-Infinity;
 let hoverKey='',hoverX=null,hoverY=null,hoverQuietUntil=0;
 const AUDIO_COOLDOWN=240,HOVER_SCROLL_QUIET=300;
 const audioAllowed=()=>sound&&visible()&&!document.hidden&&!window.sunlightMenuTapInstalled;
 function playBubble(){
  if(!audioAllowed()||!audioUnlocked||ctx?.state!=='running')return;
  const now=performance.now(),clock=ctx.currentTime;
  if(now-audioLast<AUDIO_COOLDOWN||clock<audioBusyUntil)return;
  audioLast=now;audioBusyUntil=clock+.16;
  try{const t=clock+.005;
   for(const [start,f,end,d,vol] of [[t,520,290,.105,.055],[t+.035,870,490,.085,.023]]){
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(f,start);o.frequency.exponentialRampToValueAtTime(end,start+d);
    g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(vol,start+.008);g.gain.exponentialRampToValueAtTime(.0001,start+d);
    o.connect(g);g.connect(ctx.destination);o.start(start);o.stop(start+d+.015);o.onended=()=>{try{o.disconnect();g.disconnect()}catch{}};
   }
  }catch{}
 }
 function ensureAudio(){
  if(!audioAllowed()||!audioUnlocked)return;
  try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx??=new A();
   if(ctx.state==='suspended'&&!audioResume){
    audioResume=Promise.resolve(ctx.resume()).then(()=>{const due=audioPendingUntil;audioPendingUntil=-Infinity;if(performance.now()<=due)playBubble()}).catch(()=>{audioPendingUntil=-Infinity}).finally(()=>{audioResume=null});
   }
  }catch{}
 }
 function unlockAudio(e){if(!e?.isTrusted||!audioAllowed())return;audioUnlocked=true;ensureAudio()}
 function chime(hover=false){
  if(!audioAllowed()||!audioUnlocked)return;
  if(hover){if(performance.now()>=hoverQuietUntil)playBubble();return}
  ensureAudio();if(ctx?.state==='running')playBubble();else if(audioResume)audioPendingUntil=performance.now()+AUDIO_COOLDOWN;
 }
 function quietHover(){hoverQuietUntil=Math.max(hoverQuietUntil,performance.now()+HOVER_SCROLL_QUIET)}
 const hoverRubric=e=>{
  if(!e.isTrusted||!['mouse','pen'].includes(e.pointerType)||!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;
  const moved=hoverX===null||Math.abs(e.clientX-hoverX)+Math.abs(e.clientY-hoverY)>=1;
  if(!moved)return;hoverX=e.clientX;hoverY=e.clientY;
  const a=e.target.closest?.('.sl-ec-med-link'),key=a&&nav.contains(a)?a.getAttribute('href')||'':'';
  if(key===hoverKey)return;
  hoverKey=key;
  if(!key||e.buttons||performance.now()<hoverQuietUntil)return;
  chime(true);
 };
 document.addEventListener('pointerdown',unlockAudio,true);document.addEventListener('keydown',unlockAudio,true);
 document.addEventListener('pointermove',hoverRubric,{capture:true,passive:true});
 document.addEventListener('wheel',quietHover,{capture:true,passive:true});document.addEventListener('scroll',quietHover,{capture:true,passive:true});document.addEventListener('touchmove',quietHover,{capture:true,passive:true});

 function show(i){slide=i;frames.forEach((x,j)=>x.classList.toggle('is-current',j===i))}
 function schedule(){clearTimeout(timer);timer=null;if(!mobileIntro&&visible()&&overview()&&!paused&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setTimeout(()=>{show((slide+1)%frames.length);schedule()},10000)}
 function setPause(){stage.classList.toggle('is-paused',paused);pause.textContent=(paused?'▶ ':'Ⅱ ')+lang()[paused?3:2];pause.setAttribute('aria-label',lang()[paused?3:2]);pause.setAttribute('aria-pressed',String(paused));schedule()}
 pause.addEventListener('click',()=>{paused=!paused;setPause()});
 jump.addEventListener('click',e=>{e.preventDefault();nav.scrollIntoView({block:'start',behavior:'smooth'});nav.querySelector('a')?.focus({preventScroll:true})});
 const wallpaper=new URL('../jewelry-wallpapers/',BASE).href;
 function coverURL(h){if(/gem-|gemstone|care|setting/.test(h))return BASE+COVER_FALLBACKS[1];if(/style|brand|necklace|ring/.test(h))return BASE+COVER_FALLBACKS[0];if(/workshop|practice|filing|wax|diy|software|rhino|pricing|metal|refining|clients|demand/.test(h))return BASE+COVER_FALLBACKS[2];return wallpaper+'diamonds.webp'}
 function decorate(card){if(card.querySelector(':scope > .sl-ec-cover'))return;const im=$('img'),cover=$('span','sl-ec-cover');im.src=coverURL(card.getAttribute('href')||'');im.alt='';im.loading='lazy';im.decoding='async';im.draggable=false;cover.append(im);card.prepend(cover);}
 let navSignature='';
 function rebuild(){
  if(!visible())return;const l=lang(),cards=tileCards();heroTitle.textContent=(document.querySelector('#heading')?.textContent||'').trim();jump.textContent=l[0]+' ↓';stage.dir=root.dir==='rtl'?'rtl':'ltr';nav.setAttribute('aria-label',l[0]);setPause();if(introSkip){introSkip.textContent=l[5]+' ›';introPlay.textContent='▶ '+l[3]}
  const cardPhoto=c=>{const p=c.querySelector('.jewelry-card-art img');return p?.currentSrc||p?.getAttribute('src')||''};
  const practiceTriggers=[...catalog.querySelectorAll('.sl-jp-trigger')].filter(x=>!x.hidden);const signature=JSON.stringify([l[0],location.hash,practiceTriggers.map(x=>[x.classList.contains('jp-final-learning'),x.textContent.trim()]),cards.map(c=>[c.getAttribute('href'),c.querySelector('strong').textContent.trim(),cardPhoto(c).startsWith('data:')?'inline:'+cardPhoto(c).length:cardPhoto(c)])]);
  if(signature!==navSignature){
   navSignature=signature;quietHover();const prev=nav.scrollLeft;nav.replaceChildren();
   const makeMed=(href,label,card)=>{
    const a=$('a','sl-ec-med-link'),disc=$('span','sl-ec-medallion'),caption=$('span','sl-ec-med-label',label);
    a.href=href;disc.setAttribute('aria-hidden','true');a.append(disc,caption);
    if(card){const pic=$('img'),src=cardPhoto(card),fallback=coverURL(href);pic.alt='';pic.src=src||fallback;pic.loading='lazy';pic.decoding='async';pic.draggable=false;if(!src)pic.classList.add('sl-ec-editorial-photo');
      pic.addEventListener('error',()=>{if(pic.src!==fallback){pic.src=fallback;pic.classList.add('sl-ec-editorial-photo')}},{once:true});disc.append(pic);
      a.addEventListener('click',ev=>{ev.preventDefault();card.click()})
    }else{disc.classList.add('sl-ec-home');disc.append($('span','sl-ec-home-sun','☀'))}
    if(card&&location.hash===href)a.setAttribute('aria-current','page');
    nav.append(a)
   };
   for(const card of cards)makeMed(card.getAttribute('href'),card.querySelector('strong').textContent.trim(),card);
   for(const trigger of practiceTriggers){const final=trigger.classList.contains('jp-final-learning'),full=trigger.textContent.trim(),short=final?(full.split('·').at(-1)?.trim()||full):full;const a=$('a','sl-ec-med-link'),disc=$('span','sl-ec-medallion sl-ec-home'),label=$('span','sl-ec-med-label',short);a.href=final?'#jewelry-final-exam':'#jewelry-test';a.setAttribute('role','button');a.setAttribute('aria-label',full);disc.setAttribute('aria-hidden','true');disc.append($('span','sl-ec-home-sun',final?'🎓':'✓'));a.append(disc,label);a.onclick=ev=>{ev.preventDefault();trigger.click()};a.onkeydown=ev=>{if(ev.key===' '){ev.preventDefault();trigger.click()}};nav.append(a)}
   nav.scrollLeft=prev;
   requestAnimationFrame(()=>{const active=nav.querySelector('[aria-current=page]');if(active&&nav.scrollWidth>nav.clientWidth){const d=active.offsetLeft-nav.scrollLeft;if(d<0||d+active.offsetWidth>nav.clientWidth)nav.scrollLeft=Math.max(0,active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2)}if(active&&nav.scrollHeight>nav.clientHeight){const top=active.offsetTop-nav.offsetTop;if(top<nav.scrollTop||top+active.offsetHeight>nav.scrollTop+nav.clientHeight)nav.scrollTop=Math.max(0,top-8)}});
  }
  root.classList.toggle('sl-ec-detail',!overview());if(mobileIntro){if(!overview())finishIntro(false);if(!stage.classList.contains('is-ending'))stage.hidden=introDone||!overview()}else stage.hidden=!overview();syncContent();
 }
 function clearReader(close=false){if(!reader)return;const {detail,parent,back}=reader;reader=null;detail.classList.remove('sl-ec-reading');parent.classList.remove('sl-ec-reader-group');back.remove();if(close&&detail.isConnected)detail.open=false}
 function openReader(detail){if(!visible()||!detail.open||!detail.isConnected)return;const p=detail.parentElement;if(!p)return;if(reader?.detail===detail)return;clearReader(true);const back=$('button','sl-ec-reader-back','← '+lang()[5]);back.type='button';back.addEventListener('click',()=>{clearReader(true);detail.querySelector('summary')?.scrollIntoView({block:'center',behavior:'smooth'});detail.querySelector('summary')?.focus({preventScroll:true})});p.insertBefore(back,p.firstChild);p.classList.add('sl-ec-reader-group');detail.classList.add('sl-ec-reading');reader={detail,parent:p,back};back.scrollIntoView({block:'start',behavior:'smooth'})}
 const focusOnClick=e=>{if(e.isTrusted&&e.target.closest?.('#jewelry-catalog .jewelry-card,.sl-ec-nav a,summary,.sl-ec-reader-back,.sl-ec-hero a,#category-view button,#category-view a[href]')){unlockAudio(e);chime()}};
 const recommend=$('aside','sl-ec-recommend'),recommendTitle=$('strong'),recommendList=$('div','sl-ec-recommend-list'),recommendChannel=$('a','sl-ec-recommend-channel','REENGINEERING · YouTube ↗');recommendChannel.href='https://www.youtube.com/@REENGINEERING';recommendChannel.target='_blank';recommendChannel.rel='noopener noreferrer';recommend.append(recommendTitle,recommendList,recommendChannel);
 const chainYoutube=$('a','sl-ec-youtube');chainYoutube.href='https://www.youtube.com/@REENGINEERING';chainYoutube.target='_blank';chainYoutube.rel='noopener noreferrer';chainYoutube.title='REENGINEERING · YouTube';chainYoutube.setAttribute('aria-label','REENGINEERING · YouTube');const chainYoutubeMark=$('span','sl-ec-youtube-mark');chainYoutubeMark.setAttribute('aria-hidden','true');chainYoutube.append(chainYoutubeMark);
 let recommendRoute='';
 function syncRecommendations(route,select,category){if(route==='#chains'){if(recommend.isConnected)recommend.remove();const heading=category&&!category.hidden?category.querySelector('h2'):null;if(heading&&chainYoutube.parentElement!==heading)heading.append(chainYoutube);if(!heading&&chainYoutube.isConnected)chainYoutube.remove();return}if(chainYoutube.isConnected)chainYoutube.remove();const ids=RECOMMEND_ROUTES[route];const host=select?document.querySelector(select):category;if(!ids||!host||host.hidden){if(recommend.isConnected)recommend.remove();return}const key=(root.lang||language||'en').toLowerCase().split('-')[0],title=RECOMMEND_TITLES[key==='nb'?'no':key]||RECOMMEND_TITLES.en;const heading='▶ '+title;if(recommendTitle.textContent!==heading)recommendTitle.textContent=heading;if(recommendRoute!==route){recommendRoute=route;recommendList.replaceChildren();for(const id of ids){const [name,url]=RECOMMEND_SOURCES[id];const link=$('a','','▶ '+name+' ↗');link.href=url;link.target='_blank';link.rel='noopener noreferrer';recommendList.append(link)}}if(recommend.parentElement!==host)host.append(recommend)}
 let openedForRoute=new WeakSet(),contentEpoch='',contentFrame=0;
 function syncChrome(){
  const headerNav=document.querySelector('.sl-ec-back-nav');if(headerNav){
    const languageControl=document.querySelector('#jewelry-language'),toolbar=languageControl?.closest('.sl-jc-toolbar')||languageControl?.closest('.sl-refresh-lang-group')||languageControl;
    if(toolbar&&!headerNav.contains(toolbar))headerNav.append(toolbar);
    const refresh=document.querySelector('#sl-project-refresh-button');if(refresh&&!headerNav.contains(refresh)){const back=headerNav.querySelector('#course-home-back');if(back)back.after(refresh);else headerNav.prepend(refresh)}
    const key=(root.lang||language||'en').toLowerCase().split('-')[0],title=SETTINGS_LABELS[key]||SETTINGS_LABELS.en;settingsToggle.title=title;settingsToggle.setAttribute('aria-label',title);if(settingsTitle.textContent!==title)settingsTitle.textContent=title;
    if(refresh?.parentElement===headerNav){if(refresh.nextElementSibling!==settings)refresh.after(settings)}else if(toolbar?.parentElement===headerNav){if(toolbar.previousElementSibling!==settings)toolbar.before(settings)}else if(settings.parentElement!==headerNav)headerNav.append(settings);
    moveSetting(document.querySelector('[data-sl-course-email="jewelry"]'));moveSetting(document.querySelector('#jewelry-photo-credits'));
  }
  const progress=document.querySelector('#jewelry-learning-progress');
  if(progress&&nav.parentElement&&progress.nextElementSibling!==nav)nav.before(progress);
 }
 function syncContent(){
  if(!visible())return;syncChrome();const route=location.hash||'#catalog',epoch=route+'|'+(root.lang||language);if(epoch!==contentEpoch){contentEpoch=epoch;openedForRoute=new WeakSet()}
  const select=SECTION_ROUTES[route]||'',hosts=[...document.querySelectorAll(SECTION_ROOTS)];
  for(const host of hosts){const chosen=!!select&&host.matches(select);host.classList.toggle('sl-ec-chosen-rubric',chosen);if(!chosen)continue;openSection(host)}
  const category=document.querySelector('#category-view');if(!overview()&&!select&&category&&!category.hidden)openSection(category);syncRecommendations(route,select,category);
  if(route==='#workshop'||route==='#software'){if(category&&!category.hidden)openSection(category)}
  if(route==='#jewelry-practice'){const rhino=document.querySelector('#sl-jewelry-rhino');if(rhino&&!rhino.hidden&&rhino.closest('#sl-jewelry-workshop')){rhino.classList.add('sl-ec-chosen-rubric');openSection(rhino)}}
 }
 function openSection(host){if(host.hidden)return;const details=[...(host.matches('details')?[host]:[]),...host.querySelectorAll('details')];for(const d of details){if(d.hidden||d.closest('#jewelry-photo-credits,.sl-jp-refs,.sl-ec-reader-back')||openedForRoute.has(d))continue;openedForRoute.add(d);d.open=true}}
 function queueContent(){if(contentFrame)return;contentFrame=requestAnimationFrame(()=>{contentFrame=0;syncContent()})}
 const sectionObserver=new MutationObserver(queueContent);sectionObserver.observe(panel||catalog.parentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 function queue(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(reader&&!reader.detail.isConnected)clearReader(false);if(reader)reader.back.textContent='← '+lang()[5];rebuild()})}
 const observer=new MutationObserver(queue);observer.observe(catalog,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','src']});observer.observe(root,{attributes:true,attributeFilter:['lang','dir','data-course-user']});
 const hash=()=>{clearReader(false);rebuild()};const vis=()=>schedule();
 let lastSpark=0;
 const sparkle=e=>{if(!visible()||e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches||performance.now()-lastSpark<42)return;lastSpark=performance.now();requestAnimationFrame(()=>{if(!visible()||document.querySelector('#sl-solar-gold-dust')||document.hidden)return;for(let i=0;i<2;i++){const p=$('span','sl-ec-spark');p.setAttribute('aria-hidden','true');p.style.left=(e.clientX+(Math.random()-.5)*7)+'px';p.style.top=(e.clientY+(Math.random()-.5)*7)+'px';p.style.setProperty('--dx',((Math.random()-.5)*23)+'px');p.style.setProperty('--dy',(8+Math.random()*24)+'px');document.body.append(p);setTimeout(()=>p.remove(),700)}})};
 document.addEventListener('pointermove',sparkle,{passive:true});
 window.addEventListener('hashchange',hash);document.addEventListener('visibilitychange',vis);document.addEventListener('click',focusOnClick,true);
 function hide(){allowed=false;alive=false;clearTimeout(timer);clearTimeout(introTimeout);clearTimeout(introHideTimer);introVideo?.pause();if(frame)cancelAnimationFrame(frame);observer.disconnect();sectionObserver.disconnect();if(contentFrame)cancelAnimationFrame(contentFrame);document.querySelectorAll('.sl-ec-chosen-rubric').forEach(n=>n.classList.remove('sl-ec-chosen-rubric'));clearReader(false);window.removeEventListener('hashchange',hash);document.removeEventListener('visibilitychange',vis);document.removeEventListener('click',focusOnClick,true);document.removeEventListener('pointerdown',unlockAudio,true);document.removeEventListener('keydown',unlockAudio,true);document.removeEventListener('pointermove',hoverRubric,true);document.removeEventListener('wheel',quietHover,true);document.removeEventListener('scroll',quietHover,true);document.removeEventListener('touchmove',quietHover,true);audioPendingUntil=-Infinity;document.removeEventListener('pointermove',sparkle);document.querySelectorAll('.sl-ec-spark').forEach(p=>p.remove());root.classList.remove('sl-ec-ready','sl-ec-detail');if(courseBackNav&&previousBackParent&&courseBackNav.parentElement===panel){courseBackNav.classList.remove('sl-ec-back-nav');previousBackParent.insertBefore(courseBackNav,previousBackNext?.parentElement===previousBackParent?previousBackNext:null)}document.removeEventListener('click',closeSettings);document.removeEventListener('keydown',escapeSettings);for(const [node,p] of movedSettings){if(p.parent?.isConnected&&settingsMenu.contains(node))p.parent.insertBefore(node,p.next?.parentElement===p.parent?p.next:null)}recommend.remove();chainYoutube.remove();settings.remove();stage.remove();nav.remove();style.remove();catalog.querySelectorAll('.sl-ec-cover').forEach(e=>e.remove());catalog.querySelectorAll('.sl-ec-filtered').forEach(e=>e.classList.remove('sl-ec-filtered'));try{ctx?.close()}catch{}}
 instance={hide,sync(st){if(!own()||!(st?.admin||st?.access?.includes('jewelry')))hide();else queue()}};
 show(0);rebuild();if(mobileIntro&&!introDone)playIntro();
}
window.SLJewelryEditorial={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();
