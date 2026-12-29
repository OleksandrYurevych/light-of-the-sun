/* List scenery: independent decorative view only. Three AI-generated photo sheets,
   12 individual 16:9 scenes, cropped to the viewport without neighboring tiles. */
(() => {
  'use strict';
  const doc=document, body=doc.body, script=doc.currentScript;
  if(!body||!script||doc.getElementById('sl-list-scenes')) return;
  const base=new URL('./assets/list-finance/',script.src), period=54000;
  const atlas=['vault-cash-crypto.png','banking-currency-ledger.png','finance-city-coins.png'];
  const scenes=[
    ['gold-vault',0,0,0],['gold-bars',0,1,0],['cash-bundles',0,0,1],['bitcoin-desk',0,1,1],
    ['private-bank',1,0,0],['world-currencies',1,1,0],['digital-currencies',1,0,1],['accounting-desk',1,1,1],
    ['financial-city',2,0,0],['golden-coins',2,1,0],['bitcoin-ethereum',2,0,1],['vintage-bank',2,1,1]
  ];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const stage=doc.createElement('div'); stage.id='sl-list-scenes'; stage.setAttribute('aria-hidden','true');
  const layers=[0,1].map(()=>{const el=doc.createElement('div');el.className='sl-list-scene';stage.append(el);return el;});
  body.prepend(stage);
  const artCredit=doc.createElement('small'); artCredit.className='sl-list-art-credit';
  const translations={en:'Decorative backgrounds · AI-generated illustrations',ru:'Декоративные фоны · иллюстрации ИИ',uk:'Декоративні фони · ілюстрації ШІ',pl:'Tła dekoracyjne · ilustracje AI',ro:'Fundaluri decorative · ilustrații AI',de:'Dekorative Hintergründe · KI-Illustrationen',fr:'Fonds décoratifs · illustrations IA',es:'Fondos decorativos · ilustraciones IA',it:'Sfondi decorativi · illustrazioni IA',pt:'Fundos decorativos · ilustrações IA',ar:'خلفيات زخرفية · رسوم مولّدة بالذكاء الاصطناعي',hy:'Դեկորատիվ ֆոն · ԱԲ նկարազարդումներ',ka:'დეკორატიული ფონი · AI ილუსტრაციები',zh:'装饰背景 · AI 生成插图',ja:'装飾背景 · AI生成イラスト',ko:'장식 배경 · AI 생성 이미지',tr:'Dekoratif arka planlar · Yapay zekâ çizimleri',he:'רקע דקורטיבי · איור בינה מלאכותית',hi:'सजावटी पृष्ठभूमि · AI चित्र',sv:'Dekorativa bakgrunder · AI-illustrationer',no:'Dekorative bakgrunner · KI-illustrasjoner',da:'Dekorative baggrunde · AI-illustrationer',fi:'Koristeelliset taustat · tekoälykuvitukset',nl:'Decoratieve achtergronden · AI-illustraties',cs:'Dekorativní pozadí · ilustrace AI',sk:'Dekoratívne pozadia · ilustrácie AI',hu:'Dekoratív hátterek · MI-illusztrációk',bg:'Декоративни фонове · AI илюстрации',el:'Διακοσμητικά φόντα · εικονογραφήσεις AI',vi:'Hình nền trang trí · minh họa AI',th:'พื้นหลังตกแต่ง · ภาพประกอบ AI',id:'Latar dekoratif · ilustrasi AI',bn:'সাজানো পটভূমি · AI চিত্র',fa:'پس‌زمینه‌های تزئینی · تصویرسازی هوش مصنوعی',ur:'آرائشی پس منظر · AI تصاویر',sr:'Декоративне позадине · AI илустрације',az:'Dekorativ fonlar · AI illüstrasiyaları',kk:'Сәндік фондар · AI иллюстрациялары',fil:'Pandekorasyong background · ilustrasyong AI',sw:'Mandharinyuma ya mapambo · vielelezo vya AI'};
  function credit(){const lng=(doc.documentElement.lang||'en').toLowerCase().split(/[-_]/)[0]; artCredit.textContent=translations[lng]||translations.en;}
  credit(); doc.querySelector('footer')?.append(artCredit);
  new MutationObserver(credit).observe(doc.documentElement,{attributes:true,attributeFilter:['lang']});
  let current=-1,front=0,timer=0,paused=false,token=0,dead=false;
  const cache=new Map();
  const load=async (sheet) => {
    if(cache.has(sheet)) return cache.get(sheet);
    const p=new Promise((resolve,reject)=>{
      const img=new Image();img.decoding='async';img.onload=()=>resolve({width:img.naturalWidth,height:img.naturalHeight,url:img.src});img.onerror=reject;img.src=new URL(atlas[sheet],base).href;
    });
    cache.set(sheet,p);p.catch(()=>cache.delete(sheet));return p;
  };
  function fit(el,scene,img) {
    const w=stage.clientWidth||innerWidth,h=stage.clientHeight||innerHeight;
    const halfW=img.width/2,halfH=img.height/2,trim=2;
    const sx=scene[2]*halfW+trim,sy=scene[3]*halfH+trim,tw=halfW-2*trim,th=halfH-2*trim;
    const scale=Math.max(w/tw,h/th);
    el.style.backgroundImage='url("'+img.url+'")';
    el.style.backgroundSize=(img.width*scale)+'px '+(img.height*scale)+'px';
    el.style.backgroundPosition=((w-tw*scale)/2-sx*scale)+'px '+((h-th*scale)/2-sy*scale)+'px';
    el._listScene={scene,img};
  }
  function resize(){for(const layer of layers){const data=layer._listScene;if(data)fit(layer,data.scene,data.img);}}
  addEventListener('resize',resize,{passive:true});
  if('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  function eligible(){return !dead&&!paused&&!reduced.matches&&doc.visibilityState!=='hidden';}
  function schedule(){
    clearTimeout(timer);
    if(!eligible())return;
    if(!navigator.connection?.saveData){const next=scenes[(current+1)%scenes.length];load(next[1]).catch(()=>{});}
    timer=setTimeout(()=>advance((current+1)%scenes.length),period);
  }
  async function advance(start) {
    const my=++token;clearTimeout(timer);
    for(let i=0;i<scenes.length;i++){
      const index=(start+i)%scenes.length,scene=scenes[index];
      try{
        const img=await load(scene[1]);
        if(my!==token||dead)return;
        if(current!==-1&&!eligible())return;
        const target=current===-1?front:1-front;
        fit(layers[target],scene,img);
        if(current===-1){ // Initial photograph appears without a black fade.
          layers[target].style.transition='none';
          layers[target].classList.add('is-visible');
          requestAnimationFrame(()=>requestAnimationFrame(()=>layers[target].style.removeProperty('transition')));
        } else {
          layers[target].classList.add('is-visible');
          layers[front].classList.remove('is-visible');
        }
        front=target;current=index;body.dataset.listScene=scene[0];
        schedule();return;
      }catch(_){if(my!==token||dead)return;}
    }
    // Leave the last good artwork or neutral backdrop if all assets are offline.
    if(eligible())timer=setTimeout(()=>advance(current>=0?(current+1)%scenes.length:start),period);
  }
  function refresh(){clearTimeout(timer);if(!eligible()&&current!==-1){token++;return;}if(current===-1)advance(initial);else schedule();}
  const query=new URLSearchParams(location.search).get('scene');
  const initial=Math.max(0,scenes.findIndex(s=>s[0]===query));
  doc.addEventListener('visibilitychange',refresh);
  if(reduced.addEventListener)reduced.addEventListener('change',refresh);else reduced.addListener?.(refresh);
  addEventListener('pagehide',()=>{paused=true;token++;clearTimeout(timer);});
  addEventListener('pageshow',()=>{paused=false;if(current<0&&!dead)advance(initial);else schedule();});
  advance(initial);
})();
