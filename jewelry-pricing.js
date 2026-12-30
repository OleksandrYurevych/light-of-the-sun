/* Protected Jewelry Science pricing and material estimate. Calculations run locally; no input is saved or sent anywhere. */
(()=>{'use strict';
const transient={"en":["Loading…","Could not load. Try again.","Retry"],"ar":["جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة"],"az":["Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et"],"bg":["Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново"],"cs":["Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu"],"da":["Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen"],"de":["Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen"],"el":["Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη"],"es":["Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar"],"et":["Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti"],"fi":["Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen"],"fr":["Chargement…","Impossible de charger. Réessayez.","Réessayer"],"hi":["लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास"],"hr":["Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno"],"hu":["Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás"],"hy":["Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել"],"id":["Memuat…","Gagal memuat. Coba lagi.","Coba lagi"],"it":["Caricamento…","Caricamento non riuscito. Riprova.","Riprova"],"ja":["読み込み中…","読み込めませんでした。再試行してください。","再試行"],"ka":["იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა"],"kk":["Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру"],"ko":["불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도"],"lt":["Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą"],"lv":["Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz"],"ms":["Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi"],"nl":["Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen"],"no":["Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen"],"pl":["Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie"],"pt":["A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente"],"ro":["Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă"],"ru":["Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить"],"sk":["Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova"],"sl":["Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova"],"sr":["Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo"],"sv":["Laddar…","Laddningen misslyckades. Försök igen.","Försök igen"],"th":["กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง"],"tr":["Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene"],"uk":["Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити"],"vi":["Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại"],"zh":["加载中…","加载失败，请重试。","重试"]},fields=["title","intro","illustration","sources","calculator","calcIntro","currency","weightMode","measured","cad","netMass","volume","density","loss","materialRate","stones","stoneMode","piece","carat","qty","unitPrice","stoneCt","perCt","addStone","removeStone","laborHours","laborRate","service","consumables","overhead","markup","tax","calculate","reset","example","result","netMassOut","grossMassOut","metalCost","stoneCost","laborCost","otherCost","baseCost","markupAmount","beforeTax","taxAmount","total","margin","invalid","disclaimer","grams","currencyHint"],cardIds=["cost-factors","metal","stones","labor","loss","pricing","cad","example"];
const sources=[['GIA · Carat weight and the 4Cs','https://www.gia.edu/gia-about/4cs-carat'],['GIA 4Cs · Diamond carat weight','https://4cs.gia.edu/en-us/diamond-carat-weight/'],['Rhino 8 · Mass properties and Volume','https://docs.mcneel.com/rhino/8/help/en-us/information/massproperties.htm']];
const style=`
#sl-jewelry-pricing{box-sizing:border-box;min-width:0;margin:14px 0 20px;padding:0;border:1px solid #c7a268aa;border-radius:15px;background:linear-gradient(145deg,#332834d9,#17141ee8);color:#eee2ca;text-align:start;overflow:hidden}
#sl-jewelry-pricing[hidden],#sl-jewelry-pricing-tile[hidden],#sl-jewelry-pricing [hidden]{display:none!important}
#sl-jewelry-pricing>summary{display:flex;align-items:center;gap:10px;list-style:none;min-height:48px;padding:12px 14px;color:#f5d18b;font:700 clamp(15px,2vw,21px)/1.4 system-ui,sans-serif;cursor:pointer}
#sl-jewelry-pricing>summary::-webkit-details-marker,#sl-jewelry-pricing details>summary::-webkit-details-marker{display:none}
#sl-jewelry-pricing>summary::after,#sl-jewelry-pricing .sl-jp-card>summary::after{content:'+';display:grid;place-items:center;flex:0 0 26px;width:26px;height:26px;margin-inline-start:auto;border:1px solid #c7a268;border-radius:50%;font-size:19px}
#sl-jewelry-pricing[open]>summary::after,#sl-jewelry-pricing .sl-jp-card[open]>summary::after{content:'−'}
#sl-jewelry-pricing .sl-jp-body{min-width:0;padding:12px;border-top:1px solid #c7a26844}
#sl-jewelry-pricing p{font:450 14px/1.6 system-ui,sans-serif;color:#eee2ca;margin:8px 0;overflow-wrap:anywhere;white-space:normal}
#sl-jewelry-pricing h3{font:700 17px/1.4 system-ui,sans-serif;color:#f4d18b;margin:8px 0}
#sl-jewelry-pricing form{box-sizing:border-box;min-width:0;padding:12px;border:1px solid #c7a26888;border-radius:13px;background:#251f2ccb;margin:12px 0 18px}
#sl-jewelry-pricing .sl-jp-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px;margin:12px 0}
#sl-jewelry-pricing label{display:grid;align-content:start;gap:5px;min-width:0;color:#f4d6a1;font:600 13px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
#sl-jewelry-pricing input,#sl-jewelry-pricing select{box-sizing:border-box;max-width:100%;width:100%;min-width:0;min-height:44px;border:1px solid #af8f51;border-radius:9px;background:#18151f;color:#f8e8c7;padding:8px 10px;font:500 16px/1.3 system-ui,sans-serif}
#sl-jewelry-pricing input[type=number]{direction:ltr;text-align:start}
#sl-jewelry-pricing .sl-jp-stones{display:grid;gap:8px;margin:10px 0}
#sl-jewelry-pricing .sl-jp-stone{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px;border:1px solid #b8975777;border-radius:10px;background:#1b1824b9;min-width:0}
#sl-jewelry-pricing .sl-jp-stone .sl-jp-remove{justify-self:end;align-self:center}
#sl-jewelry-pricing .sl-jp-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:12px 0}
#sl-jewelry-pricing button{box-sizing:border-box;min-height:42px;border:1px solid #d5b36d;border-radius:9px;background:#302536;color:#f5d58e;padding:7px 12px;font:650 13px/1.4 system-ui,sans-serif;cursor:pointer}
#sl-jewelry-pricing button.sl-jp-primary{background:linear-gradient(145deg,#ffe8ad,#c19651);color:#251809;border-color:#e9bd76;font-weight:750}
#sl-jewelry-pricing button:disabled{opacity:.45;cursor:default}
#sl-jewelry-pricing .sl-jp-error{padding:8px 10px;background:#60332c7a;border:1px solid #e1aa8266;border-radius:9px;color:#ffdbc3;font-size:13px}
#sl-jewelry-pricing .sl-jp-result{box-sizing:border-box;min-width:0;margin:10px 0;padding:10px;border:1px solid #d8b46899;border-radius:12px;background:linear-gradient(145deg,#332b31,#1b1924)}
#sl-jewelry-pricing .sl-jp-breakdown{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 9px;margin:8px 0}
#sl-jewelry-pricing .sl-jp-line{min-width:0;border-bottom:1px solid #b8975744;padding:7px;overflow-wrap:anywhere}
#sl-jewelry-pricing .sl-jp-line dt{font:500 12px/1.4 system-ui,sans-serif;color:#d8c4a0}
#sl-jewelry-pricing .sl-jp-line dd{margin:4px 0 0;font:750 15px/1.4 system-ui,sans-serif;color:#f7e0a4;direction:ltr;unicode-bidi:isolate;text-align:start}
#sl-jewelry-pricing .sl-jp-line.sl-jp-total{grid-column:1/-1;background:#52402566;border:1px solid #dbba76;border-radius:9px}
#sl-jewelry-pricing .sl-jp-total dd{font-size:clamp(20px,4vw,30px);color:#ffe0a1}
#sl-jewelry-pricing .sl-jp-note{color:#ecd4ae;border:1px solid #c7a26855;padding:8px 10px;border-radius:9px;background:#382f2b77}
#sl-jewelry-pricing .sl-jp-cards{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
#sl-jewelry-pricing .sl-jp-card{min-width:0;box-sizing:border-box;margin:0;border:1px solid #c7a26888;border-radius:12px;overflow:hidden;background:linear-gradient(145deg,#362b37b0,#18151fdf)}
#sl-jewelry-pricing .sl-jp-card[open]{grid-column:1/-1}
#sl-jewelry-pricing .sl-jp-card>summary{display:grid;grid-template-columns:1fr 26px;align-items:center;gap:6px;list-style:none;cursor:pointer;padding:10px;color:#f3d18a;font:700 15px/1.4 system-ui,sans-serif}
#sl-jewelry-pricing .sl-jp-card>summary>span{grid-column:1;grid-row:1}#sl-jewelry-pricing .sl-jp-card>summary::after{grid-column:2;grid-row:1}#sl-jewelry-pricing .sl-jp-card .sl-jp-cover{grid-column:1/-1;grid-row:2;margin:0;border:1px solid #b8975755;border-radius:9px;background:#1a1621;overflow:hidden}
#sl-jewelry-pricing .sl-jp-cover img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:contain}
#sl-jewelry-pricing .sl-jp-cover .sl-jp-placeholder{display:grid;place-items:center;aspect-ratio:3/2;color:#d8af5d;font-size:29px}
#sl-jewelry-pricing .sl-jp-cover figcaption{color:#d6c19c;font:500 11px/1.4 system-ui,sans-serif;padding:4px 8px;text-align:center}
#sl-jewelry-pricing .sl-jp-card[open] .sl-jp-cover{max-width:700px;width:100%;justify-self:center}
#sl-jewelry-pricing .sl-jp-card-body{border-top:1px solid #b8975744;padding:10px 13px 13px}
#sl-jewelry-pricing .sl-jp-card-body p{font-size:15px}
#sl-jewelry-pricing a{color:#efd298;overflow-wrap:anywhere}
#sl-jewelry-pricing .sl-jp-refs{margin:12px 0 2px;border:1px solid #b8975755;border-radius:9px;padding:8px 10px;color:#e7c88c;background:#211b28aa}#sl-jewelry-pricing .sl-jp-refs summary{cursor:pointer;font:600 13px/1.4 system-ui,sans-serif}
#sl-jewelry-pricing .sl-jp-links{display:flex;flex-wrap:wrap;gap:7px 12px;list-style:none;padding:0;margin:9px 0;font:500 12px/1.4 system-ui,sans-serif}
#sl-jewelry-pricing :is(button,input,select,summary,a):focus-visible{outline:2px solid #ffe3a0;outline-offset:2px}
@media(min-width:1050px){#sl-jewelry-pricing .sl-jp-fields{grid-template-columns:repeat(3,minmax(0,1fr))}#sl-jewelry-pricing .sl-jp-stone{grid-template-columns:repeat(4,minmax(0,1fr))}#sl-jewelry-pricing .sl-jp-cards,#sl-jewelry-pricing .sl-jp-breakdown{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1400px){#sl-jewelry-pricing .sl-jp-cards{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:410px){#sl-jewelry-pricing .sl-jp-fields,#sl-jewelry-pricing .sl-jp-cards{grid-template-columns:1fr}#sl-jewelry-pricing .sl-jp-body,#sl-jewelry-pricing form{padding:9px}#sl-jewelry-pricing .sl-jp-breakdown{gap:4px}}
`;
const el=(tag,cls='',txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const str=x=>typeof x==='string'&&x.trim().length>0;
const artOK=x=>typeof x==='string'&&x.length>=24&&x.length<=800000&&x.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(x);
function valid(locale){return locale&&fields.every(k=>str(locale.ui?.[k]))&&cardIds.every(id=>str(locale.cards?.[id]?.title)&&str(locale.cards?.[id]?.body))}
function blank(){return{currency:'CU',mode:'measured',netMass:'',volume:'',density:'',loss:'0',materialRate:'',stones:[],laborHours:'0',laborRate:'0',service:'0',consumables:'0',overhead:'0',markup:'0',tax:'0'}}
function example(){return{...blank(),netMass:'5',loss:'10',materialRate:'40',stones:[{mode:'piece',qty:'2',unitPrice:'15',stoneCt:'',perCt:''}],laborHours:'2',laborRate:'25',service:'10',consumables:'5',overhead:'15',markup:'20',tax:'10'}}
function numeric(v,{required=false,positive=false,max=1e9,integer=false}={}){
 if(v===null||v===undefined||String(v).trim()===''){if(required||positive)throw Error('missing');return 0}
 const raw=String(v).trim();if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))throw Error('decimal');const n=Number(raw);if(!Number.isFinite(n)||n<0||n>max||(positive&&n<=0)||(integer&&!Number.isInteger(n)))throw Error('invalid');return n
}
function estimate(m){
 const currency=String(m.currency||'').trim();if(!currency||currency.length>12||/[\x00-\x1f\x7f]/u.test(currency))throw Error('currency');
 if(!['measured','cad'].includes(m.mode))throw Error('mode');const mass=m.mode==='cad'?numeric(m.volume,{positive:true,max:1e9})*numeric(m.density,{positive:true,max:100})/1000:numeric(m.netMass,{positive:true,max:1e6});
 const loss=numeric(m.loss,{max:1000}),rate=numeric(m.materialRate,{required:true,max:1e9}),gross=mass*(1+loss/100),metal=gross*rate;
 let stoneCost=0;if(!Array.isArray(m.stones)||m.stones.length>20)throw Error('stones');
 for(const s of m.stones){const q=numeric(s.qty,{integer:true,max:100000});if(!q)continue;
  if(s.mode==='carat')stoneCost+=q*numeric(s.stoneCt,{positive:true,max:100000})*numeric(s.perCt,{required:true,max:1e9});
  else if(s.mode==='piece')stoneCost+=q*numeric(s.unitPrice,{required:true,max:1e9});else throw Error('stone mode')
 }
 const labor=numeric(m.laborHours,{max:1e6})*numeric(m.laborRate,{max:1e9}),other=numeric(m.service,{max:1e12})+numeric(m.consumables,{max:1e12})+numeric(m.overhead,{max:1e12});
 const cost=metal+stoneCost+labor+other,markupAmount=cost*numeric(m.markup,{max:1000})/100,beforeTax=cost+markupAmount,taxAmount=beforeTax*numeric(m.tax,{max:100})/100,total=beforeTax+taxAmount,margin=beforeTax>0?markupAmount/beforeTax*100:null;
 if(![mass,gross,metal,stoneCost,labor,other,cost,markupAmount,beforeTax,taxAmount,total].every(n=>Number.isFinite(n)&&n>=0&&n<=1e15))throw Error('range');
 return{currency,mass,gross,metal,stoneCost,labor,other,cost,markupAmount,beforeTax,taxAmount,total,margin}
}
let instance;
function mount({client,state,uid,language='en'}){
 if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
 if(instance)instance.destroy();
 const catalog=document.querySelector('#jewelry-catalog');if(!catalog?.parentElement)return;
 const tile=el('a','jewelry-card');tile.id='sl-jewelry-pricing-tile';tile.href='#pricing-estimate';tile.hidden=true;const icon=el('span','symbol','🧮'),tileLabel=el('strong');icon.setAttribute('aria-hidden','true');tile.append(icon,tileLabel);catalog.append(tile);
 const root=el('details');root.id='sl-jewelry-pricing';root.hidden=true;const summary=el('summary','','🧮'),body=el('div','sl-jp-body'),status=el('p'),retry=el('button'),content=el('div');
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;body.append(status,retry,content);root.append(summary,body);catalog.after(root);
 const css=el('style');css.textContent=style;document.head.append(css);
 let allowed=false,dead=false,seq=0,lastState=null,kNow='',locale=null,busy=false,model=blank(),calculated=false,io=null,placedHash=null;
 const cardOpen=new Set(),artCache=new Map(),pending=new Map(),cards=new Map();
 const Lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(transient,k)?k:'en'};
 const route=()=>!location.hash||['#catalog','#pricing-estimate'].includes(location.hash);
 function place(){
  if(dead||!allowed)return;const h=location.hash,changed=placedHash!==h;placedHash=h;root.hidden=!route();
  if(h==='#pricing-estimate'){root.open=true;if(changed)setTimeout(()=>{if(allowed&&root.isConnected&&!root.hidden)root.scrollIntoView({block:'start',behavior:'smooth'})},0)}
  if(root.open&&!root.hidden)refreshArt()
 }
 function hide(){allowed=false;seq++;lastState=null;kNow='';locale=null;busy=false;model=blank();calculated=false;placedHash=null;root.hidden=true;root.open=false;tile.hidden=true;content.replaceChildren();status.textContent='';retry.hidden=true;cardOpen.clear();artCache.clear();pending.clear();cards.clear();io?.disconnect();io=null}
 async function ownSession(){const {data:s,error}=await client.auth.getSession();if(error||s?.session?.user?.id!==uid||s.session.user.is_anonymous)throw Error('Access unavailable')}
 async function getArt(id){
  if(!allowed||dead)return null;if(artCache.has(id))return artCache.get(id);if(pending.has(id))return pending.get(id);
  const token=seq,p=(async()=>{await ownSession();if(token!==seq||dead||!allowed)return null;const r=await client.from('sl_jewelry_pricing_art').select('art_webp_base64').eq('id',id).maybeSingle();if(token!==seq||dead||!allowed||r.error||!artOK(r.data?.art_webp_base64))return null;const src='data:image/webp;base64,'+r.data.art_webp_base64;artCache.set(id,src);return src})().finally(()=>{if(pending.get(id)===p)pending.delete(id)});pending.set(id,p);return p
 }
 async function loadCard(rec){if(dead||!allowed||root.hidden||!root.open||rec.loading||rec.ready||!rec.detail.isConnected)return;rec.loading=true;const token=seq;try{const src=await getArt(rec.id);if(!src||token!==seq||dead||!allowed||!rec.detail.isConnected||cards.get(rec.id)!==rec)return;const img=el('img');img.alt=locale.cards[rec.id].title+' · '+locale.ui.illustration+' · AI';img.src=src;img.loading='lazy';img.decoding='async';rec.placeholder.replaceWith(img);rec.ready=true;io?.unobserve(rec.detail)}catch(_){}finally{rec.loading=false}}
 function refreshArt(){if(!root.open||root.hidden)return;if(io){for(const c of cards.values())if(!c.ready)io.observe(c.detail)}else for(const c of cards.values())loadCard(c)}
 function renderCalculator(host,ui){
  host.replaceChildren();const form=el('form');form.noValidate=true;const header=el('h3','','🧮 '+ui.calculator);form.append(header,el('p','',ui.calcIntro));
  const top=el('div','sl-jp-fields'),money=el('div','sl-jp-fields'),stoneWrap=el('div','sl-jp-stones'),actions=el('div','sl-jp-actions'),error=el('p','sl-jp-error'),result=el('div','sl-jp-result');error.hidden=true;error.setAttribute('role','alert');result.hidden=true;result.setAttribute('aria-live','polite');
  function textInput(parent,label,key){const lab=el('label','',label),inp=el('input');inp.type='text';inp.maxLength=12;inp.value=model[key];inp.placeholder=ui.currencyHint;inp.addEventListener('input',()=>{model[key]=inp.value;changed()});lab.append(inp);parent.append(lab);return{lab,inp}}
  function numberInput(parent,label,obj,key,{step='any',max='1000000000'}={}){const lab=el('label','',label),inp=el('input');inp.type='number';inp.min='0';inp.step=step;inp.max=max;inp.inputMode='decimal';inp.value=obj[key];inp.addEventListener('input',()=>{obj[key]=inp.value;changed()});lab.append(inp);parent.append(lab);return{lab,inp}}
  function selectInput(parent,label,obj,key,options,after){const lab=el('label','',label),s=el('select');for(const [value,name] of options){const o=el('option','',name);o.value=value;s.append(o)}s.value=obj[key];s.addEventListener('change',()=>{obj[key]=s.value;if(after)after();changed()});lab.append(s);parent.append(lab);return{lab,s}}
  textInput(top,ui.currency,'currency');selectInput(top,ui.weightMode,model,'mode',[['measured',ui.measured],['cad',ui.cad]],showWeight);const mass=numberInput(top,ui.netMass,model,'netMass'),volume=numberInput(top,ui.volume,model,'volume'),density=numberInput(top,ui.density,model,'density',{max:'100'});
  function showWeight(){const cad=model.mode==='cad';mass.lab.hidden=cad;volume.lab.hidden=!cad;density.lab.hidden=!cad}
  numberInput(top,ui.loss,model,'loss',{max:'1000'});numberInput(top,ui.materialRate,model,'materialRate');showWeight();form.append(top,el('h3','',ui.stones),stoneWrap);
  const add=el('button','', '+ '+ui.addStone);add.type='button';add.onclick=()=>{if(model.stones.length>=20)return;model.stones.push({mode:'piece',qty:'1',unitPrice:'',stoneCt:'',perCt:''});drawStones();changed()};form.append(add);
  function drawStones(){stoneWrap.replaceChildren();for(const [index,s] of model.stones.entries()){
   const line=el('div','sl-jp-stone');const mode=selectInput(line,ui.stoneMode,s,'mode',[['piece',ui.piece],['carat',ui.carat]],showStone);const qty=numberInput(line,ui.qty,s,'qty',{step:'1',max:'100000'});const unit=numberInput(line,ui.unitPrice,s,'unitPrice'),ct=numberInput(line,ui.stoneCt,s,'stoneCt',{max:'100000'}),per=numberInput(line,ui.perCt,s,'perCt');
   function showStone(){const byCarat=s.mode==='carat';unit.lab.hidden=byCarat;ct.lab.hidden=!byCarat;per.lab.hidden=!byCarat}
   const remove=el('button','sl-jp-remove','× '+ui.removeStone);remove.type='button';remove.setAttribute('aria-label',ui.removeStone+' '+(index+1));remove.onclick=()=>{model.stones.splice(index,1);drawStones();changed()};line.append(remove);showStone();stoneWrap.append(line)
  }add.disabled=model.stones.length>=20}
  drawStones();
  for(const [key,max] of [['laborHours','1000000'],['laborRate','1000000000'],['service','1000000000000'],['consumables','1000000000000'],['overhead','1000000000000'],['markup','1000'],['tax','100']])numberInput(money,ui[key],model,key,{max});form.append(money);
  const calc=el('button','sl-jp-primary',ui.calculate),reset=el('button','',ui.reset),sample=el('button','',ui.example);calc.type='submit';reset.type=sample.type='button';actions.append(calc,sample,reset);form.append(actions,error,result,el('p','sl-jp-note',ui.disclaimer));
  function drawResult(){
   if(!calculated)return;try{const d=estimate(model),k=Lang(),fmt=new Intl.NumberFormat(k,{minimumFractionDigits:2,maximumFractionDigits:2}),massFmt=new Intl.NumberFormat(k,{maximumFractionDigits:4}),money=n=>fmt.format(n)+' '+d.currency;
    const heading=el('h3','',ui.result),dl=el('dl','sl-jp-breakdown');
    const lines=[['netMassOut',massFmt.format(d.mass)+' '+ui.grams],['grossMassOut',massFmt.format(d.gross)+' '+ui.grams],['metalCost',money(d.metal)],['stoneCost',money(d.stoneCost)],['laborCost',money(d.labor)],['otherCost',money(d.other)],['baseCost',money(d.cost)],['markupAmount',money(d.markupAmount)],['beforeTax',money(d.beforeTax)],['taxAmount',money(d.taxAmount)],['margin',d.margin===null?'—':fmt.format(d.margin)+'%'],['total',money(d.total)]];
    for(const [key,value] of lines){const line=el('div','sl-jp-line'+(key==='total'?' sl-jp-total':''));line.append(el('dt','',ui[key]),el('dd','',value));dl.append(line)}
    result.replaceChildren(heading,dl);error.hidden=true;result.hidden=false;
   }catch(_){result.hidden=true;result.replaceChildren();error.textContent=ui.invalid;error.hidden=false}
  }
  function changed(){if(calculated)drawResult()}
  form.addEventListener('submit',e=>{e.preventDefault();calculated=true;drawResult()});reset.onclick=()=>{model=blank();calculated=false;renderCalculator(host,ui)};sample.onclick=()=>{model=example();calculated=true;renderCalculator(host,ui)};
  host.append(form);drawResult();
 }
 function render(){
  if(!locale)return;const ui=locale.ui;summary.textContent='🧮 '+ui.title;tileLabel.textContent=ui.title;tile.hidden=false;root.hidden=!route();status.textContent='';retry.hidden=true;content.replaceChildren();cards.clear();io?.disconnect();io=null;
  if(typeof IntersectionObserver==='function')io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){const c=cards.get(e.target.dataset.pricing);if(c)loadCard(c)}},{rootMargin:'160px'});
  const intro=el('p','',ui.intro),calcHost=el('div'),grid=el('div','sl-jp-cards');content.append(intro,calcHost,grid);renderCalculator(calcHost,ui);
  for(const id of cardIds){const c=locale.cards[id],detail=el('details','sl-jp-card');detail.dataset.pricing=id;
    const header=el('summary'),figure=el('figure','sl-jp-cover'),placeholder=el('div','sl-jp-placeholder','💎'),caption=el('figcaption','',ui.illustration+' · AI');placeholder.setAttribute('aria-hidden','true');figure.append(placeholder,caption);header.append(el('span','',c.title),figure);const inside=el('div','sl-jp-card-body');inside.append(el('p','',c.body));detail.append(header,inside);grid.append(detail);const rec={id,detail,placeholder,loading:false,ready:false};cards.set(id,rec);detail.addEventListener('toggle',()=>{if(!detail.isConnected)return;if(detail.open){cardOpen.add(id);loadCard(rec)}else cardOpen.delete(id)});detail.open=cardOpen.has(id)}
  const links=el('ul','sl-jp-links');for(const [label,url] of sources){const li=el('li'),a=el('a','',label+' ↗');a.href=url;a.rel='noopener noreferrer';a.target='_blank';li.append(a);links.append(li)}const refs=el('details','sl-jp-refs');refs.append(el('summary','',ui.sources),links);content.append(refs);refreshArt()
 }
 async function sync(next,force=false){
  if(dead)return;if(!(next?.admin||next?.access?.includes('jewelry'))){hide();return}
  allowed=true;lastState=next;place();const k=Lang(),t=transient[k];if(!force&&kNow===k&&(locale||busy))return;
  kNow=k;locale=null;busy=true;const token=++seq;pending.clear();io?.disconnect();io=null;cards.clear();tile.hidden=true;content.replaceChildren();status.textContent=t[0];retry.textContent=t[2];retry.hidden=true;root.hidden=!route();
  try{await ownSession();if(token!==seq||dead||!allowed)return;const r=await client.from('sl_jewelry_pricing_reference').select('locale:locales->'+k).eq('id',1).maybeSingle();if(token!==seq||dead||!allowed)return;if(r.error||!valid(r.data?.locale))throw Error('Reference unavailable');locale=r.data.locale;render();place()}catch(_){if(token===seq&&!dead&&allowed){status.textContent=t[1];retry.hidden=false}}finally{if(token===seq)busy=false}
 }
 tile.addEventListener('click',e=>{if(!allowed||!locale)return;e.preventDefault();if(location.hash!=='#pricing-estimate')location.hash='pricing-estimate';else root.scrollIntoView({block:'start',behavior:'smooth'});place();root.open=true;refreshArt()});
 retry.onclick=()=>sync(lastState,true);root.addEventListener('toggle',()=>{if(root.open)refreshArt()});window.addEventListener('hashchange',place);
 const observer=new MutationObserver(()=>{if(lastState&&allowed)sync(lastState)});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 instance={sync,hide,destroy(){dead=true;hide();window.removeEventListener('hashchange',place);observer.disconnect();tile.remove();root.remove();css.remove()}};sync(state)
}
window.SLJewelryPricing={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();

