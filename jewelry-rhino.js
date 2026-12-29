/* Jewelry Science Rhino 8 reference: all protected shortcut rows and translations are fetched from RLS. */
(()=>{'use strict';
const transient={"en":["Loading…","Could not load. Try again.","Retry"],"ar":["جارٍ التحميل…","تعذّر التحميل. حاول مرة أخرى.","إعادة المحاولة"],"az":["Yüklənir…","Yükləmə alınmadı. Yenidən cəhd edin.","Yenidən cəhd et"],"bg":["Зареждане…","Неуспешно зареждане. Опитайте отново.","Опитайте отново"],"cs":["Načítání…","Načtení se nezdařilo. Zkuste znovu.","Zkusit znovu"],"da":["Indlæser…","Kunne ikke indlæse. Prøv igen.","Prøv igen"],"de":["Wird geladen…","Laden fehlgeschlagen. Bitte erneut versuchen.","Erneut versuchen"],"el":["Φόρτωση…","Αποτυχία φόρτωσης. Προσπαθήστε ξανά.","Επανάληψη"],"es":["Cargando…","No se pudo cargar. Inténtalo de nuevo.","Reintentar"],"et":["Laadimine…","Laadimine ebaõnnestus. Proovi uuesti.","Proovi uuesti"],"fi":["Ladataan…","Lataus epäonnistui. Yritä uudelleen.","Yritä uudelleen"],"fr":["Chargement…","Impossible de charger. Réessayez.","Réessayer"],"hi":["लोड हो रहा है…","लोड नहीं हुआ। फिर प्रयास करें।","पुनः प्रयास"],"hr":["Učitavanje…","Učitavanje nije uspjelo. Pokušajte ponovno.","Pokušaj ponovno"],"hu":["Betöltés…","A betöltés sikertelen. Próbálja újra.","Újrapróbálás"],"hy":["Բեռնվում է…","Չհաջողվեց բեռնել։ Փորձեք կրկին։","Կրկին փորձել"],"id":["Memuat…","Gagal memuat. Coba lagi.","Coba lagi"],"it":["Caricamento…","Caricamento non riuscito. Riprova.","Riprova"],"ja":["読み込み中…","読み込めませんでした。再試行してください。","再試行"],"ka":["იტვირთება…","ჩატვირთვა ვერ მოხერხდა. სცადეთ ისევ.","ხელახლა ცდა"],"kk":["Жүктелуде…","Жүктеу сәтсіз. Қайта көріңіз.","Қайта көру"],"ko":["불러오는 중…","불러오지 못했습니다. 다시 시도하세요.","다시 시도"],"lt":["Įkeliama…","Nepavyko įkelti. Bandykite dar kartą.","Bandyti dar kartą"],"lv":["Ielādē…","Neizdevās ielādēt. Mēģiniet vēlreiz.","Mēģināt vēlreiz"],"ms":["Memuatkan…","Gagal memuatkan. Cuba lagi.","Cuba lagi"],"nl":["Laden…","Laden mislukt. Probeer opnieuw.","Opnieuw proberen"],"no":["Laster…","Kunne ikke laste. Prøv igjen.","Prøv igjen"],"pl":["Wczytywanie…","Nie udało się wczytać. Spróbuj ponownie.","Spróbuj ponownie"],"pt":["A carregar…","Não foi possível carregar. Tente novamente.","Tentar novamente"],"ro":["Se încarcă…","Încărcarea a eșuat. Încearcă din nou.","Reîncearcă"],"ru":["Загрузка…","Не удалось загрузить. Попробуйте ещё раз.","Повторить"],"sk":["Načítava sa…","Načítanie zlyhalo. Skúste znova.","Skúsiť znova"],"sl":["Nalaganje…","Nalaganje ni uspelo. Poskusite znova.","Poskusite znova"],"sr":["Učitavanje…","Učitavanje nije uspelo. Pokušajte ponovo.","Pokušajte ponovo"],"sv":["Laddar…","Laddningen misslyckades. Försök igen.","Försök igen"],"th":["กำลังโหลด…","โหลดไม่สำเร็จ โปรดลองใหม่","ลองอีกครั้ง"],"tr":["Yükleniyor…","Yükleme başarısız. Tekrar deneyin.","Tekrar dene"],"uk":["Завантаження…","Не вдалося завантажити. Спробуйте ще раз.","Повторити"],"vi":["Đang tải…","Không thể tải. Vui lòng thử lại.","Thử lại"],"zh":["加载中…","加载失败，请重试。","重试"]};
const groups=['basic','view','precision','model'];
const fields=['title','intro','search','all','basic','view','precision','model','key','command','action','none','note','settings','sources','copied','copy'];
const sources=[
 ['Rhino 8 · Windows keyboard','https://docs.mcneel.com/rhino/8/help/en-us/options/keyboard.htm'],
 ['Rhino 8 · macOS keyboard','https://docs.mcneel.com/rhino/8mac/help/en-us/options/keyboard.htm'],
 ['Rhino 8 · Windows commands','https://docs.mcneel.com/rhino/8/help/en-us/commandlist/command_list.htm'],
 ['Rhino 8 · macOS commands','https://docs.mcneel.com/rhino/8mac/help/en-us/commandlist/command_list.htm'],
 ['Rhino 8 · Shortcuts','https://docs.mcneel.com/rhino/8/help/en-us/user_interface/shortcuts.htm']
];
const style=`
#sl-jewelry-rhino{box-sizing:border-box;grid-column:1/-1;margin:15px 0;padding:0;border:1px solid #c7a26899;border-radius:15px;background:linear-gradient(145deg,#2a2028db,#17151de6);color:#eee2c7;text-align:start;min-width:0;overflow:hidden}
#sl-jewelry-rhino[hidden]{display:none!important}
#sl-jewelry-rhino>summary{list-style:none;display:flex;align-items:center;gap:10px;cursor:pointer;min-height:48px;padding:12px 14px;color:#f5d18b;font:700 16px/1.4 system-ui,sans-serif;text-align:start}
#sl-jewelry-rhino>summary::-webkit-details-marker{display:none}
#sl-jewelry-rhino>summary::after{content:'+';display:grid;place-items:center;flex:0 0 26px;width:26px;height:26px;margin-inline-start:auto;border:1px solid #c7a268;border-radius:50%;font-size:20px}
#sl-jewelry-rhino[open]>summary::after{content:'−'}
#sl-jewelry-rhino .sl-rhino-body{box-sizing:border-box;min-width:0;padding:12px 15px 16px;border-top:1px solid #c7a26855}
#sl-jewelry-rhino p{font:450 14px/1.55 system-ui,sans-serif;margin:8px 0;color:#ecdec3;white-space:normal;overflow-wrap:anywhere}
#sl-jewelry-rhino .sl-rhino-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:14px 0}
#sl-jewelry-rhino .sl-rhino-os{display:flex;flex:none;border:1px solid #b89757;border-radius:11px;overflow:hidden}
#sl-jewelry-rhino .sl-rhino-os button{margin:0;min-height:43px;padding:8px 12px;background:#221c27;border:0;border-radius:0;color:#edca86;white-space:nowrap;font:600 13px/1.3 system-ui,sans-serif;cursor:pointer}
#sl-jewelry-rhino .sl-rhino-os button[aria-pressed=true]{color:#221709;background:linear-gradient(135deg,#ffe6aa,#cf9950)}
#sl-jewelry-rhino input,#sl-jewelry-rhino select{box-sizing:border-box;min-width:0;max-width:100%;min-height:43px;border:1px solid #b89757;border-radius:10px;background:#211b28;color:#f4e4c5;padding:8px 10px;font:500 15px/1.3 system-ui,sans-serif}
#sl-jewelry-rhino input{flex:1 1 240px;width:100%}
#sl-jewelry-rhino select{flex:0 1 220px}
#sl-jewelry-rhino .sl-rhino-count{font-size:13px;color:#e4c78b;text-align:end;margin:4px 0}
#sl-jewelry-rhino table{border-collapse:separate;border-spacing:0;width:100%;max-width:100%;table-layout:fixed;border:1px solid #b897574d;border-radius:11px;overflow:hidden;background:#17151dcc}
#sl-jewelry-rhino th,#sl-jewelry-rhino td{box-sizing:border-box;text-align:start;vertical-align:top;padding:10px 11px;border-bottom:1px solid #b8975738;color:#f3e6ce;font:500 14px/1.5 system-ui,sans-serif;overflow-wrap:anywhere;min-width:0}
#sl-jewelry-rhino th{color:#f3d28e;background:#3a302a;font-weight:700}
#sl-jewelry-rhino th:nth-child(1){width:24%}
#sl-jewelry-rhino th:nth-child(2){width:30%}
#sl-jewelry-rhino th:nth-child(3){width:46%}
#sl-jewelry-rhino tr:last-child td{border-bottom:0}
#sl-jewelry-rhino tbody tr:nth-child(even){background:#3a2b3038}
#sl-jewelry-rhino .sl-rhino-keycaps{display:flex;align-items:center;flex-wrap:wrap;gap:4px;direction:ltr;justify-content:flex-start}
#sl-jewelry-rhino kbd{display:inline-block;max-width:100%;white-space:normal;overflow-wrap:anywhere;padding:3px 7px;border:1px solid #bda466;border-bottom:2px solid #80683c;border-radius:6px;background:#302b34;color:#f5daa1;font:650 12px/1.3 ui-monospace,monospace;box-shadow:0 2px 0 #100d13}
#sl-jewelry-rhino code{display:block;direction:ltr;unicode-bidi:isolate;color:#d0e8fb;font:600 13px/1.45 ui-monospace,monospace;overflow-wrap:anywhere;text-align:start;margin:0 0 5px}
#sl-jewelry-rhino .sl-rhino-copy,#sl-jewelry-rhino .sl-rhino-retry{min-height:34px;padding:5px 9px;margin:0;border:1px solid #bda466;border-radius:8px;background:#302a34;color:#f6d48f;font:600 12px/1.4 system-ui,sans-serif;cursor:pointer}
#sl-jewelry-rhino a{color:#f4cd82;text-decoration:underline;overflow-wrap:anywhere}
#sl-jewelry-rhino .sl-rhino-note{border:1px solid #b8975766;border-radius:10px;padding:8px 12px;margin:12px 0;background:#352b305e}
#sl-jewelry-rhino .sl-rhino-links{display:flex;flex-wrap:wrap;gap:7px 12px;list-style:none;padding:0;margin:8px 0;font:500 12px/1.4 system-ui,sans-serif}
#sl-jewelry-rhino :is(summary,button,a,input,select):focus-visible{outline:2px solid #ffe3a0;outline-offset:2px}
@media(max-width:650px){#sl-jewelry-rhino .sl-rhino-body{padding:10px 8px}#sl-jewelry-rhino .sl-rhino-toolbar{gap:7px}#sl-jewelry-rhino input{flex:1 1 100%}#sl-jewelry-rhino select{flex:1 1 130px}#sl-jewelry-rhino table,#sl-jewelry-rhino tbody{display:block}#sl-jewelry-rhino thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#sl-jewelry-rhino tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;border-bottom:1px solid #b8975755;padding:8px}#sl-jewelry-rhino tr:last-child{border-bottom:0}#sl-jewelry-rhino td{display:block;padding:3px 4px;border:0;min-width:0;font-size:13px}#sl-jewelry-rhino td::before{content:attr(data-label);display:block;color:#eac983;font:650 11px/1.4 system-ui,sans-serif;margin-bottom:6px}#sl-jewelry-rhino td:nth-child(3){grid-column:1/-1;border-top:1px solid #b8975738;padding-top:7px}#sl-jewelry-rhino .sl-rhino-copy{min-height:40px}}
`;
const el=(tag,cls='',txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const str=x=>typeof x==='string'&&x.trim().length>0;
function valid(data){
 if(!data||!Array.isArray(data.rows)||data.rows.length!==64||!data.locale||!fields.every(k=>str(data.locale.ui?.[k])))return false;
 const keys=new Set();for(const row of data.rows){if(!Array.isArray(row)||row.length!==5||row.some(x=>typeof x!=='string')||!str(row[0])||keys.has(row[0])||!groups.includes(row[1])||!(row[2]||row[3]||row[4])||!str(data.locale.descriptions?.[row[0]]))return false;keys.add(row[0])}return keys.size===64;
}
function normalize(x){return String(x||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/⌘/g,'cmd').replace(/\bcommand\b/g,'cmd').replace(/\bcontrol\b/g,'ctrl').replace(/\s+/g,' ').trim()}
function keycaps(value){
 const box=el('div','sl-rhino-keycaps');if(!value){box.textContent='—';return box}
 const parts=value.split(/(\+|\s+\/\s+)/);
 for(const part of parts){if(!part.trim())continue;if(part==='+'||part.trim()==='/'){const span=el('span','',part.trim());span.setAttribute('aria-hidden','true');box.append(span)}else box.append(el('kbd','',part.trim()))}return box
}
let instance;
function mount({client,state,uid,language='en'}){
 if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
 if(instance)instance.destroy();
 const root=el('details');root.id='sl-jewelry-rhino';root.hidden=true;
 const head=el('summary','','⌨ Rhino 8'),body=el('div','sl-rhino-body'),status=el('p'),retry=el('button','sl-rhino-retry'),content=el('div');
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;body.append(status,retry,content);root.append(head,body);
 const css=el('style');css.textContent=style;document.head.append(css);
 let allowed=false,dead=false,seq=0,kNow='',data=null,busy=false,lastState=null,query='',group='all',os=/mac/i.test(String(navigator.platform||navigator.userAgent||''))?'mac':'win',scheduled=false;
 const lang=()=>{let k=String(document.documentElement.lang||language||'en').toLowerCase().split('-')[0];if(k==='nb')k='no';return Object.hasOwn(transient,k)?k:'en'};
 function place(){
   if(dead||!allowed)return;
   const target=location.hash==='#software'?document.querySelector('#jewelry-software'):document.querySelector('[data-lesson="rhino"] .sl-jw-body');
   if(target&&root.parentElement!==target)target.append(root);
 }
 function schedule(){if(scheduled||dead)return;scheduled=true;queueMicrotask(()=>{scheduled=false;place()})}
 function hide(){seq++;allowed=busy=false;data=null;kNow='';lastState=null;query='';group='all';root.hidden=true;root.open=false;content.replaceChildren();status.textContent='';retry.hidden=true;root.remove()}
 async function ownSession(){const {data:s,error}=await client.auth.getSession();if(error||s?.session?.user?.id!==uid||s.session.user.is_anonymous)throw Error('Access unavailable')}
 async function copyCommand(value,button,ui){const primary=value.split(/\s+\/\s+/)[0].trim();if(!primary||!allowed||dead)return;try{if(!navigator.clipboard)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(primary);if(!allowed||dead||!button.isConnected)return;button.textContent=ui.copied;setTimeout(()=>{if(button.isConnected)button.textContent='⧉ '+ui.copy},1300)}catch(_){/* Command remains visible and selectable. */}}
 function render(){
  if(!data)return;
  const ui=data.locale.ui;head.textContent='⌨ '+ui.title;status.textContent='';retry.hidden=true;content.replaceChildren();
  const intro=el('p','',ui.intro),toolbar=el('div','sl-rhino-toolbar'),osControls=el('div','sl-rhino-os'),win=el('button','','Windows'),mac=el('button','','macOS');
  win.type=mac.type='button';osControls.append(win,mac);
  const search=el('input');search.type='search';search.placeholder=ui.search;search.value=query;search.setAttribute('aria-label',ui.search);
  const filter=el('select');filter.setAttribute('aria-label',ui.all);for(const value of ['all',...groups]){const option=el('option','',ui[value]);option.value=value;filter.append(option)}filter.value=group;
  toolbar.append(search,osControls,filter);
  const count=el('p','sl-rhino-count');count.setAttribute('aria-live','polite');
  const empty=el('p','',ui.none);empty.hidden=true;
  const table=el('table');table.setAttribute('aria-label',ui.title);
  const thead=el('thead'),hrow=el('tr');for(const k of ['key','command','action']){const th=el('th','',ui[k]);th.scope='col';hrow.append(th)}thead.append(hrow);
  const tbody=el('tbody');table.append(thead,tbody);
  const note=el('div','sl-rhino-note');note.append(el('p','',ui.note),el('p','',ui.settings));
  const sourceTitle=el('h3','',ui.sources),links=el('ul','sl-rhino-links');for(const [label,url] of sources){const li=el('li'),a=el('a','',label+' ↗');a.href=url;a.rel='noopener noreferrer';a.target='_blank';li.append(a);links.append(li)}
  content.append(intro,toolbar,count,empty,table,note,sourceTitle,links);
  function draw(){if(!allowed||dead||!data)return;win.setAttribute('aria-pressed',String(os==='win'));mac.setAttribute('aria-pressed',String(os==='mac'));tbody.replaceChildren();
   const terms=normalize(query).split(' ').filter(Boolean);const matching=data.rows.filter(r=>(group==='all'||r[1]===group)&&terms.every(q=>normalize([r[0],r[2],r[3],r[4],data.locale.descriptions[r[0]]].join(' ')).includes(q)));
   count.textContent=matching.length+' / '+data.rows.length;empty.hidden=matching.length!==0;table.hidden=matching.length===0;
   for(const row of matching){
    const tr=el('tr'),key=el('td'),cmd=el('td'),action=el('td','',data.locale.descriptions[row[0]]);
    key.setAttribute('data-label',ui.key);cmd.setAttribute('data-label',ui.command);action.setAttribute('data-label',ui.action);
    key.append(keycaps(row[os==='mac'?3:2]));
    if(row[4]){const code=el('code','',row[4]);const button=el('button','sl-rhino-copy','⧉ '+ui.copy);button.type='button';button.setAttribute('aria-label',ui.copy+' · '+row[4].split(/\s+\/\s+/)[0].trim());button.onclick=()=>copyCommand(row[4],button,ui);cmd.append(code,button)}else cmd.textContent='—';
    tr.append(key,cmd,action);tbody.append(tr)
   }
  }
  win.onclick=()=>{os='win';draw()};mac.onclick=()=>{os='mac';draw()};search.addEventListener('input',()=>{query=search.value;draw()});filter.addEventListener('change',()=>{group=filter.value;draw()});draw()
 }
 async function sync(next,force=false){
   if(dead)return;if(!(next?.admin||next?.access?.includes('jewelry'))){hide();return}
   allowed=true;lastState=next;place();const k=lang(),t=transient[k];
   if(!force&&k===kNow&&(data||busy))return;
   kNow=k;data=null;busy=true;const token=++seq;root.hidden=false;head.textContent='⌨ Rhino 8';content.replaceChildren();status.textContent=t[0];retry.textContent=t[2];retry.hidden=true;
   try{await ownSession();if(token!==seq||dead||!allowed)return;
     const r=await client.from('sl_jewelry_rhino_shortcuts').select('rows,locale:locales->'+k).eq('id',1).maybeSingle();
     if(token!==seq||dead||!allowed)return;if(r.error||!valid(r.data))throw Error('Reference unavailable');data=r.data;render();place()
   }catch(_){if(token===seq&&!dead&&allowed){status.textContent=t[1];retry.hidden=false}}
   finally{if(token===seq)busy=false}
 }
 retry.onclick=()=>sync(lastState,true);
 const languageObserver=new MutationObserver(()=>{if(lastState&&allowed)sync(lastState)});languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 const mutation=new MutationObserver(schedule);mutation.observe(document.querySelector('.jewelry-panel')||document.body,{childList:true,subtree:true});
 window.addEventListener('hashchange',place);
 instance={sync,hide,place,destroy(){dead=true;hide();window.removeEventListener('hashchange',place);languageObserver.disconnect();mutation.disconnect();css.remove()}};
 sync(state)
}
window.SLJewelryRhino={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()},place(){instance?.place()}};
})();
