/* Protected Jewelry Science: jewelry care. All lesson text and illustrations are loaded through RLS. */
(()=>{'use strict';
const STATUS={"en":["Loading…","Could not load. Try again.","Retry"],"ar":["جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة"],"az":["Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et"],"bg":["Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново"],"cs":["Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu"],"da":["Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen"],"de":["Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen"],"el":["Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη"],"es":["Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar"],"et":["Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti"],"fi":["Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen"],"fr":["Chargement…","Impossible de charger. Réessayez.","Réessayer"],"hi":["लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास"],"hr":["Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno"],"hu":["Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás"],"hy":["Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել"],"id":["Memuat…","Gagal memuat. Coba lagi.","Coba lagi"],"it":["Caricamento…","Caricamento non riuscito. Riprova.","Riprova"],"ja":["読み込み中…","読み込めませんでした。再試行してください。","再試行"],"ka":["იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა"],"kk":["Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру"],"ko":["불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도"],"lt":["Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą"],"lv":["Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz"],"ms":["Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi"],"nl":["Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen"],"no":["Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen"],"pl":["Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie"],"pt":["A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente"],"ro":["Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă"],"ru":["Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить"],"sk":["Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova"],"sl":["Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova"],"sr":["Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo"],"sv":["Laddar…","Laddningen misslyckades. Försök igen.","Försök igen"],"th":["กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง"],"tr":["Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene"],"uk":["Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити"],"vi":["Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại"],"zh":["加载中…","加载失败，请重试。","重试"]};
const IDS=["care-general","care-diamond","care-corundum","care-emerald","care-beryl","care-paraiba","care-spinel","care-opal","care-pearl","care-amber","care-turquoise","care-topaz"];
const SOURCES={"care-general":"https://www.gia.edu/gia-news-research-tips-caring-jewelry","care-diamond":"https://www.gia.edu/diamond-care-cleaning","care-corundum":"https://www.gia.edu/sapphire-care-cleaning","care-emerald":"https://www.gia.edu/emerald-care-cleaning","care-beryl":"https://www.gia.edu/aquamarine-care-cleaning","care-paraiba":"https://www.gia.edu/tourmaline-care-cleaning","care-spinel":"https://www.gia.edu/spinel-care-cleaning","care-opal":"https://www.gia.edu/opal-care-cleaning","care-pearl":"https://www.gia.edu/pearl-care-cleaning","care-amber":"https://www.gia.edu/amber-care-cleaning","care-turquoise":"https://www.gia.edu/turquoise-care-cleaning","care-topaz":"https://www.gia.edu/topaz-care-cleaning"};
const SOURCE_NAME="GIA",REFERENCE={"en":"Reference","uk":"Довідка","ru":"Справка","ka":"ცნობარი","ar":"مرجع","hy":"Տեղեկանք","pl":"Materiały pomocnicze","ro":"Referințe","de":"Hinweise","fr":"Références","es":"Consulta","it":"Riferimenti","pt":"Referência","nl":"Naslag","sv":"Referens","no":"Referanse","da":"Reference","fi":"Viite","cs":"Odkazy","sk":"Odkazy","hu":"Hivatkozások","bg":"Справка","el":"Αναφορές","tr":"Başvuru","he":"עיון","fa":"راهنما","az":"Məlumat","kk":"Анықтама","zh":"参考","ja":"参考","ko":"참고","hi":"संदर्भ","bn":"তথ্যসূত্র","ur":"حوالہ","id":"Referensi","vi":"Tham khảo","th":"ข้อมูลอ้างอิง","fil":"Sanggunian","sw":"Marejeleo","sr":"Референце","et":"Viited","hr":"Reference","lt":"Nuorodos","lv":"Atsauces","ms":"Rujukan","sl":"Viri"};
const el=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const text=x=>typeof x==='string'&&!!x.trim();
const css=`
.sl-jcare{box-sizing:border-box;border:1px solid #c7a26899;border-radius:16px;background:linear-gradient(145deg,#2a2028c7,#17151dce);margin:12px 0;color:#eee2c7;min-width:0;text-align:start;overflow:hidden;scroll-margin-top:12px}
.sl-jcare[hidden],.sl-jcare [hidden],.sl-jcare-tile[hidden]{display:none!important}
.sl-jcare>summary{list-style:none;display:flex;align-items:center;gap:10px;padding:14px;color:#f5d18b;cursor:pointer;font:700 clamp(16px,2vw,21px)/1.4 system-ui}
.sl-jcare>summary::-webkit-details-marker{display:none}
.sl-jcare>summary:after{content:'+';margin-inline-start:auto;border:1px solid #c7a268;border-radius:50%;width:29px;height:29px;display:grid;place-items:center;font-size:20px;flex:none}
.sl-jcare[open]>summary:after{content:'−'}
.sl-jcare-body{padding:16px;border-top:1px solid #c7a26855}
.sl-jcare-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:15px 0}
.sl-jcare-card{min-width:0;overflow:hidden;border:1px solid #c7a26888;border-radius:14px;background:linear-gradient(145deg,#35283acc,#1d1724e0);box-shadow:0 8px 17px #07050c55}
.sl-jcare-card img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:contain;background:#241d29}
.sl-jcare-figure{margin:0}
.sl-jcare-figure figcaption{font-size:11px;color:#e5c88d;padding:0 14px 7px}
.sl-jcare-card-text{padding:14px}
.sl-jcare-card h3{margin:0;padding:12px 14px 8px;font:700 18px/1.3 system-ui;color:#f6d38d}
.sl-jcare p{font:450 15px/1.65 system-ui;white-space:normal;overflow-wrap:anywhere;margin:0 0 10px;color:#eee2c7}
.sl-jcare-source{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:9px}.sl-jcare-credits{margin-top:14px;border-top:1px solid #c7a26855;padding-top:10px;font-size:12px}.sl-jcare-credits>summary{cursor:pointer;color:#d8c5a3;padding:6px 0}
.sl-jcare-source a{font-size:13px;color:#efd093;border:1px solid #c7a26877;padding:8px 11px;border-radius:9px;text-decoration:none}
.sl-jcare button{min-height:40px;border:1px solid #b89757;border-radius:10px;color:#f4d18d;background:#2e2431;padding:7px 12px;cursor:pointer}
.sl-jcare :is(summary,a,button):focus-visible{outline:2px solid #ffe3a0;outline-offset:2px}
@media(min-width:1200px){.sl-jcare-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:620px){.sl-jcare-grid{grid-template-columns:1fr}.sl-jcare-body{padding:10px}}
`;
let instance;
function mount({client,state,uid,language='en'}){
 if(!uid||!client||document.documentElement.dataset.courseUser!==uid)return;instance?.destroy();
 const catalog=document.querySelector('#jewelry-catalog');if(!catalog?.parentElement)return;
 const style=el('style');style.textContent=css;document.head.append(style);
 const tile=el('a','jewelry-card sl-jcare-tile'),icon=el('span','symbol','💎'),label=el('strong'),root=el('details','sl-jcare'),head=el('summary','','💎'),body=el('div','sl-jcare-body'),msg=el('p'),retry=el('button'),content=el('div');
 tile.href='#jewelry-care';tile.hidden=true;icon.setAttribute('aria-hidden','true');tile.append(icon,label);catalog.append(tile);
 root.id='sl-jewelry-care';root.hidden=true;msg.setAttribute('role','status');retry.type='button';retry.hidden=true;body.append(msg,retry,content);root.append(head,body);
 let allowed=false,dead=false,seq=0,busy=false,loaded=false,lastState=null,kNow='',lastRoute='',imageObserver=null,urls=[];
 const lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(STATUS,k)?k:'en'};
 const own=()=>document.documentElement.dataset.courseUser===uid;
 async function ownSession(){const {data:s,error}=await client.auth.getSession();if(error||s?.session?.user?.id!==uid||s.session.user.is_anonymous||!own())throw Error('Access unavailable')}
 function active(t){return !dead&&allowed&&own()&&t===seq}
 function clearArt(){imageObserver?.disconnect();imageObserver=null;urls.forEach(u=>URL.revokeObjectURL(u));urls=[]}
 function place(){
  if(dead||!allowed||!own())return;const route=location.hash,moved=lastRoute!==route;lastRoute=route;
  if(!root.isConnected)catalog.after(root);
  root.hidden=!!route&&route!=='#catalog'&&route!=='#jewelry-care';
  if(route==='#jewelry-care'){root.open=true;if(moved)setTimeout(()=>{if(allowed&&!root.hidden&&root.isConnected&&own())root.scrollIntoView({block:'start',behavior:'smooth'})},0)}
 }
 function hide(){allowed=busy=loaded=false;++seq;lastState=null;kNow='';lastRoute='';clearArt();tile.hidden=true;root.hidden=true;root.open=false;content.replaceChildren();label.textContent='';head.textContent='';msg.textContent='';retry.hidden=true;root.remove()}
 function valid(rows){
  return Array.isArray(rows)&&rows.length===IDS.length+1&&rows[0].id==='_ui'&&['title','subtitle','intro','illustration','back','cards','loading','unavailable'].every(k=>text(rows[0].pack?.[k]))&&IDS.every((id,i)=>rows[i+1]?.id===id&&text(rows[i+1].pack?.title)&&text(rows[i+1].pack?.body))
 }
 function decode(value){if(typeof value!=='string'||!value||value.length>2000000||!/^[A-Za-z0-9+/]+={0,2}$/.test(value))return null;const raw=atob(value);if(raw.slice(0,4)!=='RIFF'||raw.slice(8,12)!=='WEBP')return null;const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));return URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))}
 async function getImage(node,id,token){
  try{await ownSession();if(!active(token))return;const res=await client.from('sl_jewelry_care_art').select('id,art_webp_base64').eq('id',id).maybeSingle();if(!active(token)||res.error||res.data?.id!==id||!node.isConnected)return;const url=decode(res.data.art_webp_base64);if(!url)return;urls.push(url);node.src=url;node.closest('figure').hidden=false}catch(_){}
 }
 function render(rows,k,token){
  const ui=rows[0].pack;label.textContent=ui.title;head.textContent='💎 '+ui.title;tile.hidden=false;msg.textContent='';retry.hidden=true;content.replaceChildren();content.dir=k==='ar'?'rtl':'ltr';const back=el('button','',ui.back);back.type='button';back.onclick=()=>{location.hash='#catalog';root.open=false;catalog.scrollIntoView({block:'start',behavior:'smooth'})};content.append(back,el('h3','',ui.subtitle),el('p','',ui.intro),el('p','',ui.cards));
  const grid=el('div','sl-jcare-grid');content.append(grid);
  const images=[],credits=el('details','sl-jcare-credits'),links=el('div','sl-jcare-source');credits.append(el('summary','',(REFERENCE[k]||REFERENCE.en)+' · GIA'),links);
  for(const row of rows.slice(1)){
   const article=el('article','sl-jcare-card'),figure=el('figure','sl-jcare-figure'),img=el('img'),caption=el('figcaption','',ui.illustration),copy=el('div','sl-jcare-card-text');
   img.alt=row.pack.title+' — '+ui.illustration;img.loading='lazy';img.decoding='async';figure.hidden=true;figure.append(caption,img);copy.append(el('p','',row.pack.body));const source=SOURCES[row.id];if(source){const a=el('a','',row.pack.title+' · '+SOURCE_NAME+' ↗');a.href=source;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',SOURCE_NAME+' · '+row.pack.title);links.append(a)}article.append(el('h3','',row.pack.title),figure,copy);grid.append(article);images.push({article,img,id:row.id});
  }
  if(links.childElementCount)content.append(credits);
  if('IntersectionObserver' in window){const map=new Map(images.map(x=>[x.article,x]));imageObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){const x=map.get(e.target);imageObserver?.unobserve(e.target);if(x)getImage(x.img,x.id,token)}},{rootMargin:'180px'});images.forEach(x=>imageObserver.observe(x.article))}else images.forEach(x=>getImage(x.img,x.id,token));
 }
 async function sync(st,force=false){if(dead)return;if(!own()||!(st?.admin||st?.access?.includes('jewelry'))){hide();return}allowed=true;lastState=st;place();const k=lang(),t=STATUS[k];if(!force&&k===kNow&&(loaded||busy))return;kNow=k;loaded=false;busy=true;const token=++seq;clearArt();content.replaceChildren();tile.hidden=true;msg.textContent=t[0];retry.textContent=t[2];retry.hidden=true;
  try{await ownSession();if(!active(token))return;const r=await client.from('sl_jewelry_care_reference').select('locale:locales->'+k).eq('id',1).maybeSingle();if(!active(token))return;const p=r.data?.locale;const rows=[{id:'_ui',pack:p?.ui},...IDS.map(id=>({id,pack:p?.cards?.[id]}))];if(r.error||!valid(rows))throw Error('Care reference unavailable');render(rows,k,token);loaded=true;place()}catch(_){if(active(token)){msg.textContent=t[1];retry.hidden=false}}finally{if(token===seq)busy=false}
 }
 tile.addEventListener('click',e=>{if(!allowed||!loaded)return;e.preventDefault();if(location.hash!==tile.hash)location.hash=tile.hash;place();root.open=true;root.scrollIntoView({block:'start',behavior:'smooth'})});
 retry.onclick=()=>sync(lastState,true);
 const observer=new MutationObserver(()=>{if(!own()){hide();return}if(allowed&&lastState)sync(lastState)});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-course-user']});
 window.addEventListener('hashchange',place);
 instance={sync,hide,destroy(){dead=true;hide();observer.disconnect();window.removeEventListener('hashchange',place);tile.remove();style.remove()}};
 sync(state);
}
window.SLJewelryCare={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();
