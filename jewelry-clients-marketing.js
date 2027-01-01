/* Protected client relations and jewelry marketing. No outreach, no data collection. */
(()=>{'use strict';
const REFERENCE={"en":"Reference","uk":"Довідка","ru":"Справка","ka":"ცნობარი","ar":"مرجع","hy":"Տեղեկանք","pl":"Materiały pomocnicze","ro":"Referințe","de":"Hinweise","fr":"Références","es":"Consulta","it":"Riferimenti","pt":"Referência","nl":"Naslag","sv":"Referens","no":"Referanse","da":"Reference","fi":"Viite","cs":"Odkazy","sk":"Odkazy","hu":"Hivatkozások","bg":"Справка","el":"Αναφορές","tr":"Başvuru","he":"עיון","fa":"راهنما","az":"Məlumat","kk":"Анықтама","zh":"参考","ja":"参考","ko":"참고","hi":"संदर्भ","bn":"তথ্যসূত্র","ur":"حوالہ","id":"Referensi","vi":"Tham khảo","th":"ข้อมูลอ้างอิง","fil":"Sanggunian","sw":"Marejeleo","sr":"Референце","et":"Viited","hr":"Reference","lt":"Nuorodos","lv":"Atsauces","ms":"Rujukan","sl":"Viri"};
const transient={"en":["Loading…","Could not load. Try again.","Retry"],"ar":["جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة"],"az":["Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et"],"bg":["Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново"],"cs":["Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu"],"da":["Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen"],"de":["Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen"],"el":["Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη"],"es":["Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar"],"et":["Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti"],"fi":["Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen"],"fr":["Chargement…","Impossible de charger. Réessayez.","Réessayer"],"hi":["लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास"],"hr":["Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno"],"hu":["Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás"],"hy":["Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել"],"id":["Memuat…","Gagal memuat. Coba lagi.","Coba lagi"],"it":["Caricamento…","Caricamento non riuscito. Riprova.","Riprova"],"ja":["読み込み中…","読み込めませんでした。再試行してください。","再試行"],"ka":["იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა"],"kk":["Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру"],"ko":["불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도"],"lt":["Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą"],"lv":["Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz"],"ms":["Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi"],"nl":["Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen"],"no":["Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen"],"pl":["Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie"],"pt":["A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente"],"ro":["Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă"],"ru":["Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить"],"sk":["Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova"],"sl":["Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova"],"sr":["Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo"],"sv":["Laddar…","Laddningen misslyckades. Försök igen.","Försök igen"],"th":["กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง"],"tr":["Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene"],"uk":["Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити"],"vi":["Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại"],"zh":["加载中…","加载失败，请重试。","重试"]},fields=["title","subtitle","illustration","intro","back","cards","loading","unavailable"],cardIds=["lead","request","first-touch","cold-contact","second-touch","consultation","quote","order","aftercare","channels","social","advertising"];
const style=`
#sl-jewelry-clients-marketing{box-sizing:border-box;min-width:0;margin:14px 0 20px;padding:0;border:1px solid #c7a268aa;border-radius:15px;background:linear-gradient(145deg,#332834b8,#17141ecb);color:#eee2ca;text-align:start;overflow:hidden;backdrop-filter:blur(9px)}
#sl-jewelry-clients-marketing[hidden],#sl-jewelry-clients-marketing-tile[hidden],#sl-jewelry-clients-marketing [hidden]{display:none!important}
#sl-jewelry-clients-marketing>summary{display:flex;align-items:center;gap:10px;list-style:none;min-height:48px;padding:12px 14px;color:#f5d18b;font:700 clamp(15px,2vw,21px)/1.4 system-ui,sans-serif;cursor:pointer}
#sl-jewelry-clients-marketing>summary::-webkit-details-marker,#sl-jewelry-clients-marketing details>summary::-webkit-details-marker{display:none}
#sl-jewelry-clients-marketing>summary::after,#sl-jewelry-clients-marketing .sl-jcm-card>summary::after{content:'+';display:grid;place-items:center;flex:0 0 26px;width:26px;height:26px;margin-inline-start:auto;border:1px solid #c7a268;border-radius:50%;font-size:19px}
#sl-jewelry-clients-marketing[open]>summary::after,#sl-jewelry-clients-marketing .sl-jcm-card[open]>summary::after{content:'−'}
#sl-jewelry-clients-marketing .sl-jcm-body{min-width:0;padding:12px;border-top:1px solid #c7a26844}
#sl-jewelry-clients-marketing p{font:450 14px/1.6 system-ui,sans-serif;color:#eee2ca;margin:8px 0;overflow-wrap:anywhere;white-space:normal}
#sl-jewelry-clients-marketing .sl-jcm-back{display:inline-block;color:#f5d18b;margin:4px 0;text-decoration:underline}
#sl-jewelry-clients-marketing h3{font:700 17px/1.4 system-ui,sans-serif;color:#f4d18b;margin:8px 0}
#sl-jewelry-clients-marketing .sl-jcm-cards{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
#sl-jewelry-clients-marketing .sl-jcm-card{min-width:0;box-sizing:border-box;margin:0;border:1px solid #c7a26888;border-radius:12px;overflow:hidden;background:linear-gradient(145deg,#362b37b0,#18151fc5)}
#sl-jewelry-clients-marketing .sl-jcm-card[open]{grid-column:1/-1}
#sl-jewelry-clients-marketing .sl-jcm-card>summary{display:grid;grid-template-columns:1fr 26px;align-items:center;gap:6px;list-style:none;cursor:pointer;padding:10px;color:#f3d18a;font:700 15px/1.4 system-ui,sans-serif}
#sl-jewelry-clients-marketing .sl-jcm-card>summary>span{grid-column:1;grid-row:1}#sl-jewelry-clients-marketing .sl-jcm-card>summary::after{grid-column:2;grid-row:1}#sl-jewelry-clients-marketing .sl-jcm-card .sl-jcm-cover{grid-column:1/-1;grid-row:2;margin:0;border:1px solid #b8975755;border-radius:9px;background:#1a1621;overflow:hidden}
#sl-jewelry-clients-marketing .sl-jcm-cover img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:contain}
#sl-jewelry-clients-marketing .sl-jcm-cover .sl-jcm-placeholder{display:grid;place-items:center;aspect-ratio:3/2;color:#d8af5d;font-size:29px}
#sl-jewelry-clients-marketing .sl-jcm-cover figcaption{color:#d6c19c;font:500 11px/1.4 system-ui,sans-serif;padding:4px 8px;text-align:center}
#sl-jewelry-clients-marketing .sl-jcm-card[open] .sl-jcm-cover{max-width:700px;width:100%;justify-self:center}
#sl-jewelry-clients-marketing .sl-jcm-card-body{border-top:1px solid #b8975744;padding:10px 13px 13px}
#sl-jewelry-clients-marketing .sl-jcm-card-body p{font-size:15px}
#sl-jewelry-clients-marketing :is(button,input,select,summary,a):focus-visible{outline:2px solid #ffe3a0;outline-offset:2px}
#sl-jewelry-clients-marketing .sl-jcm-source-links{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#sl-jewelry-clients-marketing .sl-jcm-credits{border-top:1px solid #b8975755;margin-top:14px;padding-top:10px;font-size:12px}#sl-jewelry-clients-marketing .sl-jcm-credits>summary{cursor:pointer;color:#d8c5a3;padding:6px 0}#sl-jewelry-clients-marketing .sl-jcm-source-links a{font-size:12px;color:#f0d39d;border:1px solid #b8975755;border-radius:7px;padding:7px 10px;text-decoration:none}
@media(min-width:1050px){#sl-jewelry-clients-marketing .sl-jcm-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1400px){#sl-jewelry-clients-marketing .sl-jcm-cards{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:410px){#sl-jewelry-clients-marketing .sl-jcm-cards{grid-template-columns:1fr}#sl-jewelry-clients-marketing .sl-jcm-body{padding:9px}}
`;
const el=(tag,cls='',txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const str=x=>typeof x==='string'&&x.trim().length>0;
const artOK=x=>typeof x==='string'&&x.length>=24&&x.length<=800000&&x.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(x);
function valid(locale){return locale&&fields.every(k=>str(locale.ui?.[k]))&&cardIds.every(id=>str(locale.cards?.[id]?.title)&&str(locale.cards?.[id]?.body))}
let instance;
function mount({client,state,uid,language='en'}){
 if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
 if(instance)instance.destroy();
 const catalog=document.querySelector('#jewelry-catalog');if(!catalog?.parentElement)return;
 const tile=el('a','jewelry-card');tile.id='sl-jewelry-clients-marketing-tile';tile.href='#clients-marketing';tile.hidden=true;const icon=el('span','symbol','🤝'),tileLabel=el('strong');icon.setAttribute('aria-hidden','true');tile.append(icon,tileLabel);catalog.append(tile);
 const root=el('details');root.id='sl-jewelry-clients-marketing';root.hidden=true;const summary=el('summary','','🤝'),body=el('div','sl-jcm-body'),status=el('p'),retry=el('button'),content=el('div');
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;body.append(status,retry,content);root.append(summary,body);catalog.after(root);
 const css=el('style');css.textContent=style;document.head.append(css);
 let allowed=false,dead=false,seq=0,lastState=null,kNow='',locale=null,sourceRefs=[],busy=false,io=null,placedHash=null;
 const cardOpen=new Set(),artCache=new Map(),pending=new Map(),cards=new Map();
 const Lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(transient,k)?k:'en'};
 const route=()=>!location.hash||['#catalog','#clients','#clients-marketing'].includes(location.hash);
 function place(){
  if(dead||!allowed)return;const h=location.hash,changed=placedHash!==h;placedHash=h;const cat=document.querySelector('#category-view');if(h==='#clients'&&cat){if(root.parentElement!==cat)cat.append(root)}else if(root.parentElement!==catalog.parentElement)catalog.after(root);root.hidden=!route();
  if(h==='#clients-marketing'){root.open=true;if(changed)setTimeout(()=>{if(allowed&&root.isConnected&&!root.hidden)root.scrollIntoView({block:'start',behavior:'smooth'})},0)}
  if(root.open&&!root.hidden)refreshArt()
 }
 function hide(){allowed=false;seq++;lastState=null;kNow='';locale=null;busy=false;placedHash=null;root.hidden=true;root.open=false;tile.hidden=true;tileLabel.textContent='';summary.textContent='🤝';content.replaceChildren();status.textContent='';retry.hidden=true;cardOpen.clear();artCache.clear();pending.clear();cards.clear();io?.disconnect();io=null}
 async function ownSession(){const {data:s,error}=await client.auth.getSession();if(error||s?.session?.user?.id!==uid||s.session.user.is_anonymous)throw Error('Access unavailable')}
 async function getArt(id){
  if(!allowed||dead)return null;if(artCache.has(id))return artCache.get(id);if(pending.has(id))return pending.get(id);
  const token=seq,p=(async()=>{await ownSession();if(token!==seq||dead||!allowed)return null;const r=await client.from('sl_jewelry_clients_marketing_art').select('art_webp_base64').eq('id',id).maybeSingle();if(token!==seq||dead||!allowed||r.error||!artOK(r.data?.art_webp_base64))return null;const src='data:image/webp;base64,'+r.data.art_webp_base64;artCache.set(id,src);return src})().finally(()=>{if(pending.get(id)===p)pending.delete(id)});pending.set(id,p);return p
 }
 async function loadCard(rec){if(dead||!allowed||root.hidden||!root.open||rec.loading||rec.ready||!rec.detail.isConnected)return;rec.loading=true;const token=seq;try{const src=await getArt(rec.id);if(!src||token!==seq||dead||!allowed||!rec.detail.isConnected||cards.get(rec.id)!==rec)return;const img=el('img');img.alt=locale.cards[rec.id].title+' · '+locale.ui.illustration;img.src=src;img.loading='lazy';img.decoding='async';rec.placeholder.replaceWith(img);rec.ready=true;io?.unobserve(rec.detail)}catch(_){}finally{rec.loading=false}}
 function refreshArt(){if(!root.open||root.hidden)return;if(io){for(const c of cards.values())if(!c.ready)io.observe(c.detail)}else for(const c of cards.values())loadCard(c)}
 function render(){
  if(!locale)return;const ui=locale.ui;summary.textContent='🤝 '+ui.title;tileLabel.textContent=ui.title;tile.hidden=false;root.hidden=!route();status.textContent='';retry.hidden=true;content.replaceChildren();cards.clear();io?.disconnect();io=null;
  if(typeof IntersectionObserver==='function')io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){const c=cards.get(e.target.dataset.clientsMarketing);if(c)loadCard(c)}},{rootMargin:'160px'});
  const intro=el('p','',ui.intro),subtitle=el('p','sl-jcm-subtitle',ui.subtitle+' · '+ui.cards),grid=el('div','sl-jcm-cards');const back=el('a','sl-jcm-back','← '+ui.back);back.href='#catalog';content.append(back,subtitle,intro,grid);
  for(const id of cardIds){const c=locale.cards[id],detail=el('details','sl-jcm-card');detail.dataset.clientsMarketing=id;
    const header=el('summary'),figure=el('figure','sl-jcm-cover'),placeholder=el('div','sl-jcm-placeholder','💎'),caption=el('figcaption','',ui.illustration);placeholder.setAttribute('aria-hidden','true');figure.append(placeholder,caption);header.append(el('span','',c.title),figure);const inside=el('div','sl-jcm-card-body');inside.append(el('p','',c.body));detail.append(header,inside);grid.append(detail);const rec={id,detail,placeholder,loading:false,ready:false};cards.set(id,rec);detail.addEventListener('toggle',()=>{if(!detail.isConnected)return;if(detail.open){cardOpen.add(id);loadCard(rec)}else cardOpen.delete(id)});detail.open=cardOpen.has(id)}
  if(sourceRefs.length){const refs=el('div','sl-jcm-source-links');for(const x of sourceRefs){try{const u=new URL(x.url);if(u.protocol!=='https:')continue;const a=el('a','',u.hostname.replace(/^www\./,'')+' ↗');a.href=u.href;a.title=typeof x.label==='string'?x.label:'';a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}catch(_){}}if(refs.childElementCount){const credits=el('details','sl-jcm-credits'),heading=el('summary','',REFERENCE[Lang()]||REFERENCE.en);credits.append(heading,refs);content.append(credits)}}
  refreshArt()
 }
 async function sync(next,force=false){
  if(dead)return;if(!(next?.admin||next?.access?.includes('jewelry'))){hide();return}
  allowed=true;lastState=next;place();const k=Lang(),t=transient[k];if(!force&&kNow===k&&(locale||busy))return;
  kNow=k;locale=null;busy=true;const token=++seq;pending.clear();io?.disconnect();io=null;cards.clear();tile.hidden=true;content.replaceChildren();status.textContent=t[0];retry.textContent=t[2];retry.hidden=true;root.hidden=!route();
  try{await ownSession();if(token!==seq||dead||!allowed)return;const r=await client.from('sl_jewelry_clients_marketing_reference').select('locale:locales->'+k+',source_urls').eq('id',1).maybeSingle();if(token!==seq||dead||!allowed)return;if(r.error||!valid(r.data?.locale))throw Error('Reference unavailable');locale=r.data.locale;sourceRefs=Array.isArray(r.data.source_urls)?r.data.source_urls:[];render();place()}catch(_){if(token===seq&&!dead&&allowed){status.textContent=t[1];retry.hidden=false}}finally{if(token===seq)busy=false}
 }
 tile.addEventListener('click',e=>{if(!allowed||!locale)return;e.preventDefault();if(location.hash!=='#clients-marketing')location.hash='clients-marketing';else root.scrollIntoView({block:'start',behavior:'smooth'});place();root.open=true;refreshArt()});
 retry.onclick=()=>sync(lastState,true);root.addEventListener('toggle',()=>{if(root.open)refreshArt()});window.addEventListener('hashchange',place);
 const observer=new MutationObserver(()=>{if(lastState&&allowed)sync(lastState)});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 instance={sync,hide,destroy(){dead=true;hide();window.removeEventListener('hashchange',place);observer.disconnect();tile.remove();root.remove();css.remove()}};sync(state)
}
window.SLJewelryClientsMarketing={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();

