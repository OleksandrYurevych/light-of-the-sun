/* Supplemental Jewelry Science workshop. Lesson text, sources and art are fetched exclusively from course RLS. */
(()=>{'use strict';
const labels={"en":["Practical workshop","5 supplementary illustrated lessons · the existing final exam is unchanged.","Checklist","Safety and care","Sources","Loading…","Could not load. Try again.","Retry","Illustration"],"uk":["Практична майстерня","5 додаткових ілюстрованих уроків · підсумковий іспит без змін.","Контрольний список","Безпека та догляд","Джерела","Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити","Ілюстрація"],"ru":["Практическая мастерская","5 дополнительных иллюстрированных уроков · итоговый экзамен остаётся прежним.","Контрольный список","Безопасность и уход","Источники","Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить","Иллюстрация"],"pl":["Warsztat praktyczny","5 dodatkowych ilustrowanych lekcji · egzamin końcowy pozostaje bez zmian.","Lista kontrolna","Bezpieczeństwo i ostrożność","Źródła","Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie","Ilustracja"],"ar":["ورشة العمل التطبيقية","5 دروس تطبيقية مصوّرة إضافية · الامتحان النهائي الحالي دون تغيير.","قائمة التحقق","السلامة والعناية","المصادر","جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة","رسم توضيحي"],"ka":["პრაქტიკული სახელოსნო","5 დამატებითი ილუსტრირებული გაკვეთილი · დასკვნითი გამოცდა უცვლელია.","შემოწმების სია","უსაფრთხოება და მოვლა","წყაროები","იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა","ილუსტრაცია"],"hy":["Գործնական վարպետանոց","5 լրացուցիչ պատկերազարդ դաս · ավարտական քննությունն անփոփոխ է։","Ստուգաթերթ","Անվտանգություն և խնամք","Աղբյուրներ","Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել","Պատկերազարդում"],"ro":["Atelier practic","5 lecții ilustrate suplimentare · examenul final rămâne neschimbat.","Listă de verificare","Siguranță și îngrijire","Surse","Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă","Ilustrație"],"de":["Praxiswerkstatt","5 zusätzliche illustrierte Lektionen · die Abschlussprüfung bleibt unverändert.","Checkliste","Sicherheit und Pflege","Quellen","Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen","Illustration"],"fr":["Atelier pratique","5 leçons illustrées supplémentaires · l’examen final reste inchangé.","Liste de contrôle","Sécurité et entretien","Sources","Chargement…","Impossible de charger. Réessayez.","Réessayer","Illustration"],"es":["Taller práctico","5 lecciones ilustradas adicionales · el examen final no cambia.","Lista de comprobación","Seguridad y cuidado","Fuentes","Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar","Ilustración"],"it":["Laboratorio pratico","5 lezioni illustrate aggiuntive · l’esame finale resta invariato.","Lista di controllo","Sicurezza e cura","Fonti","Caricamento…","Caricamento non riuscito. Riprova.","Riprova","Illustrazione"],"pt":["Oficina prática","5 aulas ilustradas adicionais · o exame final mantém-se inalterado.","Lista de verificação","Segurança e cuidados","Fontes","A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente","Ilustração"],"nl":["Praktijkatelier","5 extra geïllustreerde lessen · het eindexamen blijft ongewijzigd.","Controlelijst","Veiligheid en onderhoud","Bronnen","Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen","Illustratie"],"tr":["Uygulama atölyesi","5 ek resimli ders · mevcut final sınavı değişmez.","Kontrol listesi","Güvenlik ve bakım","Kaynaklar","Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene","Görsel"],"el":["Πρακτικό εργαστήριο","5 πρόσθετα εικονογραφημένα μαθήματα · η τελική εξέταση παραμένει αμετάβλητη.","Λίστα ελέγχου","Ασφάλεια και φροντίδα","Πηγές","Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη","Εικονογράφηση"],"cs":["Praktická dílna","5 doplňkových ilustrovaných lekcí · závěrečná zkouška se nemění.","Kontrolní seznam","Bezpečnost a péče","Zdroje","Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu","Ilustrace"],"sk":["Praktická dielňa","5 doplnkových ilustrovaných lekcií · záverečná skúška sa nemení.","Kontrolný zoznam","Bezpečnosť a starostlivosť","Zdroje","Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova","Ilustrácia"],"hu":["Gyakorlati műhely","5 kiegészítő illusztrált lecke · a záróvizsga változatlan.","Ellenőrzőlista","Biztonság és gondozás","Források","Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás","Illusztráció"],"bg":["Практическа работилница","5 допълнителни илюстрирани урока · заключителният изпит остава непроменен.","Контролен списък","Безопасност и грижа","Източници","Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново","Илюстрация"],"sr":["Praktična radionica","5 dodatnih ilustrovanih lekcija · završni ispit ostaje nepromenjen.","Kontrolna lista","Bezbednost i nega","Izvori","Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo","Ilustracija"],"hr":["Praktična radionica","5 dodatnih ilustriranih lekcija · završni ispit ostaje nepromijenjen.","Kontrolni popis","Sigurnost i njega","Izvori","Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno","Ilustracija"],"sv":["Praktisk verkstad","5 extra illustrerade lektioner · slutprovet är oförändrat.","Checklista","Säkerhet och skötsel","Källor","Laddar…","Laddningen misslyckades. Försök igen.","Försök igen","Illustration"],"no":["Praktisk verksted","5 ekstra illustrerte leksjoner · avsluttende eksamen er uendret.","Sjekkliste","Sikkerhet og stell","Kilder","Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen","Illustrasjon"],"da":["Praktisk værksted","5 ekstra illustrerede lektioner · den afsluttende prøve er uændret.","Tjekliste","Sikkerhed og pleje","Kilder","Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen","Illustration"],"fi":["Käytännön työpaja","5 täydentävää kuvitettua oppituntia · loppukoe säilyy ennallaan.","Tarkistuslista","Turvallisuus ja huolto","Lähteet","Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen","Kuva"],"lt":["Praktinės dirbtuvės","5 papildomos iliustruotos pamokos · baigiamasis egzaminas nesikeičia.","Kontrolinis sąrašas","Sauga ir priežiūra","Šaltiniai","Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą","Iliustracija"],"lv":["Praktiskā darbnīca","5 papildu ilustrētas nodarbības · noslēguma eksāmens paliek nemainīgs.","Pārbaudes saraksts","Drošība un kopšana","Avoti","Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz","Ilustrācija"],"et":["Praktiline töökoda","5 täiendavat illustreeritud õppetundi · lõpueksam jääb muutumatuks.","Kontrollnimekiri","Ohutus ja hooldus","Allikad","Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti","Illustratsioon"],"zh":["实践工坊","5 节补充图解课程 · 原有期末考试保持不变。","检查清单","安全与养护","资料来源","加载中…","加载失败，请重试。","重试","插图"],"ja":["実践ワークショップ","イラスト付き補足レッスン5回・既存の最終試験は変更なし。","チェックリスト","安全とお手入れ","出典","読み込み中…","読み込めませんでした。再試行してください。","再試行","イラスト"],"ko":["실습 작업실","추가 그림 학습 5과 · 기존 최종 시험은 그대로 유지됩니다.","점검 목록","안전 및 관리","출처","불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도","그림"],"hi":["व्यावहारिक कार्यशाला","5 अतिरिक्त सचित्र पाठ · मौजूदा अंतिम परीक्षा में बदलाव नहीं है।","जाँच सूची","सुरक्षा और देखभाल","स्रोत","लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास","चित्रण"],"sl":["Praktična delavnica","5 dodatnih ilustriranih lekcij · zaključni izpit ostaja nespremenjen.","Kontrolni seznam","Varnost in nega","Viri","Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova","Ilustracija"],"az":["Praktiki emalatxana","5 əlavə illüstrasiyalı dərs · yekun imtahan dəyişməz qalır.","Yoxlama siyahısı","Təhlükəsizlik və qulluq","Mənbələr","Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et","İllüstrasiya"],"id":["Bengkel praktik","5 pelajaran bergambar tambahan · ujian akhir tetap sama.","Daftar periksa","Keselamatan dan perawatan","Sumber","Memuat…","Gagal memuat. Coba lagi.","Coba lagi","Ilustrasi"],"vi":["Xưởng thực hành","5 bài học minh họa bổ sung · bài thi cuối khóa không thay đổi.","Danh sách kiểm tra","An toàn và bảo dưỡng","Nguồn","Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại","Hình minh họa"],"th":["เวิร์กช็อปฝึกปฏิบัติ","5 บทเรียนเสริมพร้อมภาพประกอบ · การสอบปลายหลักสูตรเดิมไม่เปลี่ยนแปลง","รายการตรวจสอบ","ความปลอดภัยและการดูแล","แหล่งข้อมูล","กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง","ภาพประกอบ"],"kk":["Практикалық шеберхана","5 қосымша суретті сабақ · қорытынды емтихан өзгеріссіз қалады.","Тексеру тізімі","Қауіпсіздік және күтім","Дереккөздер","Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру","Иллюстрация"],"ms":["Bengkel amali","5 pelajaran bergambar tambahan · peperiksaan akhir kekal sama.","Senarai semak","Keselamatan dan penjagaan","Sumber","Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi","Ilustrasi"]};
const ids=['ring','repair','costing','hallmarks','rhino'],icons=['💍','🛠','⚖️','🔎','📐'];
const styles=`
#sl-jewelry-workshop{box-sizing:border-box;margin:15px 0 20px;padding:16px;border:1px solid #c7a26899;border-radius:16px;color:#eee2c7;background:linear-gradient(140deg,#28212be6,#14121ce8);box-shadow:0 8px 24px #0004;text-align:start;overflow-wrap:anywhere}
#sl-jewelry-workshop[hidden],#sl-jewelry-workshop [hidden]{display:none!important}
#sl-jewelry-workshop .sl-jw-heading{font:750 clamp(18px,4.8vw,23px)/1.3 system-ui,sans-serif;color:#f3d08d;margin:0 0 5px}
#sl-jewelry-workshop .sl-jw-subheading{font:500 13px/1.5 system-ui,sans-serif;color:#d6c3a2;margin:0 0 12px}
#sl-jewelry-workshop .sl-jw-list{display:grid;gap:10px}
#sl-jewelry-workshop details{box-sizing:border-box;padding:0;margin:0;border:1px solid #c7a26899;border-radius:13px;background:#211a28c9;overflow:hidden}
#sl-jewelry-workshop summary{box-sizing:border-box;display:flex;align-items:center;gap:10px;cursor:pointer;color:#f3d28e;padding:12px 14px;min-height:48px;font:700 15px/1.4 system-ui,sans-serif;list-style:none}
#sl-jewelry-workshop summary::-webkit-details-marker{display:none}
#sl-jewelry-workshop summary::after{content:'+';display:grid;place-items:center;flex:0 0 26px;width:26px;height:26px;margin-inline-start:auto;border:1px solid #c7a268;border-radius:50%;color:#f5d391;font-size:19px;line-height:1}
#sl-jewelry-workshop details[open] summary::after{content:'−'}
#sl-jewelry-workshop summary .sl-jw-icon{display:grid;place-items:center;width:34px;height:34px;flex:0 0 34px;border-radius:9px;background:#3a3029;font-size:19px}
#sl-jewelry-workshop .sl-jw-body{padding:0 15px 15px;border-top:1px solid #c7a26844}
#sl-jewelry-workshop p,#sl-jewelry-workshop li{margin:10px 0;color:#eee2c7;font:450 15px/1.65 system-ui,sans-serif;white-space:pre-line}
#sl-jewelry-workshop .sl-jw-intro{font-weight:600;color:#f4e0b7}
#sl-jewelry-workshop h3{margin:14px 0 5px;color:#f3d28e;font:700 16px/1.4 system-ui,sans-serif}
#sl-jewelry-workshop .sl-jw-step{border-top:1px solid #c7a26833;padding:4px 0 8px}
#sl-jewelry-workshop .sl-jw-checklist{border:1px solid #a5bf7e77;border-radius:11px;background:#213023bb;padding:11px 14px;margin:12px 0}
#sl-jewelry-workshop .sl-jw-checklist h3{color:#d2eaba;margin:0}
#sl-jewelry-workshop ul{padding-inline-start:23px;margin:5px 0}
#sl-jewelry-workshop .sl-jw-warning{padding:10px 13px;border-radius:10px;border:1px solid #d8a65b;color:#ffe1b0;background:#4a301ea0}
#sl-jewelry-workshop .sl-jw-warning h3{margin:0}
#sl-jewelry-workshop .sl-jw-warning p{margin:5px 0 0;color:#ffe3bf}
#sl-jewelry-workshop figure{display:block;box-sizing:border-box;margin:14px 0;border:1px solid #bd9c6688;border-radius:12px;overflow:hidden;background:#19141b}
#sl-jewelry-workshop figure img{display:block;width:100%;height:auto;max-height:560px;object-fit:contain}
#sl-jewelry-workshop .sl-jw-art-action{padding:10px 12px;color:#d9c6a6;font-size:13px;min-height:1.4em}
#sl-jewelry-workshop figcaption{padding:7px 11px;color:#d6c3a2;font:500 12px/1.4 system-ui,sans-serif}
#sl-jewelry-workshop button{border:1px solid #bd9c66;border-radius:8px;background:#372a2b;color:#f9dda3;font:650 13px/1.4 system-ui,sans-serif;min-height:40px;padding:7px 12px;margin:5px 0;cursor:pointer}
#sl-jewelry-workshop :is(summary,button,a):focus-visible{outline:2px solid #ffe2a1;outline-offset:2px}
#sl-jewelry-workshop a{color:#f1d69d;text-decoration:underline;overflow-wrap:anywhere}
#sl-jewelry-workshop .sl-jw-status{color:#e1ca9f;font:500 13px/1.5 system-ui,sans-serif}
@media(max-width:480px){#sl-jewelry-workshop{padding:11px}#sl-jewelry-workshop .sl-jw-body{padding-inline:11px}#sl-jewelry-workshop summary{padding:11px 10px}}
`;
function element(tag,cls='',value){const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e}
const str=x=>typeof x==='string'&&x.trim().length>0;
function validLesson(x){return x&&str(x.title)&&str(x.intro)&&str(x.warning)&&str(x.alt)&&Array.isArray(x.sections)&&x.sections.length===3&&x.sections.every(s=>s&&str(s.heading)&&str(s.text))&&Array.isArray(x.checklist)&&x.checklist.length===3&&x.checklist.every(str)}
function sourceURL(value){
  if(!str(value)||!value.startsWith('https://')||/[\x00-\x1f\x7f\s\\]/u.test(value))return null;
  try{const u=new URL(value);return u.protocol==='https:'&&u.hostname&&!u.username&&!u.password?u.href:null}catch{return null}
}
function validArt(s){return typeof s==='string'&&s.length>=24&&s.length<=800000&&s.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(s)}

const categories=new Set(['chains','rings','earrings','bracelets','necklaces','other']);
function mountProducts(client,uid,lang){
 const categoryView=document.querySelector('#category-view'),content=document.querySelector('#jewelry-content');
 if(!categoryView||!content||content.parentElement!==categoryView)return {sync(){},hide(){},destroy(){}};
 const root=element('section');root.id='sl-jewelry-product-reading';root.hidden=true;root.setAttribute('aria-labelledby','sl-jp-title');
 const heading=element('h2','sl-jw-heading');heading.id='sl-jp-title';const status=element('p','sl-jw-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const retry=element('button');retry.type='button';retry.hidden=true;const article=element('div');
 root.append(heading,status,retry,article);content.after(root);
 const sheet=element('style');sheet.textContent=styles.replaceAll('#sl-jewelry-workshop','#sl-jewelry-product-reading');document.head.append(sheet);
 let dead=false,allowed=false,lastState=null,seq=0,key='',loaded=false,busy=false;
 const category=()=>location.hash.slice(1).toLowerCase();
 function clear(){seq++;loaded=busy=false;key='';root.hidden=true;heading.textContent='';status.textContent='';retry.hidden=true;article.replaceChildren()}
 function hide(){allowed=false;lastState=null;clear()}
 function valid(x){return x&&str(x.title)&&str(x.intro)&&str(x.warning)&&Array.isArray(x.sections)&&x.sections.length===4&&x.sections.every(s=>s&&str(s.heading)&&str(s.text))&&Array.isArray(x.checklist)&&x.checklist.length===3&&x.checklist.every(str)}
 function render(row,k){
  const data=row.article,t=labels[k];heading.textContent='📖 '+data.title;article.replaceChildren();status.textContent='';retry.hidden=true;
  article.append(element('p','sl-jw-intro',data.intro));
  for(const s of data.sections){const step=element('div','sl-jw-step');step.append(element('h3','',s.heading),element('p','',s.text));article.append(step)}
  const checklist=element('div','sl-jw-checklist');checklist.append(element('h3','',t[2]));const ul=element('ul');for(const item of data.checklist)ul.append(element('li','',item));checklist.append(ul);article.append(checklist);
  const warning=element('div','sl-jw-warning');warning.append(element('h3','','⚠ '+t[3]),element('p','',data.warning));article.append(warning);
  const refs=Array.isArray(row.sources)?row.sources.filter(s=>s&&str(s.label)&&sourceURL(s.url)):[];
  if(refs.length){const group=element('div'),ul=element('ul');group.append(element('h3','',t[4]));for(const source of refs){const li=element('li'),a=element('a','',source.label);a.href=sourceURL(source.url);a.rel='noopener noreferrer';a.target='_blank';li.append(a);ul.append(li)}group.append(ul);/* Reference metadata retained, not repeated in lesson view. */}
 }
 async function sync(st,force=false){
  if(dead)return;
  if(!(st?.admin||st?.access?.includes('jewelry'))){hide();return}
  lastState=st;allowed=true;
  const c=category(),k=lang(),t=labels[k];if(!categories.has(c)){clear();return}
  const next=c+':'+k;if(!force&&key===next&&(loaded||busy))return;
  clear();key=next;busy=true;const token=++seq;root.hidden=false;status.textContent=t[5];retry.textContent=t[7];
  try{
   const {data:s,error:se}=await client.auth.getSession();if(se||s.session?.user?.id!==uid||s.session.user.is_anonymous)throw se||new Error('Access unavailable');
   if(dead||token!==seq||!allowed)return;
   const {data,error}=await client.from('sl_jewelry_product_articles').select('category,article:locales->'+k+',sources').eq('category',c).maybeSingle();
   if(dead||token!==seq||!allowed||category()!==c||lang()!==k)return;
   if(error)throw error;if(!data){root.hidden=true;status.textContent='';loaded=true;return}
   if(data.category!==c||!valid(data.article))throw new Error('Product article unavailable');
   render(data,k);loaded=true;
  }catch{if(!dead&&token===seq&&allowed){status.textContent=t[6];retry.hidden=false}}
  finally{if(token===seq)busy=false}
 }
 retry.onclick=()=>sync(lastState,true);
 const navigate=()=>{if(lastState&&allowed)sync(lastState)};
 window.addEventListener('hashchange',navigate);const observer=new MutationObserver(navigate);observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 return {sync,hide,destroy(){dead=true;hide();window.removeEventListener('hashchange',navigate);observer.disconnect();root.remove();sheet.remove()}};
}

let instance=null;
function mount({client,state,uid,language='en'}){
  if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
  if(instance)instance.destroy();
  const root=element('section');root.id='sl-jewelry-workshop';root.hidden=true;root.setAttribute('aria-labelledby','sl-jw-title');
  const title=element('h2','sl-jw-heading');title.id='sl-jw-title';const subtitle=element('p','sl-jw-subheading');const status=element('p','sl-jw-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');const retry=element('button','','');retry.type='button';retry.hidden=true;
  const list=element('div','sl-jw-list'),back=element('a','jewelry-back');back.href='#catalog';root.append(back,title,subtitle,status,retry,list);
  const target=document.querySelector('#jewelry-catalog');
  const tile=element('a','jewelry-card sl-jw-practice-tile'),icon=element('span','symbol','⚒️'),tileLabel=element('strong');tile.href='#jewelry-practice';tile.hidden=true;icon.setAttribute('aria-hidden','true');tile.append(icon,tileLabel);if(target?.parentElement){target.append(tile);target.after(root)}else (document.querySelector('main')||document.body).prepend(root);
  const sheet=element('style');sheet.textContent=styles;document.head.append(sheet);
  let allowed=false,dead=false,seq=0,languageNow=null,loaded=false,busy=false,lastState=null;
  const open=new Set(),artCache=new Map(),artPending=new Map();
  const lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(labels,k)?k:'en'};
  const products=mountProducts(client,uid,lang);
  function localize(){const t=labels[lang()];title.textContent='⚒ '+t[0];tileLabel.textContent=t[0];back.textContent=document.querySelector('#jewelry-back')?.textContent||'←';subtitle.textContent=t[1];retry.textContent=t[7]}
  function place(){if(dead||!allowed)return;const active=location.hash==='#jewelry-practice';root.hidden=!active;tile.hidden=false;if(active){const cat=document.querySelector('#jewelry-catalog');if(cat)cat.hidden=true;const view=document.querySelector('#category-view');if(view)view.hidden=true;}}
  const route=()=>{place();if(allowed&&location.hash==='#jewelry-practice')root.scrollIntoView({block:'start',behavior:'smooth'})};window.addEventListener('hashchange',route);tile.addEventListener('click',ev=>{if(!allowed){ev.preventDefault();return}if(location.hash==='#jewelry-practice'){ev.preventDefault();route()}});
  function hide(){products.hide();seq++;allowed=false;loaded=busy=false;languageNow=null;lastState=null;root.hidden=true;tile.hidden=true;list.replaceChildren();status.textContent='';retry.hidden=true;open.clear();artCache.clear();artPending.clear()}
  async function ownSession(){
    const {data,error}=await client.auth.getSession();
    if(error||!data.session?.user||data.session.user.id!==uid||data.session.user.is_anonymous)throw error||new Error('Access unavailable')
  }
  async function fetchArt(id){
    if(!allowed||dead)throw new Error('Access unavailable');
    if(artCache.has(id))return artCache.get(id);
    if(artPending.has(id))return artPending.get(id);
    const p=(async()=>{await ownSession();if(!allowed||dead)throw new Error('Access unavailable');const {data,error}=await client.from('sl_jewelry_practice_lessons').select('art_webp_base64').eq('id',id).single();if(error||!validArt(data?.art_webp_base64)||!allowed||dead)throw error||new Error('Image unavailable');const uri='data:image/webp;base64,'+data.art_webp_base64;artCache.set(id,uri);return uri})().finally(()=>{if(artPending.get(id)===p)artPending.delete(id)});
    artPending.set(id,p);return p;
  }
  async function showArt(id,figure,alt,tryButton){
    if(!allowed||dead||!figure.isConnected)return;
    if(figure.dataset.ready==='true')return;
    if(figure.dataset.loading==='true')return;
    figure.dataset.loading='true';const t=labels[lang()];const area=figure.querySelector('.sl-jw-art-action');area.textContent=t[5];tryButton.hidden=true;
    try{
      const src=await fetchArt(id);if(!allowed||dead||!figure.isConnected)return;
      const img=element('img');img.alt=alt;img.loading='lazy';img.decoding='async';
      img.addEventListener('error',()=>{if(!figure.isConnected)return;img.remove();figure.dataset.ready='false';area.hidden=false;area.textContent=labels[lang()][6];tryButton.hidden=false;artCache.delete(id)},{once:true});
      figure.insertBefore(img,area);img.src=src;area.hidden=true;figure.dataset.ready='true';
    }catch{
      if(allowed&&!dead&&figure.isConnected){area.textContent=labels[lang()][6];tryButton.hidden=false}
    }finally{figure.dataset.loading='false'}
  }
  function render(rows,k){
    const t=labels[k];list.replaceChildren();status.textContent='';retry.hidden=true;
    for(const row of rows){
      const content=row.lesson,id=row.id,index=ids.indexOf(id);
      const details=element('details');details.dataset.lesson=id;
      const summary=element('summary');const icon=element('span','sl-jw-icon',icons[index]);icon.setAttribute('aria-hidden','true');summary.append(icon,element('span','',content.title));details.append(summary);
      const inner=element('div','sl-jw-body');inner.append(element('p','sl-jw-intro',content.intro));
      const figure=element('figure');const imageStatus=element('div','sl-jw-art-action',t[5]);const artRetry=element('button','',t[7]);artRetry.type='button';artRetry.hidden=true;const caption=element('figcaption','',t[8]+' · '+content.alt);figure.append(imageStatus,artRetry,caption);inner.append(figure);
      for(const s of content.sections){const step=element('div','sl-jw-step');step.append(element('h3','',s.heading),element('p','',s.text));inner.append(step)}
      const checklist=element('div','sl-jw-checklist');checklist.append(element('h3','',t[2]));const ul=element('ul');for(const item of content.checklist)ul.append(element('li','',item));checklist.append(ul);inner.append(checklist);
      const warning=element('div','sl-jw-warning');warning.append(element('h3','','⚠ '+t[3]),element('p','',content.warning));inner.append(warning);
      const sources=Array.isArray(row.sources)?row.sources.filter(s=>s&&str(s.label)&&sourceURL(s.url)):[];
      if(sources.length){const refs=element('div');refs.append(element('h3','',t[4]));const ul=element('ul');for(const source of sources){const li=element('li');const a=element('a','',source.label);a.href=sourceURL(source.url);a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li)}refs.append(ul);/* Reference metadata retained, not repeated in lesson view. */}
      details.append(inner);list.append(details);
      const load=()=>showArt(id,figure,content.alt,artRetry);
      details.addEventListener('toggle',()=>{if(!details.isConnected)return;if(details.open){open.add(id);load()}else open.delete(id)});
      artRetry.onclick=load;
      if(open.has(id)){details.open=true;load()}
    }
  }
  async function sync(next,force=false){
    if(dead)return;
    products.sync(next,force);
    if(!(next?.admin||next?.access?.includes('jewelry'))){hide();return}
    lastState=next;allowed=true;const k=lang();localize();place();
    if(!force&&languageNow===k&&(loaded||busy))return;
    languageNow=k;loaded=false;busy=true;const token=++seq;
    place();list.replaceChildren();status.textContent=labels[k][5];retry.hidden=true;
    try{
      await ownSession();if(dead||token!==seq||!allowed)return;
      const {data,error}=await client.from('sl_jewelry_practice_lessons').select('id,position,lesson:locales->'+k+',sources').order('position',{ascending:true});
      if(dead||token!==seq||!allowed)return;
      if(error)throw error;
      if(!Array.isArray(data)||data.length===0){root.hidden=true;status.textContent='';return}
      if(data.length!==5||data.some((r,i)=>r.id!==ids[i]||Number(r.position)!==i+1||!validLesson(r.lesson)))throw new Error('Practice set incomplete');
      // Only complete sets are rendered, and data stay in current memory.
      render(data,k);loaded=true;
    }catch{
      if(!dead&&token===seq&&allowed){status.textContent=labels[k][6];retry.hidden=false}
    }finally{if(token===seq)busy=false}
  }
  retry.onclick=()=>sync(lastState,true);
  const observer=new MutationObserver(()=>{if(lastState&&allowed)sync(lastState)});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  instance={sync,hide,destroy(){dead=true;hide();products.destroy();observer.disconnect();window.removeEventListener('hashchange',route);tile.remove();root.remove();sheet.remove()}};
  sync(state);
}
window.SLJewelryWorkshop={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();
