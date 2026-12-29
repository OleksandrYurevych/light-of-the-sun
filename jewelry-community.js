/* Jewelry Science – private, admin-managed community card. The database enforces access. */
(()=>{'use strict';
const packs={"en":["Jeweler community","Open community","Community settings","Name (optional)","HTTPS group link","Show to learners","Save","Saved","Enter a valid HTTPS link.","Could not load or save.","Hidden from learners"],"uk":["Спільнота ювелірів","Відкрити спільноту","Налаштування спільноти","Назва (необов’язково)","HTTPS-посилання на групу","Показати учням","Зберегти","Збережено","Введіть дійсне HTTPS-посилання.","Не вдалося завантажити або зберегти.","Приховано від учнів"],"ru":["Сообщество ювелиров","Открыть сообщество","Настройки сообщества","Название (необязательно)","HTTPS-ссылка на группу","Показать ученикам","Сохранить","Сохранено","Введите корректную HTTPS-ссылку.","Не удалось загрузить или сохранить.","Скрыто от учеников"],"pl":["Społeczność jubilerów","Otwórz społeczność","Ustawienia społeczności","Nazwa (opcjonalnie)","Link HTTPS do grupy","Pokaż uczniom","Zapisz","Zapisano","Wpisz prawidłowy link HTTPS.","Nie udało się wczytać lub zapisać.","Ukryte przed uczniami"],"ar":["مجتمع صائغي المجوهرات","فتح المجتمع","إعدادات المجتمع","الاسم (اختياري)","رابط المجموعة HTTPS","إظهار للطلاب","حفظ","تم الحفظ","أدخل رابط HTTPS صالحًا.","تعذّر التحميل أو الحفظ.","مخفي عن الطلاب"],"ka":["იუველირების საზოგადოება","საზოგადოების გახსნა","საზოგადოების პარამეტრები","სახელი (არასავალდებულო)","ჯგუფის HTTPS ბმული","მოსწავლეებისთვის ჩვენება","შენახვა","შენახულია","შეიყვანეთ სწორი HTTPS ბმული.","ჩატვირთვა ან შენახვა ვერ მოხერხდა.","მოსწავლეებისთვის დამალულია"],"hy":["Ոսկերիչների համայնք","Բացել համայնքը","Համայնքի կարգավորումներ","Անուն (ըստ ցանկության)","Խմբի HTTPS հղում","Ցույց տալ ուսանողներին","Պահպանել","Պահպանված է","Մուտքագրեք վավեր HTTPS հղում։","Չհաջողվեց բեռնել կամ պահպանել։","Թաքցված է ուսանողներից"],"ro":["Comunitatea bijutierilor","Deschide comunitatea","Setările comunității","Nume (opțional)","Link HTTPS către grup","Arată cursanților","Salvează","Salvat","Introdu un link HTTPS valid.","Încărcarea sau salvarea a eșuat.","Ascuns cursanților"],"de":["Goldschmiede-Community","Community öffnen","Community-Einstellungen","Name (optional)","HTTPS-Gruppenlink","Lernenden anzeigen","Speichern","Gespeichert","Gültigen HTTPS-Link eingeben.","Laden oder Speichern fehlgeschlagen.","Für Lernende verborgen"],"fr":["Communauté des bijoutiers","Ouvrir la communauté","Paramètres de la communauté","Nom (facultatif)","Lien HTTPS du groupe","Afficher aux élèves","Enregistrer","Enregistré","Saisissez un lien HTTPS valide.","Impossible de charger ou d’enregistrer.","Masqué aux élèves"],"es":["Comunidad de joyeros","Abrir comunidad","Configuración de la comunidad","Nombre (opcional)","Enlace HTTPS del grupo","Mostrar a estudiantes","Guardar","Guardado","Introduce un enlace HTTPS válido.","No se pudo cargar o guardar.","Oculto para estudiantes"],"it":["Comunità dei gioiellieri","Apri comunità","Impostazioni comunità","Nome (facoltativo)","Link HTTPS del gruppo","Mostra agli studenti","Salva","Salvato","Inserisci un link HTTPS valido.","Caricamento o salvataggio non riuscito.","Nascosto agli studenti"],"pt":["Comunidade de joalheiros","Abrir comunidade","Definições da comunidade","Nome (opcional)","Link HTTPS do grupo","Mostrar aos alunos","Guardar","Guardado","Introduza um link HTTPS válido.","Não foi possível carregar ou guardar.","Oculto aos alunos"],"nl":["Juweliersgemeenschap","Open gemeenschap","Gemeenschapsinstellingen","Naam (optioneel)","HTTPS-groepslink","Tonen aan cursisten","Opslaan","Opgeslagen","Voer een geldige HTTPS-link in.","Laden of opslaan mislukt.","Verborgen voor cursisten"],"tr":["Kuyumcular topluluğu","Topluluğu aç","Topluluk ayarları","Ad (isteğe bağlı)","HTTPS grup bağlantısı","Öğrencilere göster","Kaydet","Kaydedildi","Geçerli bir HTTPS bağlantısı girin.","Yükleme veya kaydetme başarısız.","Öğrencilerden gizli"],"el":["Κοινότητα κοσμηματοποιών","Άνοιγμα κοινότητας","Ρυθμίσεις κοινότητας","Όνομα (προαιρετικό)","Σύνδεσμος HTTPS της ομάδας","Εμφάνιση στους μαθητές","Αποθήκευση","Αποθηκεύτηκε","Εισαγάγετε έγκυρο σύνδεσμο HTTPS.","Αποτυχία φόρτωσης ή αποθήκευσης.","Κρυφό από τους μαθητές"],"cs":["Komunita šperkařů","Otevřít komunitu","Nastavení komunity","Název (volitelný)","HTTPS odkaz na skupinu","Zobrazit studentům","Uložit","Uloženo","Zadejte platný HTTPS odkaz.","Načtení nebo uložení se nezdařilo.","Skryto před studenty"],"sk":["Komunita šperkárov","Otvoriť komunitu","Nastavenia komunity","Názov (voliteľný)","HTTPS odkaz na skupinu","Zobraziť študentom","Uložiť","Uložené","Zadajte platný HTTPS odkaz.","Načítanie alebo uloženie zlyhalo.","Skryté pre študentov"],"hu":["Ékszerészek közössége","Közösség megnyitása","Közösségi beállítások","Név (opcionális)","HTTPS-csoportlink","Megjelenítés a tanulóknak","Mentés","Mentve","Adjon meg érvényes HTTPS-linket.","Betöltési vagy mentési hiba.","Rejtve a tanulók elől"],"bg":["Общност на бижутерите","Отвори общността","Настройки на общността","Име (по избор)","HTTPS връзка към групата","Покажи на учениците","Запази","Запазено","Въведете валидна HTTPS връзка.","Неуспешно зареждане или запазване.","Скрито от учениците"],"sr":["Zajednica juvelira","Otvori zajednicu","Podešavanja zajednice","Naziv (opciono)","HTTPS veza ka grupi","Prikaži učenicima","Sačuvaj","Sačuvano","Unesite važeću HTTPS vezu.","Učitavanje ili čuvanje nije uspelo.","Skriveno od učenika"],"hr":["Zajednica zlatara","Otvori zajednicu","Postavke zajednice","Naziv (neobavezno)","HTTPS poveznica na grupu","Prikaži polaznicima","Spremi","Spremljeno","Unesite valjanu HTTPS poveznicu.","Učitavanje ili spremanje nije uspjelo.","Skriveno polaznicima"],"sv":["Juvelerargemenskap","Öppna gemenskapen","Gemenskapsinställningar","Namn (valfritt)","HTTPS-grupplänk","Visa för elever","Spara","Sparat","Ange en giltig HTTPS-länk.","Det gick inte att ladda eller spara.","Dolt för elever"],"no":["Gullsmedfellesskap","Åpne fellesskapet","Innstillinger for fellesskapet","Navn (valgfritt)","HTTPS-gruppelenke","Vis til elever","Lagre","Lagret","Angi en gyldig HTTPS-lenke.","Kunne ikke laste eller lagre.","Skjult for elever"],"da":["Guldsmedefællesskab","Åbn fællesskabet","Fællesskabsindstillinger","Navn (valgfrit)","HTTPS-gruppelink","Vis for elever","Gem","Gemt","Indtast et gyldigt HTTPS-link.","Kunne ikke indlæse eller gemme.","Skjult for elever"],"fi":["Koruseppien yhteisö","Avaa yhteisö","Yhteisön asetukset","Nimi (valinnainen)","Ryhmän HTTPS-linkki","Näytä opiskelijoille","Tallenna","Tallennettu","Anna kelvollinen HTTPS-linkki.","Lataus tai tallennus epäonnistui.","Piilotettu opiskelijoilta"],"lt":["Juvelyrų bendruomenė","Atverti bendruomenę","Bendruomenės nustatymai","Pavadinimas (nebūtina)","HTTPS grupės nuoroda","Rodyti mokiniams","Išsaugoti","Išsaugota","Įveskite galiojančią HTTPS nuorodą.","Nepavyko įkelti arba išsaugoti.","Paslėpta nuo mokinių"],"lv":["Juvelieru kopiena","Atvērt kopienu","Kopienas iestatījumi","Nosaukums (nav obligāts)","Grupas HTTPS saite","Rādīt audzēkņiem","Saglabāt","Saglabāts","Ievadiet derīgu HTTPS saiti.","Neizdevās ielādēt vai saglabāt.","Paslēpts no audzēkņiem"],"et":["Juveliiride kogukond","Ava kogukond","Kogukonna seaded","Nimi (valikuline)","Grupi HTTPS-link","Näita õppijatele","Salvesta","Salvestatud","Sisesta kehtiv HTTPS-link.","Laadimine või salvestamine ebaõnnestus.","Õppijate eest peidetud"],"zh":["珠宝工匠社区","打开社区","社区设置","名称（选填）","群组 HTTPS 链接","向学员显示","保存","已保存","请输入有效的 HTTPS 链接。","无法加载或保存。","学员不可见"],"ja":["宝飾職人コミュニティ","コミュニティを開く","コミュニティ設定","名前（任意）","グループの HTTPS リンク","受講者に表示","保存","保存しました","有効な HTTPS リンクを入力してください。","読み込みまたは保存に失敗しました。","受講者には非表示"],"ko":["주얼리 장인 커뮤니티","커뮤니티 열기","커뮤니티 설정","이름(선택 사항)","그룹 HTTPS 링크","수강생에게 표시","저장","저장됨","유효한 HTTPS 링크를 입력하세요.","불러오기 또는 저장 실패.","수강생에게 숨김"],"hi":["आभूषण कारीगर समुदाय","समुदाय खोलें","समुदाय सेटिंग्स","नाम (वैकल्पिक)","समूह का HTTPS लिंक","विद्यार्थियों को दिखाएँ","सहेजें","सहेजा गया","मान्य HTTPS लिंक दर्ज करें।","लोड या सहेजना विफल रहा।","विद्यार्थियों से छिपा है"],"sl":["Skupnost draguljarjev","Odpri skupnost","Nastavitve skupnosti","Ime (neobvezno)","HTTPS-povezava do skupine","Prikaži učencem","Shrani","Shranjeno","Vnesite veljavno povezavo HTTPS.","Nalaganje ali shranjevanje ni uspelo.","Skrito pred učenci"],"az":["Zərgərlər icması","İcmanı aç","İcma parametrləri","Ad (istəyə bağlı)","HTTPS qrup keçidi","Tələbələrə göstər","Yadda saxla","Yadda saxlanıldı","Etibarlı HTTPS keçidi daxil edin.","Yükləmək və ya saxlamaq mümkün olmadı.","Tələbələrdən gizlidir"],"id":["Komunitas perajin perhiasan","Buka komunitas","Pengaturan komunitas","Nama (opsional)","Tautan HTTPS grup","Tampilkan kepada peserta","Simpan","Tersimpan","Masukkan tautan HTTPS yang valid.","Gagal memuat atau menyimpan.","Disembunyikan dari peserta"],"vi":["Cộng đồng thợ kim hoàn","Mở cộng đồng","Cài đặt cộng đồng","Tên (không bắt buộc)","Liên kết HTTPS của nhóm","Hiển thị cho học viên","Lưu","Đã lưu","Nhập liên kết HTTPS hợp lệ.","Không thể tải hoặc lưu.","Đã ẩn với học viên"],"th":["ชุมชนช่างอัญมณี","เปิดชุมชน","การตั้งค่าชุมชน","ชื่อ (ไม่บังคับ)","ลิงก์ HTTPS ของกลุ่ม","แสดงให้ผู้เรียน","บันทึก","บันทึกแล้ว","ป้อนลิงก์ HTTPS ที่ถูกต้อง","โหลดหรือบันทึกไม่สำเร็จ","ซ่อนไม่ให้ผู้เรียนเห็น"],"kk":["Зергерлер қауымдастығы","Қауымдастықты ашу","Қауымдастық баптаулары","Атауы (міндетті емес)","Топтың HTTPS сілтемесі","Оқушыларға көрсету","Сақтау","Сақталды","Жарамды HTTPS сілтемесін енгізіңіз.","Жүктеу немесе сақтау сәтсіз аяқталды.","Оқушылардан жасырылған"],"ms":["Komuniti tukang barang kemas","Buka komuniti","Tetapan komuniti","Nama (pilihan)","Pautan HTTPS kumpulan","Papar kepada pelajar","Simpan","Disimpan","Masukkan pautan HTTPS yang sah.","Gagal memuatkan atau menyimpan.","Disembunyikan daripada pelajar"]};
const sheet = `
#sl-jewelry-community{box-sizing:border-box;display:grid;gap:12px;text-align:start;margin:16px 0;padding:16px;border:1px solid #c6a363aa;border-radius:16px;background:linear-gradient(145deg,#29202bdc,#18141eea);color:#f2e4c7;box-shadow:0 8px 22px #0004;overflow-wrap:anywhere}
#sl-jewelry-community [hidden],#sl-jewelry-community[hidden]{display:none!important}
#sl-jewelry-community .sl-jc-heading{display:flex;align-items:center;gap:10px;margin:0;color:#f5d38e;font-size:1.14rem;line-height:1.35}
#sl-jewelry-community .sl-jc-icon{display:grid;place-items:center;width:36px;height:36px;flex:0 0 36px;border:1px solid #c6a363;border-radius:12px;background:#332a28;font-size:20px}
#sl-jewelry-community .sl-jc-link{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:100%;min-height:44px;border:1px solid #e8c577;border-radius:10px;padding:9px 12px;background:linear-gradient(130deg,#ffe1a1,#bd8937);color:#20170d!important;font:700 15px/1.4 system-ui,sans-serif;text-decoration:none;text-align:center}
#sl-jewelry-community .sl-jc-domain{display:block;color:#d8c7a9;text-align:center;font-size:12px;margin:5px 0}
#sl-jewelry-community details{margin:0;padding:12px;border:1px solid #c6a36366;border-radius:12px;background:#15131dbb}
#sl-jewelry-community summary{color:#f5d38e;cursor:pointer;font-weight:700;line-height:1.4}
#sl-jewelry-community form{display:grid;gap:10px;margin:10px 0 0}
#sl-jewelry-community label{display:grid;gap:5px;color:#f2e4c7;font-size:13px}
#sl-jewelry-community input:not([type=checkbox]){box-sizing:border-box;min-width:0;width:100%;padding:10px;border:1px solid #c6a36388;border-radius:8px;background:#211b28;color:#f4e7cb;font:inherit;font-size:16px}
#sl-jewelry-community input[type=url]{direction:ltr;text-align:left}
#sl-jewelry-community .sl-jc-check{display:flex;align-items:center;gap:9px}
#sl-jewelry-community input[type=checkbox]{width:20px;height:20px;accent-color:#d5b16a}
#sl-jewelry-community button{min-height:44px;padding:9px 14px;border:1px solid #c6a363;border-radius:10px;color:#f8d899;background:#302538;font:700 14px/1.4 system-ui,sans-serif;cursor:pointer}
#sl-jewelry-community button:disabled{opacity:.55;cursor:default}
#sl-jewelry-community :is(a,button,input,summary):focus-visible{outline:2px solid #fce09d;outline-offset:3px}
#sl-jewelry-community .sl-jc-status{display:block;min-height:1.2em;font-size:13px;color:#eddbb6}
@media(max-width:480px){#sl-jewelry-community{padding:13px}#sl-jewelry-community details{padding:10px}}
#sl-jewelry-community.sl-jc-learner{display:flex;justify-content:center;align-items:center;margin:9px 0;padding:0;background:transparent;border:0;box-shadow:none}
#sl-jewelry-community.sl-jc-learner .sl-jc-heading{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#sl-jewelry-community.sl-jc-learner .sl-jc-link{width:auto;max-width:100%;min-height:42px;padding:8px 15px;gap:6px;font-size:13px;border-radius:999px;box-shadow:0 4px 12px #0005}
#sl-jewelry-community.sl-jc-learner .sl-jc-domain{display:none}

`;
const validHost=/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]([a-z0-9-]{0,61}[a-z0-9])?$/i;
function safeURL(value){
  if(typeof value!=='string'||value.length>2048||!value.startsWith('https://')||/[\s\x00-\x1f\x7f\\]/u.test(value))return null;
  const authority=value.slice(8).split(/[/?#]/,1)[0];
  if(!validHost.test(authority))return null;
  try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&validHost.test(u.hostname)?u:null}catch{return null}
}
function node(tag,cls=''){const e=document.createElement(tag);if(cls)e.className=cls;return e}
let current=null;
function mount({client,state,uid,language='en'}){
  if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
  if(current)current.destroy();
  const root=node('section');root.id='sl-jewelry-community';root.hidden=true;root.setAttribute('aria-labelledby','sl-jc-title');
  const heading=node('h2','sl-jc-heading');heading.id='sl-jc-title';const icon=node('span','sl-jc-icon');icon.textContent='💎';icon.setAttribute('aria-hidden','true');const titleText=node('span');heading.append(icon,titleText);
  const preview=node('div');preview.hidden=true;const link=node('a','sl-jc-link');link.target='_blank';link.rel='noopener noreferrer';const domain=node('small','sl-jc-domain');preview.append(link,domain);
  const details=node('details');details.hidden=true;const summary=node('summary');details.append(summary);
  const form=node('form');form.noValidate=true;
  const nameLabel=node('label');const nameText=node('span');const nameInput=node('input');nameInput.type='text';nameInput.maxLength=120;nameInput.autocomplete='off';nameLabel.append(nameText,nameInput);
  const urlLabel=node('label');const urlText=node('span');const urlInput=node('input');urlInput.type='url';urlInput.inputMode='url';urlInput.maxLength=2048;urlInput.placeholder='https://';urlInput.autocomplete='off';urlInput.spellcheck=false;urlLabel.append(urlText,urlInput);
  const check=node('label','sl-jc-check');const published=node('input');published.type='checkbox';const checkText=node('span');check.append(published,checkText);
  const save=node('button');save.type='submit';const feedback=node('span','sl-jc-status');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
  form.append(nameLabel,urlLabel,check,save,feedback);details.append(form);
  const hiddenText=node('small','sl-jc-domain');hiddenText.hidden=true;
  root.append(heading,preview,hiddenText,details);
  const catalog=document.querySelector('#jewelry-catalog');
  if(catalog?.parentElement)catalog.before(root);else (document.querySelector('main')||document.body).prepend(root);
  const style=node('style');style.textContent=sheet;document.head.append(style);
  let admin=false,allowed=false,loaded=false,saving=false,dirty=false,dead=false,seq=0,statusIndex=-1,row=null;
  const tr=()=>{const k=String(document.documentElement.lang||language).toLowerCase().split('-')[0];return packs[k==='nb'?'no':k]||packs.en};
  function locale(){
    const t=tr();
    titleText.textContent=row?.published&&row.title?row.title:t[0];link.textContent=admin?t[1]+' ↗':'💎 '+t[0]+(row?.title?' · '+row.title:'')+' ↗';link.setAttribute('aria-label',t[1]+(row?.title?' · '+row.title:''));summary.textContent='ADMIN · '+t[2];
    nameText.textContent=t[3];nameInput.placeholder=t[0];urlText.textContent=t[4];checkText.textContent=t[5];save.textContent=t[6];
    hiddenText.textContent=t[10];feedback.textContent=statusIndex<0?'':t[statusIndex];
  }
  function render(){
    const safe=row?.published?safeURL(row.url):null;
    preview.hidden=!safe;link.removeAttribute('href');domain.textContent='';
    if(safe){link.href=safe.href;domain.textContent=safe.hostname}
    root.hidden=!allowed||(!admin&&!safe);
    root.classList.toggle('sl-jc-learner',!admin);
    details.hidden=!admin;
    hiddenText.hidden=!admin||!loaded||!!safe;
    nameInput.disabled=urlInput.disabled=published.disabled=save.disabled=!admin||!loaded||saving;
    locale();
  }
  function loadFields(next){
    nameInput.value=next?.title||'';urlInput.value=next?.url||'';published.checked=!!next?.published;dirty=false;
    if(!next?.url)details.open=true;
  }
  function deny(){
    seq++;allowed=admin=loaded=false;row=null;dirty=false;loadFields(null);render();
  }
  async function sync(next){
    if(dead)return;
    const ok=!!(next?.admin||next?.access?.includes('jewelry'));
    if(!ok){deny();return}
    const isAdmin=next.admin===true;
    const lostAdmin=admin&&!isAdmin;
    if(lostAdmin){row=null;dirty=false;loaded=false;loadFields(null)}
    allowed=true;admin=isAdmin;
    if(lostAdmin)render();
    if(saving&&admin)return;
    const token=++seq;
    try{
      const {data:s,error:e}=await client.auth.getSession();
      if(e||!s.session?.user||s.session.user.id!==uid||s.session.user.is_anonymous){if(!dead&&token===seq)deny();return}
      const {data,error}=await client.from('sl_jewelry_community').select('title,url,published').eq('id',1).maybeSingle();
      if(dead||token!==seq)return;
      if(error||(!data&&admin))throw error||new Error('Unavailable');
      row=data||null;loaded=true;
      if(admin&&!dirty)loadFields(row);
      if(statusIndex===9)statusIndex=-1;
      render();
    }catch{
      if(dead||token!==seq)return;
      row=null;loaded=false;statusIndex=9;render();
    }
  }
  for(const e of [nameInput,urlInput,published])e.addEventListener('input',()=>{dirty=true;statusIndex=-1;locale()});
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(dead||!admin||!loaded||saving)return;
    const name=nameInput.value.trim(),raw=urlInput.value.trim(),enabled=published.checked;
    if((raw&&!safeURL(raw))||(enabled&&!raw)){statusIndex=8;locale();urlInput.focus();return}
    if(name.length>120||/[\x00-\x1f\x7f]/u.test(name)){statusIndex=9;locale();return}
    saving=true;statusIndex=-1;const token=++seq;render();
    try{
      const {data:s,error:e}=await client.auth.getSession();
      if(e||s.session?.user?.id!==uid||s.session.user.is_anonymous)throw e||new Error('Sign in required');
      const {data,error}=await client.from('sl_jewelry_community').update({title:name,url:raw,published:enabled}).eq('id',1).select('title,url,published').single();
      if(dead||token!==seq)return;
      if(error||!data)throw error||new Error('Not saved');
      row=data;loadFields(row);statusIndex=7;
    }catch{
      if(!dead&&token===seq)statusIndex=9;
    }finally{if(!dead){saving=false;render()}}
  });
  const languageObserver=new MutationObserver(locale);languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  current={sync,hide:deny,destroy(){dead=true;seq++;languageObserver.disconnect();root.remove();style.remove()}};
  render();sync(state);
}
window.SLJewelryCommunity={mount,sync(state){current?.sync(state)},hide(){current?.hide()}};
})();
