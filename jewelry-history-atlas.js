/* Jewelry history: localized, course-protected visual timeline. No lesson text or images in the public module. */
(()=>{'use strict';
const IDS=['origins','mesopotamia','hellenic','roman','americas','jade','fatimid','medieval','renaissance','victorian','artdeco','modern'];
const GROUPS=[0,1,1,1,1,2,2,2,2,3,3,4];
const TABLE='sl_jewelry_history_atlas';
const validArt=s=>typeof s==='string'&&s.length>=100&&s.length<=800000&&s.length%4===0&&/^UklGR[A-Za-z0-9+/]+={0,2}$/.test(s);
const sourceOK=s=>{try{const u=new URL(s);return u.protocol==='https:'&&['www.metmuseum.org','www.vam.ac.uk','humanorigins.si.edu','collections.penn.museum'].includes(u.hostname)?u.href:null}catch(_){return null}};
const node=(tag,cl='',txt)=>{const n=document.createElement(tag);if(cl)n.className=cl;if(txt!==undefined)n.textContent=txt;return n};
const locale=()=>{const l=(document.documentElement.lang||'en').toLowerCase().split('-')[0];return l==='nb'?'no':/^[a-z]{2}$/.test(l)?l:'en'};
let instance;
function mount({client,state,uid}){
 if(!client||!uid||document.documentElement.dataset.courseUser!==uid)return;
 instance?.destroy();
 const panel=document.querySelector('#jewelry-foundation-panel');if(!panel)return;
 const style=node('style');style.textContent=`
 #jewelry-foundation-panel .sl-ha-note{margin:16px 0 20px;padding:14px 16px;border:1px solid #ba9760;border-radius:13px;background:linear-gradient(135deg,#32231de6,#1c1824e8);color:#f6e4ba}
 #jewelry-foundation-panel .sl-ha-note h3{font-family:Georgia,serif;color:#ffe1a4;margin:0 0 6px}
 #jewelry-foundation-panel .sl-ha-note p{font-size:13px;line-height:1.5}
 #jewelry-foundation-panel .sl-ha-group{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:7px 0 17px}
 #jewelry-foundation-panel .sl-ha-card{min-width:0;display:flex;flex-direction:column;align-items:stretch;text-align:start;padding:14px;background:linear-gradient(140deg,#32251ee6,#201b29);border:1px solid #b28b4b80;border-radius:15px;box-shadow:0 9px 24px #0003}
 #jewelry-foundation-panel .sl-ha-card h4{margin:0 0 10px;color:#f6d597;font-size:clamp(15px,2vw,18px);font-weight:750;line-height:1.35;overflow-wrap:anywhere}
 #jewelry-foundation-panel .sl-ha-card p{font-size:clamp(14px,1.8vw,16px);line-height:1.55;margin:11px 0 6px}
 #jewelry-foundation-panel .sl-ha-photo{position:relative;display:block;width:100%;padding:0;border:1px solid #c8a16b75;border-radius:11px;overflow:hidden;background:#191520}
 #jewelry-foundation-panel .sl-ha-photo img{width:100%;height:auto;aspect-ratio:1/1;object-fit:contain;display:block}
 #jewelry-foundation-panel .sl-ha-ai{position:absolute;inset-inline-start:7px;top:7px;background:#21172cdd;border-radius:6px;color:#f8dda5;padding:3px 7px;font:600 11px/1.2 system-ui}
 #jewelry-foundation-panel .sl-ha-plus{position:absolute;inset-inline-end:7px;bottom:7px;font:600 19px/1 system-ui;padding:5px;border-radius:50%;background:#231525d9;color:#f9dc9c}
 #jewelry-foundation-panel .sl-ha-reference{color:#f0c675;font-size:.78rem;text-decoration:underline;margin-top:auto;padding-top:7px;overflow-wrap:anywhere}
 #jewelry-foundation-panel .sl-ha-existing-name{display:block;color:#f5d58d;padding:8px 10px;text-align:start;font-size:clamp(14px,1.7vw,17px)}
 .sl-ha-dialog{max-width:min(94vw,780px);max-height:92vh;background:#211a24;color:#f6dca5;border:1px solid #c49b5f;border-radius:14px;padding:12px}
 .sl-ha-dialog img{display:block;max-width:100%;max-height:72vh;object-fit:contain;margin:auto}
 .sl-ha-dialog button{float:inline-end}
 @media(max-width:560px){#jewelry-foundation-panel .sl-ha-group{grid-template-columns:minmax(0,1fr);gap:10px}#jewelry-foundation-panel .sl-ha-card{padding:10px}}
 `;document.head.append(style);
 let allowed=false,dead=false,generation=0,scheduled=false,target=null,lang='',loading=false,io=null,dialog=null;
 const generated=new Set(),moved=new Map(),cache=new Map(),pending=new Map();
 const route=()=>location.hash==='#history';
 const current=gen=>allowed&&!dead&&generation===gen&&route()&&!panel.hidden&&document.documentElement.dataset.courseUser===uid;
 async function ownSession(){const {data,error}=await client.auth.getSession();if(error||data?.session?.user?.id!==uid||data.session.user.is_anonymous)throw Error('access')}
 function cleanup(){
  generation++;loading=false;target=null;lang='';io?.disconnect();io=null;
  if(dialog?.open)dialog.close();dialog?.querySelector('img')?.removeAttribute('src');
  for(const group of generated){group.querySelectorAll('img').forEach(im=>im.removeAttribute('src'));group.remove()}generated.clear();
  for(const [name,cap] of moved){if(name.isConnected&&cap.isConnected){name.classList.remove('sl-ha-existing-name');cap.prepend(name)}}moved.clear();cache.clear();pending.clear();
 }
 function image(id,gen){if(!current(gen))return Promise.resolve(null);if(cache.has(id))return Promise.resolve(cache.get(id));if(pending.has(id))return pending.get(id);
  const work=(async()=>{await ownSession();if(!current(gen))return null;const r=await client.from(TABLE).select('art_webp_base64').eq('id',id).maybeSingle();if(!current(gen)||r.error||!validArt(r.data?.art_webp_base64))return null;const src='data:image/webp;base64,'+r.data.art_webp_base64;cache.set(id,src);return src})().catch(()=>null).finally(()=>{if(pending.get(id)===work)pending.delete(id)});pending.set(id,work);return work;
 }
 function zoom(src,title){if(!src||!current(generation))return;if(!dialog){dialog=node('dialog','sl-ha-dialog');const close=node('button','','×'),h=node('h3'),im=node('img');close.type='button';close.addEventListener('click',()=>dialog.close());dialog.append(close,h,im);dialog.addEventListener('close',()=>im.removeAttribute('src'));document.body.append(dialog)}dialog.querySelector('h3').textContent=title;const im=dialog.querySelector('img');im.alt=title;im.src=src;if(!dialog.open)dialog.showModal()}
 function loadPhoto(im,gen){if(!current(gen)||!im.isConnected||im.dataset.busy||im.getAttribute('src'))return;im.dataset.busy='1';image(im.dataset.historyId,gen).then(src=>{delete im.dataset.busy;if(src&&current(gen)&&im.isConnected){im.src=src;im.closest('button').querySelector('.sl-ha-plus').textContent='+'}})}
 function moveNames(article){for(const cap of article.querySelectorAll('.foundation-photo figcaption')){const n=cap.querySelector('.foundation-photo-name');const fig=cap.closest('figure');if(!n||!fig||moved.has(n))continue;moved.set(n,cap);n.classList.add('sl-ha-existing-name');fig.prepend(n)}}
 function render(rows,article,gen){
  if(!current(gen)||!article.isConnected)return;
  const paragraphs=[...article.children].filter(x=>x.tagName==='SECTION');
  if(paragraphs.length!==5||rows.length!==IDS.length)throw Error('history structure');
  const lead=article.querySelector('.foundation-lead'),meta=rows[0].meta;
  const note=node('div','sl-ha-note');note.append(node('h3','',meta[0]),node('p','',meta[1]));(lead||article.firstElementChild).after(note);generated.add(note);
  moveNames(article);
  if(typeof IntersectionObserver==='function')io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io?.unobserve(e.target);loadPhoto(e.target,gen)}},{rootMargin:'100px'});
  const groups=paragraphs.map(()=>node('div','sl-ha-group'));
  rows.forEach((row,i)=>{
   const group=groups[GROUPS[i]],card=node('div','sl-ha-card');card.dataset.historyId=row.id;
   const title=node('h4','',row.lesson.title),p=node('p','',row.lesson.body),button=node('button','sl-ha-photo'),im=node('img'),ai=node('span','sl-ha-ai','AI'),plus=node('span','sl-ha-plus','…');
   button.type='button';button.setAttribute('aria-label',row.lesson.title);im.alt=row.lesson.title;im.loading='lazy';im.decoding='async';im.draggable=false;im.dataset.historyId=row.id;ai.setAttribute('aria-label',meta[1]);plus.setAttribute('aria-hidden','true');button.append(im,ai,plus);
   button.addEventListener('click',()=>{const src=im.getAttribute('src');if(src)zoom(src,row.lesson.title);else loadPhoto(im,gen)});
   im.addEventListener('error',()=>{im.removeAttribute('src');plus.textContent='↻'});
   const a=node('a','sl-ha-reference',meta[2]+' ↗');a.href=sourceOK(row.source_url);a.target='_blank';a.rel='noopener noreferrer';card.append(title,button,p,a);group.append(card);
  });
  groups.forEach((g,i)=>{if(!g.children.length)return;paragraphs[i].after(g);generated.add(g);for(const im of g.querySelectorAll('img')){if(io)io.observe(im);else loadPhoto(im,gen)}});
 }
 async function scan(){
  scheduled=false;if(!allowed||dead)return;
  if(!route()||panel.hidden){if(target||generated.size)cleanup();return}
  const article=panel.querySelector('.foundation-article'),k=locale();if(!article)return;
  if(article===target&&lang===k&&(loading||generated.size))return;
  cleanup();target=article;lang=k;loading=true;const gen=generation;
  try{
   await ownSession();if(!current(gen))return;
   const {data,error}=await client.from(TABLE).select('id,position,lesson:locales->'+k+',meta:ui->'+k+',source_url').order('position',{ascending:true});
   if(!current(gen)||article!==target||!article.isConnected)return;
   if(error||!Array.isArray(data)||data.length!==IDS.length||data.some((r,i)=>r.id!==IDS[i]||r.position!==i+1||!r.lesson?.title||!r.lesson?.body||!Array.isArray(r.meta)||r.meta.length!==3||!sourceOK(r.source_url)))throw Error('Incomplete history');
   render(data,article,gen);
  }catch(_){if(current(gen)&&article===target){const retry=node('button','sl-ha-note','↻');retry.type='button';retry.onclick=()=>{cleanup();schedule()};article.append(retry);generated.add(retry)}}finally{if(gen===generation)loading=false}
 }
 function schedule(){if(!allowed||dead||scheduled)return;scheduled=true;Promise.resolve().then(scan)}
 function hide(){allowed=false;cleanup()}
 function sync(st){if(dead)return;if(!(st?.admin||st?.access?.includes('jewelry')||st?.roles?.includes('teacher'))){hide();return}allowed=true;schedule()}
 const observer=new MutationObserver(schedule);observer.observe(panel,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});const langObserver=new MutationObserver(schedule);langObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});window.addEventListener('hashchange',schedule);
 instance={sync,hide,destroy(){hide();dead=true;observer.disconnect();langObserver.disconnect();window.removeEventListener('hashchange',schedule);dialog?.remove();style.remove()}};
 sync(state);
}
window.SLJewelryHistoryAtlas={mount,sync(st){instance?.sync(st)},hide(){instance?.hide()}};
})();