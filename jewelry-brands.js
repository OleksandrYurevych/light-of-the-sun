/* Protected Jewelry Science brand histories; localized lesson content and art remain under course RLS. */
(()=>{'use strict';
const transient={"en":["Loading…","Could not load. Try again.","Retry"],"ar":["جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة"],"az":["Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et"],"bg":["Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново"],"cs":["Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu"],"da":["Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen"],"de":["Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen"],"el":["Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη"],"es":["Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar"],"et":["Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti"],"fi":["Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen"],"fr":["Chargement…","Impossible de charger. Réessayez.","Réessayer"],"hi":["लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास"],"hr":["Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno"],"hu":["Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás"],"hy":["Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել"],"id":["Memuat…","Gagal memuat. Coba lagi.","Coba lagi"],"it":["Caricamento…","Caricamento non riuscito. Riprova.","Riprova"],"ja":["読み込み中…","読み込めませんでした。再試行してください。","再試行"],"ka":["იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა"],"kk":["Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру"],"ko":["불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도"],"lt":["Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą"],"lv":["Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz"],"ms":["Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi"],"nl":["Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen"],"no":["Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen"],"pl":["Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie"],"pt":["A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente"],"ro":["Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă"],"ru":["Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить"],"sk":["Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova"],"sl":["Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova"],"sr":["Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo"],"sv":["Laddar…","Laddningen misslyckades. Försök igen.","Försök igen"],"th":["กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง"],"tr":["Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene"],"uk":["Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити"],"vi":["Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại"],"zh":["加载中…","加载失败，请重试。","重试"]};
const ids=['cartier','tiffany','bulgari','vancleef','faberge','boucheron','chaumet','chopard','mikimoto','harrywinston','jacob','graff'];
const extraId='zolotiyvik';
const expansionIds=["damiani","pomellato","buccellati","dodo","fred","repossi","messika","garrard","asprey","stephenwebster","davidyurman","ippolita","freywille","pandora","carrera"];
const fields=['title','intro','search','founder','founded','origin','signature','read','website','stores','sources','illustration','noresults'];
const style=`
#sl-jewelry-brands{box-sizing:border-box;grid-column:1/-1;margin:14px 0 20px;padding:0;border:1px solid #c7a26899;border-radius:15px;background:linear-gradient(145deg,#2a2028d9,#17151de4);color:#eee2c7;text-align:start;min-width:0;overflow:hidden}
#sl-jewelry-brands[hidden],#sl-jewelry-brand-tile[hidden],#sl-jewelry-brands [hidden]{display:none!important}
#sl-jewelry-brands>summary{list-style:none;display:flex;align-items:center;gap:10px;cursor:pointer;min-height:48px;padding:12px 14px;color:#f5d18b;font:700 clamp(15px,2vw,20px)/1.4 system-ui,sans-serif;text-align:start}
#sl-jewelry-brands>summary::-webkit-details-marker{display:none}
#sl-jewelry-brands>summary::after{content:'+';display:grid;place-items:center;flex:0 0 26px;width:26px;height:26px;margin-inline-start:auto;border:1px solid #c7a268;border-radius:50%;font-size:20px}
#sl-jewelry-brands[open]>summary::after{content:'−'}
#sl-jewelry-brands .sl-jb-body{padding:12px;min-width:0;border-top:1px solid #c7a26844}
#sl-jewelry-brands p{font:450 14px/1.6 system-ui,sans-serif;margin:8px 0;color:#ecdec3;white-space:normal;overflow-wrap:anywhere}
#sl-jewelry-brands input{box-sizing:border-box;width:min(100%,520px);min-height:44px;margin:8px 0 5px;border:1px solid #b89757;border-radius:12px;background:#201a28;color:#f4e4c5;padding:8px 12px;font:500 16px/1.3 system-ui,sans-serif}
#sl-jewelry-brands .sl-jb-count{text-align:end;color:#ecd098;font-size:13px}
#sl-jewelry-brands .sl-jb-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start}
#sl-jewelry-brands .sl-jb-card{box-sizing:border-box;min-width:0;margin:0;border:1px solid #c6a3639c;border-radius:14px;background:linear-gradient(145deg,rgba(44,32,44,.66),rgba(20,16,29,.8));box-shadow:0 5px 16px #08060c60;overflow:hidden}
#sl-jewelry-brands .sl-jb-card[open]{grid-column:1/-1}
#sl-jewelry-brands .sl-jb-card>summary{list-style:none;cursor:pointer;display:block;padding:10px;min-width:0}
#sl-jewelry-brands .sl-jb-card>summary::-webkit-details-marker{display:none}
#sl-jewelry-brands .sl-jb-card .sl-jb-name{display:flex;align-items:center;gap:8px;justify-content:space-between;color:#f2d390;font:700 clamp(14px,1.7vw,18px)/1.35 system-ui,sans-serif;overflow-wrap:anywhere}
#sl-jewelry-brands .sl-jb-year{color:#eed39b;white-space:nowrap;font:600 12px/1.4 system-ui,sans-serif}
#sl-jewelry-brands .sl-jb-photo{margin:8px 0 6px;min-width:0;overflow:hidden;display:block;border:1px solid #c6a36355;border-radius:10px;background:#17131c}
#sl-jewelry-brands .sl-jb-photo img{width:100%;height:auto;aspect-ratio:3/2;object-fit:contain;display:block;background:#19141c}
#sl-jewelry-brands .sl-jb-photo .sl-jb-img-placeholder{display:grid;place-items:center;width:100%;aspect-ratio:3/2;color:#d9b56d;font-size:30px}
#sl-jewelry-brands .sl-jb-photo figcaption{padding:5px 8px;color:#d2c0a0;font:500 10px/1.4 system-ui,sans-serif;text-align:center;overflow-wrap:anywhere}
#sl-jewelry-brands .sl-jb-card[open] .sl-jb-photo{max-width:620px;margin-inline:auto}
#sl-jewelry-brands .sl-jb-origin{color:#d8c5a4;font:500 13px/1.4 system-ui,sans-serif;margin:5px 0;overflow-wrap:anywhere}
#sl-jewelry-brands .sl-jb-read{display:flex;justify-content:space-between;align-items:center;color:#f4d394;font:650 13px/1.4 system-ui,sans-serif;border-top:1px solid #c6a36344;padding-top:7px;margin-top:8px}
#sl-jewelry-brands .sl-jb-read::after{content:'+';display:grid;place-items:center;flex:0 0 22px;width:22px;height:22px;border:1px solid #c6a363;border-radius:50%;font-size:16px}
#sl-jewelry-brands .sl-jb-card[open] .sl-jb-read::after{content:'−'}
#sl-jewelry-brands .sl-jb-detail{min-width:0;padding:10px 13px 16px;border-top:1px solid #c6a36344}
#sl-jewelry-brands dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px;margin:0 0 12px;padding:10px;border:1px solid #c6a36355;border-radius:10px;background:#2e253378}
#sl-jewelry-brands .sl-jb-signature{grid-column:1/-1}
#sl-jewelry-brands dt{font:650 12px/1.4 system-ui,sans-serif;color:#f3d08d}
#sl-jewelry-brands dd{margin:3px 0 0;color:#eee2c7;font:500 14px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
#sl-jewelry-brands .sl-jb-story{display:grid;gap:8px}
#sl-jewelry-brands .sl-jb-story p{margin:0;min-width:0;font-size:15px}
#sl-jewelry-brands .sl-jb-buttons{display:flex;flex-wrap:wrap;gap:8px;margin:15px 0 10px}
#sl-jewelry-brands .sl-jb-buttons a{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;flex:1 1 170px;min-height:42px;min-width:0;padding:7px 10px;border:1px solid #d3ae6a;border-radius:10px;background:#312333;color:#f6d797;text-decoration:none;font:650 13px/1.4 system-ui,sans-serif;text-align:center;overflow-wrap:anywhere}
#sl-jewelry-brands h3{font:700 15px/1.4 system-ui,sans-serif;color:#f3d08d;margin:12px 0 5px}
#sl-jewelry-brands .sl-jb-sources{display:flex;flex-wrap:wrap;gap:6px 12px;list-style:none;padding:0;margin:6px 0}
#sl-jewelry-brands .sl-jb-sources a{color:#efd093;text-decoration:underline;font:500 12px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
#sl-jewelry-brands button{min-height:40px;border:1px solid #b89757;border-radius:10px;background:#2e2431;color:#f4d18d;padding:7px 12px;cursor:pointer}
#sl-jewelry-brands :is(summary,button,input,a):focus-visible{outline:2px solid #ffe3a0;outline-offset:2px}
@media(min-width:1100px){#sl-jewelry-brands .sl-jb-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}#sl-jewelry-brands .sl-jb-card[open] .sl-jb-story{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1400px){#sl-jewelry-brands .sl-jb-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:400px){#sl-jewelry-brands .sl-jb-grid{grid-template-columns:1fr}#sl-jewelry-brands .sl-jb-body{padding:9px}#sl-jewelry-brands .sl-jb-detail{padding:9px}#sl-jewelry-brands dl{grid-template-columns:1fr}}
`;
const el=(tag,cls='',txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const str=s=>typeof s==='string'&&s.trim().length>0;
const artOK=x=>typeof x==='string'&&x.length>=24&&x.length<=800000&&x.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(x);
function url(value){if(!str(value)||!value.startsWith('https://')||/[\x00-\x1f\x7f\s\\]/u.test(value))return null;try{const u=new URL(value);return u.protocol==='https:'&&u.hostname&&!u.username&&!u.password?u:null}catch{return null}}
function normalize(x){return String(x||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/\s+/g,' ').trim()}
function validRow(r,id,position){
 return r&&r.id===id&&Number(r.position)===position&&str(r.name)&&Number.isInteger(r.year)&&url(r.website)&&url(r.store)&&Array.isArray(r.sources)&&r.sources.length>0&&r.sources.every(s=>url(s))&&r.brand&&['country','founder','specialty'].every(k=>str(r.brand[k]))&&Array.isArray(r.brand.story)&&r.brand.story.length===2&&r.brand.story.every(str)
}
function valid(rows,ui){
 if(!ui||!fields.every(k=>str(ui[k]))||!Array.isArray(rows)||rows.length!==ids.length)return false;
 return rows.every((r,i)=>validRow(r,ids[i],i+1))
}
let instance;
function mount({client,state,uid,language='en'}){
 if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
 if(instance)instance.destroy();
 const catalog=document.querySelector('#jewelry-catalog'),historyContent=document.querySelector('#jewelry-content');if(!catalog?.parentElement)return;
 const tile=el('a','jewelry-card');tile.id='sl-jewelry-brand-tile';tile.href='#brand-stories';tile.hidden=true;
 const icon=el('span','symbol','🏛️');icon.setAttribute('aria-hidden','true');const tileLabel=el('strong');tile.append(icon,tileLabel);catalog.append(tile);
 const root=el('details');root.id='sl-jewelry-brands';root.hidden=true;
 const summary=el('summary','','🏛️'),body=el('div','sl-jb-body'),status=el('p'),retry=el('button'),content=el('div');
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;body.append(status,retry,content);root.append(summary,body);
 const css=el('style');css.textContent=style;document.head.append(css);
 let allowed=false,dead=false,seq=0,kNow='',loaded=false,busy=false,extraLoaded=false,extraBusy=false,expansionLoaded=false,expansionBusy=false,lastState=null,query='',ui=null,rows=null,io=null,placementHash=null;
 const opened=new Set(),artCache=new Map(),pending=new Map(),cards=new Map();
 const lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(transient,k)?k:'en'};
 const routeVisible=()=>!location.hash||['#catalog','#brand-stories','#history'].includes(location.hash);
 function place(){
  if(dead||!allowed)return;const route=location.hash;const moved=placementHash!==route;placementHash=route;
  if(location.hash==='#history'&&historyContent?.parentElement){if(root.parentElement!==historyContent.parentElement||root.previousElementSibling!==historyContent)historyContent.after(root)}
  else if(root.parentElement!==catalog.parentElement||root.previousElementSibling!==catalog)catalog.after(root);
  root.hidden=!routeVisible();
  if(route==='#brand-stories'){root.open=true;if(moved)setTimeout(()=>{if(allowed&&root.isConnected&&!root.hidden)root.scrollIntoView({block:'start',behavior:'smooth'})},0)}
  if(!root.hidden&&root.open)refreshImages();
 }
 function hide(){seq++;allowed=loaded=busy=extraLoaded=extraBusy=expansionLoaded=expansionBusy=false;kNow='';lastState=null;query='';ui=rows=null;placementHash=null;root.hidden=true;tile.hidden=true;root.open=false;content.replaceChildren();status.textContent='';retry.hidden=true;opened.clear();artCache.clear();pending.clear();cards.clear();io?.disconnect();io=null;root.remove()}
 async function ownSession(){const {data:s,error}=await client.auth.getSession();if(error||s?.session?.user?.id!==uid||s.session.user.is_anonymous)throw Error('Access unavailable')}
 async function getArt(id){
  if(!allowed||dead)throw Error('Access unavailable');if(artCache.has(id))return artCache.get(id);if(pending.has(id))return pending.get(id);
  const token=seq,p=(async()=>{await ownSession();if(token!==seq||dead||!allowed)throw Error('Access unavailable');const r=await client.from(id===extraId?'sl_jewelry_brand_stories_more':expansionIds.includes(id)?'sl_jewelry_brand_stories_expansion':'sl_jewelry_brand_stories').select('art_webp_base64').eq('id',id).single();if(r.error||token!==seq||dead||!allowed||!artOK(r.data?.art_webp_base64))throw Error('Illustration unavailable');const src='data:image/webp;base64,'+r.data.art_webp_base64;artCache.set(id,src);return src})().finally(()=>{if(pending.get(id)===p)pending.delete(id)});pending.set(id,p);return p
 }
 async function loadCard(card){
  if(!allowed||dead||!root.open||root.hidden||card.detail.hidden||!card.detail.isConnected||card.ready||card.loading)return;
  card.loading=true;const token=seq;
  try{const src=await getArt(card.id);if(token!==seq||dead||!allowed||!card.detail.isConnected)return;
   const img=el('img');img.alt=card.name+' · '+ui.illustration;img.decoding='async';img.loading='lazy';img.src=src;card.placeholder.replaceWith(img);card.ready=true;io?.unobserve(card.detail)
  }catch(_){/* Text and source links remain useful with no image. */}
  finally{card.loading=false}
 }
 function refreshImages(){if(!root.open||root.hidden)return;if(io){for(const c of cards.values())if(!c.detail.hidden&&!c.ready)io.observe(c.detail)}else for(const c of cards.values())if(!c.detail.hidden)loadCard(c)}
 function link(label,value){const u=url(value);if(!u)return null;const a=el('a','',label+' ↗');a.href=u.href;a.rel='noopener noreferrer';a.target='_blank';return a}
 function render(){
  if(!ui||!rows)return;summary.textContent='🏛️ '+ui.title;tileLabel.textContent=ui.title;tile.hidden=false;root.hidden=!routeVisible();status.textContent='';retry.hidden=true;content.replaceChildren();cards.clear();io?.disconnect();io=null;
  if(typeof IntersectionObserver==='function')io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){const c=cards.get(e.target.dataset.brand);if(c)loadCard(c)}},{rootMargin:'160px'});
  const intro=el('p','',ui.intro),search=el('input');search.type='search';search.placeholder=ui.search;search.value=query;search.setAttribute('aria-label',ui.search);
  const count=el('p','sl-jb-count');count.setAttribute('aria-live','polite');const empty=el('p','',ui.noresults);empty.hidden=true;const grid=el('div','sl-jb-grid');content.append(intro,search,count,empty,grid);
  for(const r of rows){
   const b=r.brand,d=el('details','sl-jb-card');d.dataset.brand=r.id;
   const header=el('summary'),namebar=el('div','sl-jb-name'),name=el('strong','',r.name),year=el('span','sl-jb-year',String(r.year));namebar.append(name,year);
   const figure=el('figure','sl-jb-photo'),placeholder=el('div','sl-jb-img-placeholder','💎'),cap=el('figcaption','',ui.illustration+' · AI');placeholder.setAttribute('aria-hidden','true');figure.append(placeholder,cap);
   header.append(namebar,figure,el('div','sl-jb-origin',b.country),el('div','sl-jb-read',ui.read));
   const detail=el('div','sl-jb-detail'),facts=el('dl');
   for(const [k,v] of [['founder',b.founder],['founded',String(r.year)],['origin',b.country],['signature',b.specialty]]){const group=el('div',k==='signature'?'sl-jb-signature':'');group.append(el('dt','',ui[k]),el('dd','',v));facts.append(group)}
   const story=el('div','sl-jb-story');for(const p of b.story)story.append(el('p','',p));
   const buttons=el('div','sl-jb-buttons');for(const [label,value] of [[ui.website,r.website],[ui.stores,r.store]]){const a=link(label,value);if(a)buttons.append(a)}
   const refs=el('ul','sl-jb-sources');for(const value of r.sources){const u=url(value);if(!u)continue;const li=el('li'),a=link(u.hostname.replace(/^www\./,''),value);if(a){li.append(a);refs.append(li)}}
   detail.append(facts,story,buttons);if(refs.childElementCount){const refhead=el('strong','',ui.sources);detail.append(refhead,refs)}d.append(header,detail);grid.append(d);
   const card={id:r.id,name:r.name,detail:d,placeholder,ready:false,loading:false,search:normalize([r.name,r.id,r.year,b.country,b.founder,b.specialty,...b.story].join(' '))};cards.set(r.id,card);
   d.addEventListener('toggle',()=>{if(!d.isConnected)return;if(d.open){opened.add(r.id);loadCard(card)}else opened.delete(r.id)});if(opened.has(r.id))d.open=true;
  }
  function filter(){const terms=normalize(query).split(' ').filter(Boolean);let visible=0;for(const card of cards.values()){const show=terms.every(t=>card.search.includes(t));card.detail.hidden=!show;if(show)visible++;else io?.unobserve(card.detail)}count.textContent=visible+' / '+cards.size;empty.hidden=visible>0;refreshImages()}
  search.addEventListener('input',()=>{query=search.value;filter()});filter();
 }

 async function loadMore(k){
  if(dead||!allowed||!loaded||extraLoaded||extraBusy||k!==kNow)return;const token=seq;extraBusy=true;
  try{await ownSession();if(token!==seq||dead||!allowed)return;
   const r=await client.from('sl_jewelry_brand_stories_more').select('id,position,name,year,website,store,sources,brand:locales->'+k).eq('id',extraId).maybeSingle();
   if(token!==seq||dead||!allowed||!loaded||r.error||!validRow(r.data,extraId,13))return;
   rows=[...rows.filter(x=>x.id!==extraId),r.data].sort((a,b)=>a.position-b.position);extraLoaded=true;render();place()
  }catch(_){/* Optional additional brand never blocks the original set. */}
  finally{if(token===seq)extraBusy=false}
 }

 async function loadExpansion(k){
  if(dead||!allowed||!loaded||expansionLoaded||expansionBusy||k!==kNow)return;const token=seq;expansionBusy=true;
  try{await ownSession();if(token!==seq||dead||!allowed)return;
   const r=await client.from('sl_jewelry_brand_stories_expansion').select('id,position,name,year,website,store,sources,brand:locales->'+k).order('position',{ascending:true});
   if(token!==seq||dead||!allowed||!loaded||r.error||!Array.isArray(r.data)||r.data.length!==expansionIds.length||r.data.some((x,i)=>!validRow(x,expansionIds[i],i+14)))return;
   rows=[...rows.filter(x=>!expansionIds.includes(x.id)),...r.data].sort((a,b)=>a.position-b.position);expansionLoaded=true;render();place()
  }catch(_){/* Optional additional set never blocks the existing brand albums. */}
  finally{if(token===seq)expansionBusy=false}
 }
 async function sync(next,force=false){
  if(dead)return;if(!(next?.admin||next?.access?.includes('jewelry'))){hide();return}
  allowed=true;lastState=next;place();const k=lang(),t=transient[k];if(!force&&kNow===k&&(loaded||busy)){if(loaded){loadMore(k);loadExpansion(k)}return;}
  kNow=k;loaded=extraLoaded=extraBusy=expansionLoaded=expansionBusy=false;busy=true;ui=rows=null;const token=++seq;pending.clear();io?.disconnect();io=null;cards.clear();tile.hidden=true;content.replaceChildren();status.textContent=t[0];retry.textContent=t[2];retry.hidden=true;root.hidden=!routeVisible();
  try{await ownSession();if(token!==seq||dead||!allowed)return;
   const [a,b]=await Promise.all([client.from('sl_jewelry_brand_story_ui').select('ui:locales->'+k).eq('id',1).maybeSingle(),client.from('sl_jewelry_brand_stories').select('id,position,name,year,website,store,sources,brand:locales->'+k).order('position',{ascending:true})]);
   if(token!==seq||dead||!allowed)return;if(a.error||b.error||!valid(b.data,a.data?.ui))throw Error('Brands unavailable');
   ui=a.data.ui;rows=b.data;loaded=true;render();place();loadMore(k);loadExpansion(k);
  }catch(_){if(token===seq&&!dead&&allowed){status.textContent=t[1];retry.hidden=false}}
  finally{if(token===seq)busy=false}
 }
 tile.addEventListener('click',e=>{if(!allowed||!loaded)return;e.preventDefault();if(location.hash!=='#brand-stories')location.hash='brand-stories';else root.scrollIntoView({block:'start',behavior:'smooth'});place();root.open=true;refreshImages()});
 retry.onclick=()=>sync(lastState,true);root.addEventListener('toggle',()=>{if(root.open)refreshImages()});
 const languageObserver=new MutationObserver(()=>{if(lastState&&allowed)sync(lastState)});languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('hashchange',place);
 instance={sync,hide,destroy(){dead=true;hide();window.removeEventListener('hashchange',place);languageObserver.disconnect();tile.remove();css.remove()}};
 sync(state)
}
window.SLJewelryBrands={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();
