/* Private Jewelry Science workshop purchasing checklist. Educational content is fetched under course RLS. Only check marks are saved by account on this device. */
(()=>{'use strict';
const transient={"en":["Loading…","Could not load. Try again.","Retry"],"ar":["جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة"],"az":["Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et"],"bg":["Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново"],"cs":["Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu"],"da":["Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen"],"de":["Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen"],"el":["Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη"],"es":["Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar"],"et":["Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti"],"fi":["Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen"],"fr":["Chargement…","Impossible de charger. Réessayez.","Réessayer"],"hi":["लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास"],"hr":["Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno"],"hu":["Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás"],"hy":["Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել"],"id":["Memuat…","Gagal memuat. Coba lagi.","Coba lagi"],"it":["Caricamento…","Caricamento non riuscito. Riprova.","Riprova"],"ja":["読み込み中…","読み込めませんでした。再試行してください。","再試行"],"ka":["იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა"],"kk":["Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру"],"ko":["불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도"],"lt":["Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą"],"lv":["Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz"],"ms":["Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi"],"nl":["Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen"],"no":["Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen"],"pl":["Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie"],"pt":["A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente"],"ro":["Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă"],"ru":["Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить"],"sk":["Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova"],"sl":["Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova"],"sr":["Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo"],"sv":["Laddar…","Laddningen misslyckades. Försök igen.","Försök igen"],"th":["กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง"],"tr":["Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene"],"uk":["Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити"],"vi":["Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại"],"zh":["加载中…","加载失败，请重试。","重试"]};
const atlasSheets=[["sheet01",1,8],["sheet02",9,16],["sheet03",17,24],["sheet04",25,31],["sheet05",32,38],["sheet06",39,45],["sheet07",46,52],["sheet08",53,59],["sheet09",60,66],["sheet10",67,73]],moreIds=['headbandmagnifier','microscopelight','ringstretcher'];
const groups=["essential","measurement","pliers","forming","finishing","soldering","setting","polishing","casting","safetygroup"],icons={"essential":"🛠","measurement":"📏","pliers":"🗜","forming":"🔨","finishing":"🧰","soldering":"🔥","setting":"💎","polishing":"✨","casting":"🏺","safetygroup":"🛡"},priorities=['start','next','advanced'];
const fields=["title","intro","safety","saved","search","all","remaining","purchased","progress","mark","unmark","start","next","advanced","noresults","sources","essential","measurement","forming","finishing","soldering","setting","polishing","casting","safetygroup","pliers","pliersnote","illustration"],guideFields={"rotary":["title","intro","stylo","dremel","foredom","micromotor","recommendation","caution"],"torch":["title","intro","kit","compatibility","safety","ignition","crucibles","cruciblesafety"],"ringcare":["title","ringtitle","ring","ringwarning","ultratitle","ultra","ultraallow","ultrawarning"],"hammers":["title","intro","wood","rubber","nylon","rawhide","steel","ball","raising","caution"]};
const sources=[
 ['Rio Grande · Jeweller’s workbench','https://www.riogrande.com/knowledge-hub/bench-guide-part-1'],
 ['Rio Grande · Essential metalsmithing tools','https://www.riogrande.com/knowledge-hub/articles/essential-metalsmithing-tools-and-supplies'],
 ['GIA · Jeweller’s hammer and bench tools','https://www.gia.edu/bench-tip-how-to-modify-goldsmith-hammer'],
 ['OSHA · Hot-work safety','https://www.osha.gov/welding-cutting-brazing/hazards-solutions'],
 ['OSHA · Hand and power tools','https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf']
];
const guideSources={
 rotary:[['Dremel Stylo+ · Technical specifications','https://www.dremel.com/gb/en/p/dremel-stylo-f0132050jn'],['Dremel 3000 · Technical specifications','https://www.dremel.com/gb/en/p/dremel-3000-f0133000jp'],['Foredom SR · Motor guide','https://www.foredom.net/which-foredom-flex-shaft-is-right-for-me/'],['Foredom K.1040 · Technical specifications','https://www.foredom.net/product/1040/']],
 torch:[['Miller / Smith Little Torch · Manufacturer','https://www.millerwelds.com/en-us/equipment/oxy-fuel-equipment/oxy-fuel-specialty-outfits/little-torch/little-torch-with-regulators-acetylene-propane-outfit-cga-520-23-1003b'],['Miller · Owner’s manual','https://www.millerwelds.com/files/owners-manuals/O263357F_MIL.pdf'],['OSHA · Oxygen-fuel safety','https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.253'],['Rio Grande · Clay or silica crucible','https://www.riogrande.com/Product/Clay-or-Silica-Melting-Crucible-and-Handle-11-Ozt/704119'],['Rio Grande · Graphite crucibles','https://www.riogrande.com/product/c-20-graphite-casting-crucibles/710750GP/'],['Rio Grande · Platinum ceramic crucible','https://www.riogrande.com/product/easymelt-250g-ceramic-crucible-for-platinum/704288GP/'],['Morgan · Crucible safety','https://www.morganmms.com/media/czqdbrai/cruciblecareuseandsafetyinformation-mgam.pdf']],
 ringcare:[['GIA · Ultrasonic cleaners and gems','https://4cs.gia.edu/en-us/blog/gems-ultrasonic-cleaners/'],['Workshop nickname «Буратино» · Terminology reference','https://sjt-k.ru/shop/instrument/instrument-dlya-gibki-i-pravki/rastyazhka-dlya-kolec-buratino/']],
 hammers:[['GIA · Jeweller’s hammer','https://www.gia.edu/bench-tip-how-to-modify-goldsmith-hammer']]
};
const style=`

#sl-jewelry-buying .sl-wb-number{display:inline-block;min-width:2.2em;border-radius:5px;padding:2px 5px;margin-inline-end:5px;background:#d7af5d;color:#211708;font:750 12px/1.3 system-ui,sans-serif;text-align:center;direction:ltr}
#sl-jewelry-buying .sl-wb-atlas{box-sizing:border-box;margin:12px 0;border:1px solid #dab56c;border-radius:14px;background:linear-gradient(145deg,#372b34b8,#201a26e0);overflow:hidden;min-width:0}
#sl-jewelry-buying .sl-wb-atlas>summary,#sl-jewelry-buying .sl-wb-sheet>summary{display:flex;align-items:center;gap:8px;list-style:none;cursor:pointer;min-height:44px;padding:11px 12px;color:#f5d18d;font:700 15px/1.4 system-ui,sans-serif}
#sl-jewelry-buying .sl-wb-atlas>summary::after,#sl-jewelry-buying .sl-wb-sheet>summary::after{content:'+';margin-inline-start:auto;color:#f4d18b;font-size:20px}
#sl-jewelry-buying .sl-wb-atlas[open]>summary::after,#sl-jewelry-buying .sl-wb-sheet[open]>summary::after{content:'−'}
#sl-jewelry-buying .sl-wb-atlas-content{padding:0 10px 10px;border-top:1px solid #d7af5d55}
#sl-jewelry-buying .sl-wb-sheets{display:grid;gap:8px}
#sl-jewelry-buying .sl-wb-sheet{border:1px solid #c7a26880;border-radius:10px;background:#2b2230bb;min-width:0;overflow:hidden}
#sl-jewelry-buying .sl-wb-sheet-body{padding:0 9px 10px;border-top:1px solid #c7a26844}
#sl-jewelry-buying .sl-wb-sheet-legend{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:8px 0;list-style:none;padding:0}
#sl-jewelry-buying .sl-wb-sheet-legend button{display:flex;align-items:flex-start;gap:5px;box-sizing:border-box;width:100%;min-width:0;min-height:42px;padding:5px 7px;border:1px solid #c7a26866;border-radius:8px;background:#241e29;color:#ead6b0;text-align:start;cursor:pointer;font:600 12px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
#sl-jewelry-buying .sl-wb-sheet-legend .sl-wb-number{flex:none;margin:0}
#sl-jewelry-buying .sl-wb-sheet .sl-wb-figure{max-width:min(100%,900px)}
#sl-jewelry-buying .sl-wb-item.sl-wb-highlight{outline:3px solid #ffdd82;outline-offset:2px}
@media(min-width:950px){#sl-jewelry-buying .sl-wb-sheets{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}#sl-jewelry-buying .sl-wb-sheet[open]{grid-column:1/-1}}

#sl-jewelry-buying{box-sizing:border-box;margin:16px 0;padding:0;border:1px solid #c7a268aa;border-radius:15px;background:linear-gradient(140deg,#352a35dc,#1e1926e8);text-align:start;color:#f1e7d3;min-width:0;overflow:hidden}
#sl-jewelry-buying[hidden],#sl-jewelry-buying [hidden]{display:none!important}
#sl-jewelry-buying>summary{display:flex;align-items:center;gap:10px;list-style:none;cursor:pointer;min-height:49px;color:#f5d08a;font:700 clamp(16px,2vw,20px)/1.4 system-ui,sans-serif;padding:12px 14px;text-align:start}
#sl-jewelry-buying>summary::-webkit-details-marker,#sl-jewelry-buying details>summary::-webkit-details-marker{display:none}
#sl-jewelry-buying>summary::after{content:'+';display:grid;place-items:center;margin-inline-start:auto;flex:0 0 26px;width:26px;height:26px;border:1px solid #b98f56;border-radius:50%;font-size:21px}
#sl-jewelry-buying[open]>summary::after{content:'−'}
#sl-jewelry-buying .sl-wb-body{box-sizing:border-box;padding:12px;min-width:0;border-top:1px solid #c7a26844}
#sl-jewelry-buying p{color:#eadfc7;font:450 14px/1.6 system-ui,sans-serif;margin:8px 0;overflow-wrap:anywhere;white-space:normal}
#sl-jewelry-buying .sl-wb-safety{border:1px solid #d7a86580;border-radius:11px;padding:8px 12px;background:#51312170;color:#fae0b1}
#sl-jewelry-buying .sl-wb-progress{display:grid;gap:7px;padding:10px 12px;border:1px solid #c7a26880;border-radius:12px;background:#27233099;margin:12px 0}
#sl-jewelry-buying .sl-wb-progress strong{color:#f7d38c;font-size:14px}
#sl-jewelry-buying progress{display:block;width:100%;height:13px;accent-color:#d9ad55}
#sl-jewelry-buying .sl-wb-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0}
#sl-jewelry-buying input[type=search],#sl-jewelry-buying select{box-sizing:border-box;min-width:0;max-width:100%;min-height:44px;border:1px solid #b89757;border-radius:10px;background:#201a28;color:#f4e4c5;padding:8px 10px;font:500 15px/1.3 system-ui,sans-serif}
#sl-jewelry-buying input[type=search]{flex:1 1 240px;width:100%}
#sl-jewelry-buying select{flex:1 1 150px}
#sl-jewelry-buying .sl-wb-group,#sl-jewelry-buying .sl-wb-guide{box-sizing:border-box;border:1px solid #c7a26888;border-radius:12px;background:linear-gradient(145deg,rgba(38,29,42,.77),rgba(22,18,30,.84));margin:9px 0;overflow:hidden;min-width:0}
#sl-jewelry-buying .sl-wb-group>summary,#sl-jewelry-buying .sl-wb-guide>summary{display:flex;align-items:center;gap:8px;list-style:none;cursor:pointer;min-height:44px;padding:10px 12px;color:#f2d38f;font:700 15px/1.4 system-ui,sans-serif}
#sl-jewelry-buying .sl-wb-group>summary::after,#sl-jewelry-buying .sl-wb-guide>summary::after{content:'+';margin-inline-start:auto;font-size:20px;color:#f4d18b}
#sl-jewelry-buying .sl-wb-group[open]>summary::after,#sl-jewelry-buying .sl-wb-guide[open]>summary::after{content:'−'}
#sl-jewelry-buying .sl-wb-group-count{font:600 12px/1.4 system-ui,sans-serif;color:#c6b596;white-space:nowrap}
#sl-jewelry-buying .sl-wb-group-content,#sl-jewelry-buying .sl-wb-guide-content{padding:0 10px 12px;border-top:1px solid #c7a26844;min-width:0}
#sl-jewelry-buying .sl-wb-tools{display:grid;gap:7px}
#sl-jewelry-buying .sl-wb-item{display:grid;grid-template-columns:22px minmax(0,1fr);gap:8px;align-items:start;cursor:pointer;padding:10px;border:1px solid #c7a26855;border-radius:10px;background:#29232fbb;min-width:0;box-sizing:border-box}
#sl-jewelry-buying .sl-wb-item input{width:20px;height:20px;accent-color:#d3a74e;margin:2px 0 0}
#sl-jewelry-buying .sl-wb-item strong{display:block;color:#f5dea7;font:700 14px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
#sl-jewelry-buying .sl-wb-item p{margin:3px 0 0;font-size:13px}
#sl-jewelry-buying .sl-wb-item .sl-wb-priority{display:inline-block;margin:5px 0 0;padding:3px 6px;border-radius:6px;border:1px solid #bda06480;font:600 11px/1.3 system-ui,sans-serif;color:#f5d58b;background:#4e39274d}
#sl-jewelry-buying .sl-wb-item[data-priority=start] .sl-wb-priority{color:#bfe7b1;background:#23482f66;border-color:#83b37a}
#sl-jewelry-buying .sl-wb-item[data-priority=advanced] .sl-wb-priority{color:#f1c49c;background:#71452e66;border-color:#cc986b}
#sl-jewelry-buying .sl-wb-item[data-checked=true]{border-color:#87b98099;background:#2e3d2a99}
#sl-jewelry-buying .sl-wb-figure{margin:10px auto;max-width:720px;min-width:0;border:1px solid #c7a26866;border-radius:12px;background:#19151f;overflow:hidden}
#sl-jewelry-buying .sl-wb-figure button{display:block;width:100%;padding:0;border:0;border-radius:0;background:transparent;cursor:zoom-in;position:relative}
#sl-jewelry-buying .sl-wb-figure button::after{content:'⊕';display:grid;place-items:center;position:absolute;inset-inline-end:8px;bottom:8px;width:32px;height:32px;border:1px solid #d4af67;background:#100f18dd;border-radius:50%;color:#f7dc99;font-size:23px}
/* Each checklist number is already indexed in a protected 3 × 3 photographic atlas.
 Show its exact photo beside its existing localized name and purpose. */
#sl-jewelry-buying .sl-wb-tool-photo{display:block;box-sizing:border-box;width:min(100%,145px);aspect-ratio:1;margin:7px 0;border-radius:8px;border:1px solid #bfa16b55;background:#19171c;background-size:300% 300%;background-repeat:no-repeat;pointer-events:none}
#sl-jewelry-buying .sl-wb-tool-photo[data-ready="true"]{border:1px solid #bfa16b88}
#sl-jewelry-buying .sl-wb-figure img,#sl-jewelry-buying .sl-wb-zoom img{display:block;width:100%;max-width:100%;height:auto;object-fit:contain}
#sl-jewelry-buying .sl-wb-figure figcaption{font:500 12px/1.4 system-ui,sans-serif;color:#d5bd95;padding:6px 10px;text-align:center}
#sl-jewelry-buying .sl-wb-legend{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 14px;margin:6px 0;padding:8px 16px 8px 30px;list-style:decimal;color:#f1d69a;font:500 12px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
@media(max-width:420px){#sl-jewelry-buying .sl-wb-legend{grid-template-columns:1fr}}
#sl-jewelry-buying .sl-wb-zoom{box-sizing:border-box;width:min(calc(100vw - 20px),980px);max-width:none;max-height:calc(100dvh - 20px);overflow:auto;border:1px solid #d7ad67;border-radius:12px;background:#211b26;color:#f4d18b;padding:10px}
#sl-jewelry-buying .sl-wb-zoom::backdrop{background:#09080ddd}
#sl-jewelry-buying .sl-wb-zoom header{display:flex;align-items:center;justify-content:space-between;gap:8px}
#sl-jewelry-buying .sl-wb-zoom button,#sl-jewelry-buying button.sl-wb-retry{min-height:40px;border:1px solid #d0a762;border-radius:9px;background:#382a32;color:#f4d18a;padding:6px 12px;cursor:pointer}
#sl-jewelry-buying .sl-wb-guide-wrap{display:grid;gap:8px;margin:12px 0}
#sl-jewelry-buying .sl-wb-guide-content h3{font:700 14px/1.4 system-ui,sans-serif;color:#f4d18d;margin:12px 0 4px}
#sl-jewelry-buying .sl-wb-guide-content .sl-wb-specs{display:grid;gap:8px}
#sl-jewelry-buying .sl-wb-spec{border:1px solid #c7a26855;border-radius:10px;padding:7px 10px;background:#25202b}
#sl-jewelry-buying .sl-wb-spec h3,#sl-jewelry-buying .sl-wb-spec p{margin:4px 0}
#sl-jewelry-buying .sl-wb-links{display:flex;flex-wrap:wrap;gap:7px 12px;list-style:none;padding:0;margin:7px 0}
#sl-jewelry-buying .sl-wb-links a{color:#eed09a;text-decoration:underline;font:500 12px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
#sl-jewelry-buying :is(summary,input,select,button,a):focus-visible{outline:2px solid #ffe3a0;outline-offset:2px}
@media(min-width:950px){#sl-jewelry-buying .sl-wb-tools{grid-template-columns:repeat(2,minmax(0,1fr))}#sl-jewelry-buying .sl-wb-guide-wrap,#sl-jewelry-buying .sl-wb-guide-content .sl-wb-specs{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}#sl-jewelry-buying .sl-wb-guide[open]{grid-column:1/-1}}
`;
const el=(tag,cls='',txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const str=x=>typeof x==='string'&&x.trim().length>0;
const artOK=x=>typeof x==='string'&&x.length>=24&&x.length<=800000&&x.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(x);
function normalize(x){return String(x||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/\s+/g,' ').trim()}
function valid(data){
 if(!data||!Array.isArray(data.tools)||data.tools.length!==70||!data.locale||!fields.every(k=>str(data.locale.ui?.[k])))return false;
 const seen=new Set();return data.tools.every(r=>r&&str(r.id)&&!seen.has(r.id)&&seen.add(r.id)&&groups.includes(r.group)&&priorities.includes(r.priority)&&Array.isArray(data.locale.tools?.[r.id])&&data.locale.tools[r.id].length===2&&data.locale.tools[r.id].every(str))
}
function validMore(d){return !!(d&&Array.isArray(d.tools)&&d.tools.length===moreIds.length&&d.locale&&str(d.locale.ui?.atlas)&&str(d.locale.ui?.atlasintro)&&d.tools.every((r,i)=>r&&r.id===moreIds[i]&&groups.includes(r.group)&&priorities.includes(r.priority)&&Array.isArray(d.locale.tools?.[r.id])&&d.locale.tools[r.id].length===2&&d.locale.tools[r.id].every(str)))}
function validAtlas(rows){return Array.isArray(rows)&&rows.length===atlasSheets.length&&rows.every((r,i)=>{const [id,start,end]=atlasSheets[i];return r.id===id&&Array.isArray(r.numbers)&&r.numbers.length===end-start+1&&r.numbers.every((n,j)=>Number(n)===start+j)})}
function validGuide(id,locale){return guideFields[id]?.every(k=>str(locale?.[k]))}
let instance;
function mount({client,state,uid,language='en'}){
 if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
 if(instance)instance.destroy();
 const panel=document.querySelector('#workshop-panel');if(!panel?.parentElement)return;
 const root=el('details');root.id='sl-jewelry-buying';root.hidden=true;
 const summary=el('summary','','🛠'),body=el('div','sl-wb-body'),status=el('p'),retry=el('button','sl-wb-retry'),content=el('div');retry.type='button';retry.hidden=true;status.setAttribute('role','status');status.setAttribute('aria-live','polite');body.append(status,retry,content);root.append(summary,body);panel.before(root);
 const css=el('style');css.textContent=style;document.head.append(css);
 const storageKey='sl.jewelry.workshop.purchased.v1:'+uid;
 let allowed=false,dead=false,seq=0,kNow='',data=null,busy=false,lastState=null,query='',stateFilter='all',priorityFilter='all',marks=null,storageAvailable=true,guideLoaded=false,guideBusy=false,guideMap={},guideWrap=null,zoom=null,extraLoaded=false,extraBusy=false,atlasLoaded=false,atlasBusy=false,atlasMeta=[],atlasWrap=null,atlasOpen=false,atlasJump=null,toolPhotoObserver=null;
 const opened=new Set(['essential','pliers']),guideOpened=new Set(),sheetOpened=new Set(),artCache=new Map(),artPending=new Map(),figures=new Map();
 const Lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(transient,k)?k:'en'};
 const active=()=>location.hash==='#workshop';
 function closeZoom(){const old=zoom;if(!old)return;zoom=null;if(old.open&&typeof old.close==='function')old.close();old.remove()}
 function hide(){allowed=false;closeZoom();toolPhotoObserver?.disconnect();toolPhotoObserver=null;seq++;data=null;kNow='';busy=guideLoaded=guideBusy=extraLoaded=extraBusy=atlasLoaded=atlasBusy=false;lastState=null;guideMap={};atlasMeta=[];atlasWrap=null;atlasOpen=false;atlasJump=null;sheetOpened.clear();marks=null;query='';stateFilter=priorityFilter='all';root.hidden=true;root.open=false;content.replaceChildren();status.textContent='';retry.hidden=true;artCache.clear();artPending.clear();figures.clear();opened.clear();opened.add('essential');opened.add('pliers');guideOpened.clear()}
 function readMarks(){if(marks)return;try{const x=JSON.parse(localStorage.getItem(storageKey)||'[]');marks=new Set(Array.isArray(x)?x.filter(str):[]);storageAvailable=true}catch(_){marks=new Set();storageAvailable=false}}
 function saveMarks(){try{localStorage.setItem(storageKey,JSON.stringify([...marks]));storageAvailable=true;return true}catch(_){storageAvailable=false;return false}}
 async function ownSession(){const {data:s,error}=await client.auth.getSession();if(error||s?.session?.user?.id!==uid||s.session.user.is_anonymous)throw Error('Access unavailable')}
 function links(rows){const ul=el('ul','sl-wb-links');for(const [name,url] of rows){const li=el('li'),a=el('a','',name+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li)}return ul}
 async function getArt(id){
  if(!allowed||dead||!active())throw Error('Access unavailable');if(artCache.has(id))return artCache.get(id);if(artPending.has(id))return artPending.get(id);
  const token=seq,p=(async()=>{await ownSession();if(token!==seq||dead||!allowed)return null;const table=/^sheet(0[1-9]|10)$/.test(id)?'sl_jewelry_workshop_numbered_art':id==='pliers'?'sl_jewelry_workshop_checklist_art':['vises','rotary','torch'].includes(id)?'sl_jewelry_workshop_checklist_art_more':'sl_jewelry_workshop_checklist_art_more2';const r=await client.from(table).select('art_webp_base64').eq('id',id).maybeSingle();if(token!==seq||dead||!allowed||r.error||!artOK(r.data?.art_webp_base64))return null;const uri='data:image/webp;base64,'+r.data.art_webp_base64;artCache.set(id,uri);return uri})().finally(()=>{if(artPending.get(id)===p)artPending.delete(id)});artPending.set(id,p);return p
 }
 function showZoom(src,alt,trigger){if(!allowed||dead||!active())return;closeZoom();const d=el('dialog','sl-wb-zoom');zoom=d;d.setAttribute('aria-label',alt);const header=el('header'),title=el('strong','',alt),close=el('button','','×');close.type='button';close.setAttribute('aria-label',alt+' ×');header.append(title,close);const img=el('img');img.alt=alt;img.src=src;d.append(header,img);root.append(d);const cleanup=()=>{if(zoom===d)zoom=null;d.remove();if(allowed&&active()&&trigger.isConnected)trigger.focus()};close.onclick=()=>d.close();d.addEventListener('close',cleanup,{once:true});if(typeof d.showModal==='function')d.showModal();else{d.setAttribute('open','');close.onclick=cleanup}}
 function makeFigure(id,title,legend=[]){const f=el('figure','sl-wb-figure'),b=el('button'),caption=el('figcaption','',data.locale.ui.illustration);b.type='button';caption.textContent=title+' · '+data.locale.ui.illustration;f.append(caption,b);if(legend.length){const list=el('ol','sl-wb-legend');for(const line of legend)list.append(el('li','',line));f.append(list)}f.hidden=true;const rec={f,b,title,id,busy:false,ready:false};figures.set(id,rec);return f}
 async function loadFigure(id){const rec=figures.get(id);if(!rec||rec.busy||rec.ready||!rec.f.isConnected||!allowed||dead||!active())return;rec.busy=true;const token=seq;try{const src=await getArt(id);if(!src||token!==seq||dead||!allowed||!rec.f.isConnected||figures.get(id)!==rec)return;const img=el('img');img.alt=rec.title+' · '+data.locale.ui.illustration;img.src=src;img.decoding='async';img.loading='lazy';rec.b.setAttribute('aria-label',img.alt);rec.b.replaceChildren(img);rec.b.onclick=()=>showZoom(src,img.alt,rec.b);rec.f.hidden=false;rec.ready=true}catch(_){}finally{rec.busy=false}}

 function renderGuides(){
  if(!guideWrap?.isConnected||!data)return;guideWrap.replaceChildren();const ui=data.locale.ui;
  const artFor={rotary:['rotary'],torch:['torch','crucibles'],ringcare:['ringstretch','ultrasonic'],hammers:['hammers']};
  for(const id of ['rotary','torch','ringcare','hammers']){const g=guideMap[id];if(!validGuide(id,g))continue;
   const d=el('details','sl-wb-guide');d.dataset.guide=id;d.open=guideOpened.has(id);const h=el('summary','',({rotary:'⚙ ',torch:'🔥 ',ringcare:'💍 ',hammers:'🔨 '})[id]+g.title),inside=el('div','sl-wb-guide-content');
   if(id==='rotary'){inside.append(el('p','',g.intro),makeFigure('rotary',g.title));const grid=el('div','sl-wb-specs');for(const [k,name] of [['stylo','Dremel Stylo+'],['dremel','Dremel 3000'],['foredom','Foredom SR'],['micromotor','Foredom K.1040']]){const box=el('div','sl-wb-spec');box.append(el('h3','',name),el('p','',g[k]));grid.append(box)}inside.append(grid,el('p','',g.recommendation),el('p','sl-wb-safety',g.caution))}
   else if(id==='torch'){inside.append(el('p','',g.intro),makeFigure('torch',g.title));for(const k of ['kit','compatibility'])inside.append(el('p','',g[k]));inside.append(el('p','sl-wb-safety',g.safety),el('p','sl-wb-safety',g.ignition),makeFigure('crucibles',g.title),el('p','',g.crucibles),el('p','sl-wb-safety',g.cruciblesafety))}
   else if(id==='ringcare'){inside.append(el('h3','',g.ringtitle),makeFigure('ringstretch',g.ringtitle),el('p','',g.ring),el('p','sl-wb-safety',g.ringwarning),el('h3','',g.ultratitle),makeFigure('ultrasonic',g.ultratitle),el('p','',g.ultra),el('p','',g.ultraallow),el('p','sl-wb-safety',g.ultrawarning))}
   else{inside.append(el('p','',g.intro),makeFigure('hammers',g.title,[g.wood,g.rubber,g.nylon,g.rawhide,g.steel,g.ball]));const grid=el('div','sl-wb-specs');for(const k of ['wood','rubber','nylon','rawhide','steel','ball','raising']){const box=el('div','sl-wb-spec');box.append(el('p','',g[k]));grid.append(box)}inside.append(grid,el('p','sl-wb-safety',g.caution))}
   /* References retained in module; not repeated after each guide. */d.append(h,inside);guideWrap.append(d);const fetchImages=()=>artFor[id].forEach(loadFigure);d.addEventListener('toggle',()=>{if(!d.isConnected)return;if(d.open){guideOpened.add(id);fetchImages()}else guideOpened.delete(id)});if(d.open)fetchImages()
  }
  guideWrap.hidden=guideWrap.children.length===0
 }
 async function loadGuides(k){
  if(!data||guideLoaded||guideBusy||dead||!allowed||!active())return;guideBusy=true;const token=seq;
  try{await ownSession();if(token!==seq||dead||!allowed)return;const responses=await Promise.allSettled(['sl_jewelry_workshop_buying_guides','sl_jewelry_workshop_buying_guides_more'].map(table=>client.from(table).select('id,guide:locales->'+k)));if(token!==seq||dead||!allowed)return;let altered=false;for(const response of responses){if(response.status!=='fulfilled'||response.value.error||!Array.isArray(response.value.data))continue;for(const row of response.value.data)if(validGuide(row.id,row.guide)&&!guideMap[row.id]){guideMap[row.id]=row.guide;altered=true}}guideLoaded=['rotary','torch','ringcare','hammers'].every(id=>!!guideMap[id]);if(altered)renderGuides()}catch(_){}finally{if(token===seq)guideBusy=false}
 }

 function renderAtlas(){
  if(!atlasWrap?.isConnected||!data)return;atlasWrap.replaceChildren();
  if(!extraLoaded||!atlasLoaded||data.tools.length!==73){atlasWrap.hidden=true;return}
  const ui=data.locale.ui;atlasWrap.hidden=false;
  const d=el('details','sl-wb-atlas'),h=el('summary','','🖼 '+ui.atlas),body=el('div','sl-wb-atlas-content'),grid=el('div','sl-wb-sheets');d.open=atlasOpen;body.append(el('p','',ui.atlasintro),grid);d.append(h,body);atlasWrap.append(d);d.addEventListener('toggle',()=>{if(d.isConnected){atlasOpen=d.open;if(d.open)for(const id of sheetOpened)loadFigure(id)}});
  for(const row of atlasMeta){const s=el('details','sl-wb-sheet'),range='#'+row.numbers[0]+'–#'+row.numbers.at(-1),sh=el('summary','',range),inside=el('div','sl-wb-sheet-body'),figure=makeFigure(row.id,ui.atlas+' · '+range),legend=el('ul','sl-wb-sheet-legend');s.open=sheetOpened.has(row.id);s.dataset.sheet=row.id;
   for(const number of row.numbers){const t=data.tools[number-1],name=data.locale.tools[t.id][0],li=el('li'),button=el('button'),num=el('span','sl-wb-number','#'+number),label=el('span','',name);button.type='button';button.setAttribute('aria-label','#'+number+' · '+name);button.append(num,label);button.onclick=()=>{if(atlasJump)atlasJump(number)};li.append(button);legend.append(li)}
   inside.append(figure,legend);s.append(sh,inside);grid.append(s);s.addEventListener('toggle',()=>{if(!s.isConnected)return;if(s.open){sheetOpened.add(row.id);loadFigure(row.id)}else sheetOpened.delete(row.id)});if(s.open&&d.open)loadFigure(row.id)
  }
 }
 async function loadAtlas(k){
   if(!data||!extraLoaded||atlasLoaded||atlasBusy||dead||!allowed||!active())return;atlasBusy=true;const token=seq;
   try{await ownSession();if(token!==seq||dead||!allowed)return;const r=await client.from('sl_jewelry_workshop_numbered_art').select('id,numbers').order('id',{ascending:true});if(token!==seq||dead||!allowed||r.error||!validAtlas(r.data))return;atlasMeta=r.data;atlasLoaded=true;renderAtlas()}catch(_){}finally{if(token===seq)atlasBusy=false}
 }
 async function loadMore(k){
   if(!data||extraLoaded||extraBusy||dead||!allowed||!active())return;extraBusy=true;const token=seq;
   try{await ownSession();if(token!==seq||dead||!allowed)return;const r=await client.from('sl_jewelry_workshop_checklist_more').select('tools,locale:locales->'+k).eq('id',1).maybeSingle();if(token!==seq||dead||!allowed||r.error||!validMore(r.data))return;data={tools:[...data.tools,...r.data.tools],locale:{ui:{...data.locale.ui,...r.data.locale.ui},tools:{...data.locale.tools,...r.data.locale.tools}}};extraLoaded=true;render();loadAtlas(k)}catch(_){}finally{if(token===seq)extraBusy=false}
 }
 function render(){
  if(!data)return;toolPhotoObserver?.disconnect();toolPhotoObserver=null;const ui=data.locale.ui;readMarks();const ids=new Set([...data.tools.map(r=>r.id),...moreIds]);marks=new Set([...marks].filter(x=>ids.has(x)));const numberById=new Map(data.tools.map((r,i)=>[r.id,i+1]));summary.textContent='🛠 '+ui.title;status.textContent='';retry.hidden=true;content.replaceChildren();figures.clear();
  const intro=el('p','',ui.intro),safety=el('p','sl-wb-safety','⚠ '+ui.safety);
  const progressBox=el('div','sl-wb-progress'),progressLabel=el('strong'),bar=el('progress'),saved=el('p','',ui.saved),saveStatus=el('p');bar.max=data.tools.length;bar.setAttribute('aria-label',ui.progress);saveStatus.setAttribute('role','status');saveStatus.setAttribute('aria-live','polite');saved.hidden=!storageAvailable;progressBox.append(progressLabel,bar,saved,saveStatus);
  guideWrap=el('div','sl-wb-guide-wrap');guideWrap.hidden=true;atlasWrap=el('div');atlasWrap.hidden=true;
  const controls=el('div','sl-wb-controls'),search=el('input'),stateSelect=el('select'),prioritySelect=el('select');search.type='search';search.placeholder=ui.search;search.value=query;search.setAttribute('aria-label',ui.search);
  for(const [k,label] of [['all',ui.all],['remaining',ui.remaining],['purchased',ui.purchased]]){const o=el('option','',label);o.value=k;stateSelect.append(o)}stateSelect.value=stateFilter;stateSelect.setAttribute('aria-label',ui.progress);
  for(const k of ['all',...priorities]){const o=el('option','',k==='all'?ui.all:ui[k]);o.value=k;prioritySelect.append(o)}prioritySelect.value=priorityFilter;prioritySelect.setAttribute('aria-label',ui.all);controls.append(search,stateSelect,prioritySelect);
  const empty=el('p','',ui.noresults);empty.hidden=true;const groupWrap=el('div');content.append(intro,safety,progressBox,atlasWrap,guideWrap,controls,empty,groupWrap);
  const entries=new Map(),blocks=new Map(),photoJobs=new WeakMap(),photoToken=seq;
  async function loadToolPhoto(photo){
   const job=photoJobs.get(photo);if(!job||job.busy||photo.dataset.ready==='true'||!allowed||dead||!active()||!photo.isConnected||photoToken!==seq)return;
   job.busy=true;try{const src=await getArt(job.id);if(!src||!allowed||dead||!active()||!photo.isConnected||photoToken!==seq)return;
    photo.style.backgroundImage='url("'+src+'")';photo.dataset.ready='true';toolPhotoObserver?.unobserve(photo);
   }catch(_){}finally{job.busy=false}
  }
  if(typeof IntersectionObserver==='function'){toolPhotoObserver=new IntersectionObserver(records=>{for(const record of records)if(record.isIntersecting)loadToolPhoto(record.target)},{rootMargin:'140px',threshold:0.01})}
  function visibleGroupPhotos(group){
   if(toolPhotoObserver||!active())return;for(const e of entries.values())if(e.row.group===group&&!e.item.hidden&&blocks.get(group)?.d.open)loadToolPhoto(e.photo)
  }
  for(const g of groups){const d=el('details','sl-wb-group');d.dataset.group=g;d.open=opened.has(g);const h=el('summary'),label=el('span','',icons[g]+' '+ui[g]),count=el('span','sl-wb-group-count');h.append(label,count);const inner=el('div','sl-wb-group-content'),grid=el('div','sl-wb-tools');if(g==='pliers')inner.append(el('p','sl-wb-safety',ui.pliersnote),makeFigure('pliers',ui.pliers,[...['roundpliers','flatpliers','chainpliers','bentpliers','nylonpliers'].map(id=>data.locale.tools[id][0]),ui.pliersnote]));if(g==='essential')inner.append(makeFigure('vises',ui.essential));inner.append(grid);d.append(h,inner);groupWrap.append(d);blocks.set(g,{d,count,grid});
   for(const row of data.tools.filter(r=>r.group===g)){
    const [name,purpose]=data.locale.tools[row.id],number=numberById.get(row.id),item=el('label','sl-wb-item'),check=el('input'),text=el('div'),badge=el('span','sl-wb-priority',ui[row.priority]),strong=el('strong'),num=el('span','sl-wb-number','#'+number);strong.append(num,el('span','',name));item.dataset.id=row.id;item.dataset.number=String(number);item.dataset.priority=row.priority;check.type='checkbox';const photo=el('span','sl-wb-tool-photo');photo.setAttribute('role','img');photo.setAttribute('aria-label',name+' · '+ui.illustration);const sheet=atlasSheets.find(([,first,last])=>number>=first&&number<=last);if(sheet){const [id,first]=sheet,index=number-first;photo.style.backgroundPosition=(index%3)*50+'% '+Math.floor(index/3)*50+'%';photoJobs.set(photo,{id,busy:false})}text.append(strong,photo,el('p','',purpose),badge);item.append(check,text);grid.append(item);if(sheet)toolPhotoObserver?.observe(photo);const entry={row,item,check,name,number,photo,search:normalize([name,purpose,ui[g],ui[row.priority],String(number)].join(' '))};entries.set(row.id,entry);
    check.addEventListener('change',()=>{if(!allowed||dead||!active())return;if(check.checked)marks.add(row.id);else marks.delete(row.id);const ok=saveMarks();saved.hidden=!ok;saveStatus.textContent=ok?'':transient[Lang()][1];updateMarks();filter()})
   }
   d.addEventListener('toggle',()=>{if(!d.isConnected)return;if(d.open){opened.add(g);if(g==='pliers')loadFigure('pliers');if(g==='essential')loadFigure('vises');visibleGroupPhotos(g)}else opened.delete(g)})
  }
  /* Reference metadata retained; not repeated below the checklist. */
  function updateMarks(){for(const e of entries.values()){const checked=marks.has(e.row.id);e.check.checked=checked;e.item.dataset.checked=String(checked);e.check.setAttribute('aria-label',(checked?ui.unmark:ui.mark)+' · #'+e.number+' '+e.name)}const count=[...entries.values()].filter(e=>marks.has(e.row.id)).length;progressLabel.textContent=ui.progress+' · '+count+' / '+data.tools.length;bar.value=count}
  function filter(){const terms=normalize(query).split(' ').filter(Boolean);let total=0;for(const [g,b] of blocks){let visible=0,groupTotal=0;for(const e of entries.values()){if(e.row.group!==g)continue;groupTotal++;const checked=marks.has(e.row.id),show=(stateFilter==='all'||(stateFilter==='remaining'?!checked:checked))&&(priorityFilter==='all'||priorityFilter===e.row.priority)&&terms.every(t=>/^#\d+$/.test(t)?e.number===Number(t.slice(1)):e.search.includes(t));e.item.hidden=!show;if(show)visible++}b.count.textContent=visible+' / '+groupTotal;b.d.hidden=visible===0;if(visible&&(terms.length||stateFilter!=='all'||priorityFilter!=='all'))b.d.open=true;total+=visible;visibleGroupPhotos(g)}empty.hidden=total>0}
  search.addEventListener('input',()=>{query=search.value;filter()});stateSelect.addEventListener('change',()=>{stateFilter=stateSelect.value;filter()});prioritySelect.addEventListener('change',()=>{priorityFilter=prioritySelect.value;filter()});atlasJump=number=>{const target=[...entries.values()].find(e=>e.number===Number(number));if(!target)return;query='#'+number;stateFilter=priorityFilter='all';search.value=query;stateSelect.value=prioritySelect.value='all';filter();const d=blocks.get(target.row.group)?.d;if(d)d.open=true;target.item.classList.add('sl-wb-highlight');target.item.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(()=>target.item.classList.remove('sl-wb-highlight'),2000)};updateMarks();filter();renderGuides();renderAtlas();if(opened.has('essential'))loadFigure('vises');if(opened.has('pliers'))loadFigure('pliers')
 }
 async function sync(next,force=false){
  if(dead)return;if(!(next?.admin||next?.access?.includes('jewelry'))){hide();return}
  allowed=true;lastState=next;if(!active()){root.hidden=true;closeZoom();return}
  const wasHidden=root.hidden;root.hidden=false;if(wasHidden)root.open=true;const k=Lang(),t=transient[k];if(!force&&kNow===k&&(data||busy)){if(data){loadGuides(k);loadMore(k);loadAtlas(k);if(opened.has('pliers'))loadFigure('pliers');if(opened.has('essential'))loadFigure('vises')}return}
  closeZoom();kNow=k;data=null;guideMap={};guideLoaded=guideBusy=extraLoaded=extraBusy=atlasLoaded=atlasBusy=false;atlasMeta=[];atlasWrap=null;atlasJump=null;busy=true;const token=++seq;artPending.clear();figures.clear();toolPhotoObserver?.disconnect();toolPhotoObserver=null;content.replaceChildren();status.textContent=t[0];retry.textContent=t[2];retry.hidden=true;
  try{await ownSession();if(token!==seq||dead||!allowed)return;const r=await client.from('sl_jewelry_workshop_checklist').select('tools,locale:locales->'+k).eq('id',1).maybeSingle();if(token!==seq||dead||!allowed)return;if(r.error||!valid(r.data))throw Error('Checklist unavailable');data=r.data;render();loadGuides(k);loadMore(k)}
  catch(_){if(token===seq&&!dead&&allowed){status.textContent=t[1];retry.hidden=false}}
  finally{if(token===seq)busy=false}
 }
 retry.onclick=()=>sync(lastState,true);const navigate=()=>{if(lastState&&allowed)sync(lastState)};window.addEventListener('hashchange',navigate);
 const observer=new MutationObserver(navigate);observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 instance={sync,hide,destroy(){dead=true;hide();window.removeEventListener('hashchange',navigate);observer.disconnect();root.remove();css.remove()}};sync(state)
}
window.SLJewelryWorkshopBuying={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();


