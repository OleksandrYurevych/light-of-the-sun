/* Informational planned concept only; no network/device API or account access. */
(function(g,d){'use strict';if(g.SLHomeArchitecture)return;
const packs=Object.freeze({...g.SLHomeArchitectureA,...g.SLHomeArchitectureB});
const supported=Object.keys(packs).filter(k=>Array.isArray(packs[k])&&packs[k].length===11&&packs[k].every(x=>typeof x==='string'&&x.trim()));
const locale=()=>{const k=String(d.documentElement.lang||'en').toLowerCase().split('-')[0].replace(/^nb$/,'no').replace(/^tl$/,'fil');return supported.includes(k)?k:'en'};
const make=(tag,cls,txt)=>{const n=d.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const icon=txt=>{const n=make('span','sh-arch-symbol',txt);n.setAttribute('aria-hidden','true');return n};
let root=null,last='',panel=null,waiting=null;
function render(){if(!root)return;const k=locale(),copy=packs[k]||packs.en;if(!copy||k===last)return;last=k;root.lang=k;root.dir=['ar','he','fa','ur'].includes(k)?'rtl':'ltr';
const title=make('h3','',copy[0]);title.id='sl-home-architecture-heading';const heading=make('div','sh-arch-heading');heading.append(icon('🏡'),title);
const disclaimer=make('p','sh-arch-disclaimer',copy[1]);const flow=make('ol','sh-arch-flow');flow.setAttribute('aria-label',copy[0]);
const cards=[['phones','📱',2,3],['local','🖥️',4,5],['remote','🔐',6,7],['power','🔋',8,9]];
for(const [kind,symbol,h,p] of cards){const li=make('li','sh-arch-card sh-arch-'+kind),body=make('div','sh-arch-body');body.append(make('h4','',copy[h]),make('p','',copy[p]));li.append(icon(symbol),body);flow.append(li)}
const refs=make('div','sh-arch-refs'),links=make('div','sh-arch-links');refs.append(make('h4','',copy[10]),links);
for(const [brand,idx,url] of [['Home Assistant',4,'https://www.home-assistant.io/faq/works-without-internet/'],['Home Assistant',6,'https://www.home-assistant.io/docs/configuration/remote/'],['U.S. DOE',8,'https://www.energy.gov/cmei/systems/solar-and-resilience-basics']]){const a=make('a','',brand+' · '+copy[idx]+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a)}
root.replaceChildren(heading,disclaimer,flow,refs)}
function insert(){if(!panel||!root||root.parentNode===panel)return;const anchor=panel.querySelector(':scope > .sun-concept-flow')||panel.querySelector(':scope > .sun-concept-grid');if(anchor)anchor.after(root);else panel.append(root)}
function mount(){panel=d.getElementById('smart-home-sun-concepts');if(!panel)return false;root=make('section','sh-home-architecture');root.id='sl-home-architecture';root.setAttribute('aria-labelledby','sl-home-architecture-heading');root.dataset.planned='true';insert();render();new MutationObserver(()=>{insert();render()}).observe(panel,{childList:true});new MutationObserver(()=>{insert();render()}).observe(d.documentElement,{attributes:true,attributeFilter:['lang','dir']});return true}
if(!mount()){const main=d.querySelector('main');if(main){waiting=new MutationObserver(()=>{if(mount())waiting.disconnect()});waiting.observe(main,{childList:true})}}
g.SLHomeArchitecture=Object.freeze({locales:Object.freeze(supported)});
})(window,document);