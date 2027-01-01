/* Fire protection information only; no device APIs, actions, alarms or suppression endpoints. */
(function(g,d){'use strict';if(g.SLHomeFireSafety)return;
const packs=Object.freeze({...g.SLHomeFireSafetyA,...g.SLHomeFireSafetyB});
const supported=Object.keys(packs).filter(k=>Array.isArray(packs[k])&&packs[k].length===11&&packs[k].every(s=>typeof s==='string'&&s.trim()));
const locale=()=>{const k=String(d.documentElement.lang||'en').toLowerCase().split('-')[0].replace(/^nb$/,'no').replace(/^tl$/,'fil');return supported.includes(k)?k:'en'};
const make=(tag,cls,txt)=>{const n=d.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const icon=txt=>{const n=make('span','sh-fire-icon',txt);n.setAttribute('aria-hidden','true');return n};
let root=null,panel=null,last='',waiting=null;
function render(){if(!root)return;const k=locale(),copy=packs[k]||packs.en;if(!copy||last===k)return;last=k;root.lang=k;root.dir=['ar','he','fa','ur'].includes(k)?'rtl':'ltr';
const title=make('h3','',copy[0]);title.id='sl-home-fire-safety-heading';const heading=make('div','sh-fire-heading');heading.append(icon('🛡️'),title);
const note=make('p','sh-fire-note',copy[1]),flow=make('ol','sh-fire-flow');flow.setAttribute('aria-label',copy[0]);
for(const [key,symbol,h,p] of [['detect','🚨',2,3],['suppress','🧯',4,5],['status','📱',6,7],['escape','🚪',8,9]]){const li=make('li','sh-fire-card sh-fire-'+key),body=make('div','sh-fire-body');body.append(make('h4','',copy[h]),make('p','',copy[p]));li.append(icon(symbol),body);flow.append(li)}
const refs=make('div','sh-fire-refs'),links=make('div','sh-fire-links');refs.append(make('h4','',copy[10]),links);
for(const [index,url] of [[2,'https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/'],[4,'https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/home-fire-sprinklers/'],[8,'https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/home-fire-escape-plans/']]){const a=make('a','','USFA · '+copy[index]+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a)}
root.replaceChildren(heading,note,flow,refs)}
function insert(){if(!root||!panel)return;const anchor=panel.querySelector(':scope > #sl-home-architecture')||panel.querySelector(':scope > .sun-concept-flow')||panel.querySelector(':scope > .sun-concept-grid');if(anchor){if(root.parentNode!==panel||root.previousElementSibling!==anchor)anchor.after(root)}else if(root.parentNode!==panel)panel.append(root)}
function mount(){panel=d.getElementById('smart-home-sun-concepts');if(!panel)return false;root=make('section','sh-home-fire-safety');root.id='sl-home-fire-safety';root.dataset.planned='true';root.setAttribute('aria-labelledby','sl-home-fire-safety-heading');insert();render();new MutationObserver(()=>{insert();render()}).observe(panel,{childList:true});new MutationObserver(()=>{insert();render()}).observe(d.documentElement,{attributes:true,attributeFilter:['lang','dir']});return true}
if(!mount()){const main=d.querySelector('main');if(main){waiting=new MutationObserver(()=>{if(mount())waiting.disconnect()});waiting.observe(main,{childList:true})}}
g.SLHomeFireSafety=Object.freeze({locales:Object.freeze(supported)});
})(window,document);