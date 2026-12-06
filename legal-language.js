(()=>{'use strict';
const key='sl-portal-legal-language',data=window.slLegalTranslations||{},langs={en:'English',uk:'Українська',ru:'Русский'};
const nav=document.querySelector('footer nav');if(!nav)return;
const main=document.querySelector('main.legal'),page=location.pathname.endsWith('privacy.html')?'privacy':location.pathname.endsWith('terms.html')?'terms':null;
const nodes=main?[...main.querySelectorAll('h1,h2,p')]:[],original=nodes.map(n=>n.innerHTML),links=[...nav.querySelectorAll('a')],originalNav=links.map(n=>n.textContent);
let current='en';try{const q=new URL(location.href).searchParams.get('lang');const saved=localStorage.getItem(key);const browser=(navigator.language||'en').split('-')[0];current=[q,saved,browser].find(x=>Object.hasOwn(langs,x))||'en'}catch(_){}
const box=document.createElement('div');box.style.cssText='margin:10px auto;text-align:center';const select=document.createElement('select');select.setAttribute('aria-label','Language');select.style.cssText='font:inherit;color:#f4c66d;background:#191622;border:1px solid #b48b45;border-radius:8px;padding:6px 10px;max-width:100%';for(const [id,name] of Object.entries(langs)){const o=document.createElement('option');o.value=id;o.textContent=name;select.append(o)}box.append(select);if(main)main.prepend(box);else nav.before(box);
function apply(l){current=l;select.value=l;try{localStorage.setItem(key,l)}catch(_){}if(main)document.documentElement.lang=l;const d=data[l];const translated=d?.[page];if(main&&page){const content=translated?.length===nodes.length?translated:original;nodes.forEach((n,i)=>n.innerHTML=content[i]);document.title=nodes[0].textContent+' | Light of the Sun'}links.forEach((a,i)=>a.textContent=d?.nav[i]||originalNav[i]);}
select.onchange=()=>apply(select.value);apply(current);
})();