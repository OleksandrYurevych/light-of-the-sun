/* Supplemental DIY lessons. The course gateway and RLS protect lesson content and images. */
(()=>{'use strict';
const labels={"en":["Do it yourself","Materials","Step","Tip","Loading…","Could not load. Try again.","Retry"],"ar":["اصنعها بنفسك","المواد","الخطوة","نصيحة","جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة"],"az":["Özün hazırla","Materiallar","Addım","Məsləhət","Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et"],"bg":["Направи си сам","Материали","Стъпка","Съвет","Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново"],"cs":["Udělej si sám","Materiály","Krok","Tip","Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu"],"da":["Gør det selv","Materialer","Trin","Tip","Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen"],"de":["Selber machen","Materialien","Schritt","Tipp","Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen"],"el":["Φτιάξ' το μόνος σου","Υλικά","Βήμα","Συμβουλή","Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη"],"es":["Hazlo tú mismo","Materiales","Paso","Consejo","Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar"],"et":["Tee ise","Materjalid","Samm","Nõuanne","Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti"],"fi":["Tee itse","Materiaalit","Vaihe","Vinkki","Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen"],"fr":["À faire soi-même","Matériel","Étape","Conseil","Chargement…","Impossible de charger. Réessayez.","Réessayer"],"hi":["खुद बनाएं","सामग्री","चरण","सुझाव","लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास"],"hr":["Uradi sam","Materijali","Korak","Savjet","Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno"],"hu":["Csináld magad","Anyagok","Lépés","Tipp","Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás"],"hy":["Պատրաստիր ինքդ","Նյութեր","Քայլ","Խորհուրդ","Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել"],"id":["Buat sendiri","Bahan","Langkah","Kiat","Memuat…","Gagal memuat. Coba lagi.","Coba lagi"],"it":["Fai da te","Materiali","Passaggio","Consiglio","Caricamento…","Caricamento non riuscito. Riprova.","Riprova"],"ja":["手作り工房","材料","手順","コツ","読み込み中…","読み込めませんでした。再試行してください。","再試行"],"ka":["გააკეთე თავად","მასალები","ნაბიჯი","რჩევა","იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა"],"kk":["Өзің жаса","Материалдар","Қадам","Кеңес","Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру"],"ko":["직접 만들기","재료","단계","팁","불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도"],"lt":["Pasidaryk pats","Medžiagos","Žingsnis","Patarimas","Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą"],"lv":["Dari pats","Materiāli","Solis","Padoms","Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz"],"ms":["Buat sendiri","Bahan","Langkah","Petua","Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi"],"nl":["Doe het zelf","Materialen","Stap","Tip","Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen"],"no":["Gjør det selv","Materialer","Trinn","Tips","Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen"],"pl":["Zrób to sam","Materiały","Krok","Wskazówka","Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie"],"pt":["Faça você mesmo","Materiais","Passo","Dica","A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente"],"ro":["Fă-o singur","Materiale","Pas","Sfat","Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă"],"ru":["Сделай сам","Материалы","Шаг","Совет","Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить"],"sk":["Urob si sám","Materiály","Krok","Tip","Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova"],"sl":["Naredi sam","Materiali","Korak","Nasvet","Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova"],"sr":["Уради сам","Материјали","Корак","Савет","Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo"],"sv":["Gör det själv","Material","Steg","Tips","Laddar…","Laddningen misslyckades. Försök igen.","Försök igen"],"th":["ทำด้วยตัวเอง","วัสดุ","ขั้นตอน","เคล็ดลับ","กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง"],"tr":["Kendin yap","Malzemeler","Adım","İpucu","Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene"],"uk":["Зроби сам","Матеріали","Крок","Порада","Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити"],"vi":["Tự tay làm","Vật liệu","Bước","Mẹo","Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại"],"zh":["自己动手","材料","步骤","小贴士","加载中…","加载失败，请重试。","重试"]};
const ids=['paracord','leather','macrame','ribbon','beads','keychain','clasps'];
const variantIds=['king-cobra','fishtail','snake','king-snake','trilobite'];
const variantNames={"en":"More paracord patterns","ar":"أنماط باراكورد إضافية","az":"Əlavə parakord naxışları","bg":"Още плетки с паракорд","cs":"Další vzory z paracordu","da":"Flere paracordmønstre","de":"Weitere Paracord-Muster","el":"Περισσότερα σχέδια paracord","es":"Más trenzados de paracord","et":"Veel paracord’i mustreid","fi":"Lisää paracord-kuvioita","fr":"Autres tressages en paracorde","hi":"पैराकॉर्ड के और डिज़ाइन","hr":"Još uzoraka od paracorda","hu":"További paracord minták","hy":"Պարակորդի այլ նախշեր","id":"Pola paracord lainnya","it":"Altri intrecci in paracord","ja":"パラコードの追加編み方","ka":"პარაკორდის სხვა ნიმუშები","kk":"Паракордтың басқа өрнектері","ko":"추가 파라코드 매듭 패턴","lt":"Daugiau parakordo raštų","lv":"Citi parakorda pinumi","ms":"Lebih banyak corak paracord","nl":"Meer paracordpatronen","no":"Flere paracordmønstre","pl":"Więcej splotów z paracordu","pt":"Mais trançados em paracord","ro":"Alte împletituri din paracord","ru":"Другие плетения из паракорда","sk":"Ďalšie vzory z paracordu","sl":"Več vzorcev iz paracorda","sr":"Још преплета од паракорда","sv":"Fler paracordmönster","th":"ลายถักพาราคอร์ดเพิ่มเติม","tr":"Diğer paracord örgü desenleri","uk":"Інші плетіння з паракорду","vi":"Thêm kiểu đan paracord","zh":"更多伞绳编织花样"};
const icons=['🪢','🧶','🧵','🎀','📿','🔑','🔗'];
const references={'king-cobra':['West Coast Paracord','https://www.westcoastparacord.com/two-color-king-cobra-paracord-bracelet-tutorial/'],fishtail:['Paracord Planet','https://www.paracordplanet.com/blog/4-variations-on-the-fishtail-weave/'],snake:['Paracord Guild','https://www.paracordguild.com/snake-knot-paracord-bracelet/'],'king-snake':['YouTube · King Snake','https://www.youtube.com/watch?v=AYZjhnQgCQ4'],trilobite:['Paracord Planet','https://www.paracordplanet.com/trilobite/'],paracord:['Paracord Planet','https://www.paracordplanet.com/blog/how-to-make-your-first-paracord-bracelet/'],beads:['Fire Mountain Gems','https://www.firemountaingems.com/learn/categories/jewelry-medium/bead-stringing/how-tos-on-bead-stringing/A904-video-tutorial-with-instructions.html']};
const style=`
#sl-jewelry-diy{box-sizing:border-box;margin:14px 0 20px;padding:12px;border:1px solid #bc9e65a0;border-radius:16px;background:linear-gradient(150deg,#32252bd9,#15131ce8);color:#eee1c9;text-align:start;overflow-wrap:anywhere}
#sl-jewelry-diy[hidden],#sl-jewelry-diy [hidden]{display:none!important}
#sl-jewelry-diy summary{list-style:none;min-height:44px;cursor:pointer;display:flex;align-items:center;gap:9px;color:#f3d28e;font:700 15px/1.4 system-ui,sans-serif;padding:9px}
#sl-jewelry-diy summary::-webkit-details-marker{display:none}
#sl-jewelry-diy summary::after{content:'+';margin-inline-start:auto;border-radius:50%;border:1px solid #bd9c66;width:24px;height:24px;display:grid;place-items:center;flex:none;font-size:20px}
#sl-jewelry-diy details[open]>summary::after{content:'−'}
#sl-jewelry-diy .sl-diy-main>summary{font-size:clamp(17px,4.5vw,22px);padding:7px 7px}
#sl-jewelry-diy .sl-diy-list{display:grid;gap:8px;margin-top:9px}
#sl-jewelry-diy .sl-diy-variant-list{display:grid;gap:8px;padding:5px 8px 8px}
#sl-jewelry-diy .sl-diy-variants{border-color:#d6aa62a0}
#sl-jewelry-diy .sl-diy-list details{border:1px solid #bda06b66;border-radius:12px;background:#211b26d9;overflow:hidden}
#sl-jewelry-diy .sl-diy-inner{padding:0 12px 12px;border-top:1px solid #bda06b33}
#sl-jewelry-diy h3{margin:10px 0 5px;font:700 16px/1.35 system-ui,sans-serif;color:#f4d18b}
#sl-jewelry-diy p{margin:6px 0 12px;color:#eee1c9;font:450 15px/1.6 system-ui,sans-serif;white-space:pre-line}
#sl-jewelry-diy .sl-diy-step{display:grid;grid-template-columns:minmax(100px,34%) minmax(0,1fr);align-items:start;gap:14px;padding:12px 0;border-top:1px solid #bda06b33}
#sl-jewelry-diy .sl-diy-step h3{margin-top:1px}
#sl-jewelry-diy .sl-diy-photo{border:1px solid #bda06b55;border-radius:10px;position:relative;overflow:hidden;aspect-ratio:4/3;background:#15121a}
#sl-jewelry-diy .sl-diy-photo img{position:absolute;width:200%;height:200%;max-width:none;max-height:none;object-fit:fill;display:block;pointer-events:none}
#sl-jewelry-diy .sl-diy-tip{border:1px solid #d7ad67;border-radius:11px;background:#4a301e80;padding:8px 12px}
#sl-jewelry-diy .sl-diy-tip h3,#sl-jewelry-diy .sl-diy-tip p{margin:5px 0}
#sl-jewelry-diy button{min-height:40px;border:1px solid #bd9c66;border-radius:8px;padding:6px 12px;background:#372a2b;color:#f9dda3;cursor:pointer}
#sl-jewelry-diy :is(summary,button):focus-visible{outline:2px solid #ffe3a6;outline-offset:2px}
#sl-jewelry-diy a{color:#f4d18b;text-decoration:underline;overflow-wrap:anywhere}
@media(max-width:600px){#sl-jewelry-diy .sl-diy-step{grid-template-columns:minmax(80px,36%) minmax(0,1fr);gap:9px}#sl-jewelry-diy .sl-diy-photo{max-width:100%}#sl-jewelry-diy .sl-diy-inner{padding-inline:10px}#sl-jewelry-diy p{font-size:14px}}
@media(max-width:315px){#sl-jewelry-diy .sl-diy-step{grid-template-columns:1fr}}
`;
const el=(tag,cls='',txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const str=x=>typeof x==='string'&&x.trim().length>0;
const valid=x=>x&&str(x.title)&&str(x.materials)&&str(x.tip)&&Array.isArray(x.steps)&&x.steps.length===4&&x.steps.every(t=>Array.isArray(t)&&t.length===2&&t.every(str));
const artOK=x=>typeof x==='string'&&x.length>=24&&x.length<=800000&&x.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(x);
let instance;
function mount({client,state,uid,language='en'}){
  if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
  if(instance)instance.destroy();
  const root=el('section');root.id='sl-jewelry-diy';root.hidden=true;
  const outer=el('details','sl-diy-main'),heading=el('summary'),status=el('p'),retry=el('button'),list=el('div','sl-diy-list');
  status.setAttribute('role','status');status.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;
  outer.append(heading,status,retry,list);root.append(outer);
  const target=document.querySelector('#jewelry-catalog');
  if(target?.parentElement)target.before(root);else (document.querySelector('main')||document.body).prepend(root);
  const css=el('style');css.textContent=style;document.head.append(css);
  let allowed=false,dead=false,seq=0,kNow=null,loaded=false,busy=false,lastState=null,variantOpen=false,variantLoaded=false,variantBusy=false,variantGroup=null;
  const opened=new Set(),artCache=new Map(),pending=new Map();
  const lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(labels,k)?k:'en'};
  function localize(){const t=labels[lang()];heading.textContent='🧵 '+t[0];retry.textContent=t[6]}
  function hide(){seq++;allowed=loaded=busy=variantOpen=variantLoaded=variantBusy=false;variantGroup=null;kNow=null;lastState=null;root.hidden=true;list.replaceChildren();status.textContent='';retry.hidden=true;outer.open=false;opened.clear();artCache.clear();pending.clear()}
  async function ownSession(){const {data,error}=await client.auth.getSession();if(error||data?.session?.user?.id!==uid||data.session.user.is_anonymous)throw Error('Access unavailable')}
  async function getArt(id){
    if(!allowed||dead)throw Error('Access unavailable');
    if(artCache.has(id))return artCache.get(id);
    if(pending.has(id))return pending.get(id);
    const ticket=seq,p=(async()=>{await ownSession();
      const {data,error}=await client.from(variantIds.includes(id)?'sl_jewelry_diy_paracord_variants':'sl_jewelry_diy_lessons').select('art_webp_base64').eq('id',id).single();
      if(error||!allowed||dead||ticket!==seq||!artOK(data?.art_webp_base64))throw Error('Image unavailable');
      const src='data:image/webp;base64,'+data.art_webp_base64;artCache.set(id,src);return src
    })().finally(()=>{if(pending.get(id)===p)pending.delete(id)});
    pending.set(id,p);return p;
  }
  function renderCards(rows,k,container){
    const t=labels[k];
    for(const row of rows){
      const id=row.id,lesson=row.lesson,detail=el('details'),summary=el('summary','',(variantIds.includes(id)?'🪢':icons[ids.indexOf(id)])+' '+lesson.title),inner=el('div','sl-diy-inner');
      detail.append(summary,inner);
      inner.append(el('h3','',t[1]),el('p','',lesson.materials));
      const photos=[];
      for(let j=0;j<4;j++){
        const step=el('div','sl-diy-step'),photo=el('div','sl-diy-photo'),body=el('div');
        photo.hidden=true;photos.push(photo);const label=t[2]+' '+(j+1)+' · '+lesson.steps[j][0];
        body.append(el('h3','',label),el('p','',lesson.steps[j][1]));step.append(photo,body);inner.append(step)
      }
      const message=el('p'),artRetry=el('button','',t[6]);artRetry.type='button';artRetry.hidden=true;
      const tip=el('aside','sl-diy-tip');tip.append(el('h3','','⚠ '+t[3]),el('p','',lesson.tip));
      inner.append(message,artRetry,tip);
      if(references[id]){const [label,url]=references[id],p=el('p'),a=el('a','',label+' ↗');a.href=url;a.rel='noopener noreferrer';a.target='_blank';p.append(a);inner.append(p)}
      container.append(detail);
      let artBusy=false,artReady=false;
      async function load(){
        if(artBusy||artReady||!allowed||dead||!detail.isConnected)return;
        artBusy=true;message.textContent=t[4];artRetry.hidden=true;
        try{const src=await getArt(id);if(!allowed||dead||!detail.isConnected)return;
          // One protected sheet is decoded and cropped into four visual stages.
          const probe=new Image();probe.src=src;await probe.decode();
          if(!allowed||dead||!detail.isConnected)return;
          for(let j=0;j<4;j++){
            const img=el('img');img.alt=lesson.steps[j][0];img.src=src;img.decoding='async';img.style.insetInlineStart='auto';img.style.left=j%2?'-100%':'0';img.style.top=j>1?'-100%':'0';photos[j].style.aspectRatio=String(probe.naturalWidth)+'/'+String(probe.naturalHeight);photos[j].replaceChildren(img);photos[j].hidden=false;
          }
          artReady=true;message.textContent='';message.hidden=true
        }catch(e){if(allowed&&!dead&&detail.isConnected){message.hidden=false;message.textContent=t[5];artRetry.hidden=false}}
        finally{artBusy=false}
      }
      detail.addEventListener('toggle',()=>{if(!detail.isConnected)return;if(detail.open){opened.add(id);load()}else opened.delete(id)});
      artRetry.onclick=load;
      if(opened.has(id)){detail.open=true;load()}
    }
  }

  function render(rows,k){
    list.replaceChildren();status.textContent='';retry.hidden=true;
    renderCards(rows.slice(0,1),k,list);
    const group=el('details','sl-diy-variants'),heading=el('summary','','🪢 '+variantNames[k]),vlist=el('div','sl-diy-variant-list');
    group.hidden=true;group.append(heading,vlist);group.addEventListener('toggle',()=>{if(group.isConnected)variantOpen=group.open});
    group.open=variantOpen;list.append(group);variantGroup={group,vlist,k};variantLoaded=variantBusy=false;
    renderCards(rows.slice(1),k,list);
  }
  async function loadVariants(k){
    const current=variantGroup;if(!current||current.k!==k||variantLoaded||variantBusy||dead||!allowed)return;
    const token=seq;variantBusy=true;
    try{
      await ownSession();if(token!==seq||dead||!allowed)return;
      const {data,error}=await client.from('sl_jewelry_diy_paracord_variants').select('id,position,lesson:locales->'+k).order('position',{ascending:true});
      if(token!==seq||dead||!allowed||variantGroup!==current)return;
      if(error||!Array.isArray(data)||data.length!==variantIds.length||data.some((r,i)=>r.id!==variantIds[i]||Number(r.position)!==i+1||!valid(r.lesson)))return;
      current.vlist.replaceChildren();renderCards(data,k,current.vlist);current.group.hidden=false;variantLoaded=true;
    }catch(_){/* Optional extension cannot disrupt the original seven lessons. */}
    finally{if(token===seq)variantBusy=false}
  }
  async function sync(next,force=false){
    if(dead)return;
    if(!(next?.admin||next?.access?.includes('jewelry'))){hide();return}
    lastState=next;allowed=true;localize();root.hidden=false;
    const k=lang();if(!force&&kNow===k&&(loaded||busy)){if(loaded)loadVariants(k);return;}
    kNow=k;loaded=false;busy=true;variantLoaded=variantBusy=false;variantGroup=null;pending.clear();const token=++seq;list.replaceChildren();status.textContent=labels[k][4];retry.hidden=true;
    try{await ownSession();if(dead||token!==seq||!allowed)return;
      const {data,error}=await client.from('sl_jewelry_diy_lessons').select('id,position,lesson:locales->'+k).order('position',{ascending:true});
      if(dead||token!==seq||!allowed)return;
      if(error||!Array.isArray(data)||data.length!==ids.length||data.some((r,i)=>r.id!==ids[i]||Number(r.position)!==i+1||!valid(r.lesson)))throw Error('DIY data unavailable');
      render(data,k);loaded=true;loadVariants(k);
    }catch(e){if(!dead&&token===seq&&allowed){status.textContent=labels[k][5];retry.hidden=false}}
    finally{if(token===seq)busy=false}
  }
  retry.onclick=()=>sync(lastState,true);
  const observer=new MutationObserver(()=>{if(lastState&&allowed)sync(lastState)});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  instance={sync,hide,destroy(){dead=true;hide();observer.disconnect();root.remove();css.remove()}};
  sync(state);
}
window.SLJewelryDIY={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();
