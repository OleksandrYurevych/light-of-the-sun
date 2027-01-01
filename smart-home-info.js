/* Presentation only: accessible decorative icons and emphasis for existing localized copy. */
(function(d){'use strict';
 const icons=[['📶','🧩','💡','📱','🔐'],['🌐','🎙️','☀️','🌡️','♨️','🔋'],['🖥️','🎛️','📹','🌦️','⚡'],['🎓','📺','👥','🐾','🔔','💚','🥗']];
 const cardIcons=['📊','🏠','♿'];
 function badge(icon){const n=d.createElement('span');n.className='sh-info-badge';n.setAttribute('aria-hidden','true');n.textContent=icon;return n}
 function leadEnd(value){
   // Prefer the translated topic phrase before a colon. Preserve exact characters and punctuation.
   const lead=value.search(/[:：]/u);if(lead>=2&&lead<=75)return lead+1;
   const sentence=value.search(/[.!?。！？؟]/u);if(sentence>=3&&sentence<=100)return sentence+1;
   try{
     const seg=new Intl.Segmenter(d.documentElement.lang||undefined,{granularity:'word'});
     let n=0;for(const item of seg.segment(value)){if(!item.isWordLike)continue;n++;if(n>=5)return item.index+item.segment.length}
     return value.length;
   }catch(_){
     const words=[...value.matchAll(/\S+/gu)];return words.length>=5?words[4].index+words[4][0].length:Math.min(value.length,75);
   }
 }
 function formatText(n){if(n.querySelector('.sh-info-copy'))return;const value=n.textContent;if(!value.trim())return;
   const wrap=d.createElement('span');wrap.className='sh-info-copy';
   const strong=d.createElement('strong');strong.className='sh-info-lead';const end=leadEnd(value);
   strong.textContent=value.slice(0,end);wrap.append(strong,d.createTextNode(value.slice(end)));n.replaceChildren(wrap)
 }
 function decorate(root){
   root.querySelectorAll(':scope > h2').forEach((n,i)=>{if(!n.querySelector('.sh-info-badge')){const text=d.createElement('span');text.textContent=n.textContent;n.replaceChildren(badge(i===0?'🔌':'🏡'),text)}});
   root.querySelectorAll(':scope > .sun-concept-grid').forEach((list,i)=>{list.querySelectorAll(':scope > li').forEach((n,j)=>{if(n.querySelector('.sh-info-badge'))return;formatText(n);n.prepend(badge(icons[i]?.[j]||'◆'))})});
   root.querySelectorAll(':scope > .sun-concept-card').forEach((card,i)=>{const title=card.querySelector('h3'),body=card.querySelector('p');if(title&&!title.querySelector('.sh-info-badge')){const text=d.createElement('span');text.textContent=title.textContent;title.replaceChildren(badge(cardIcons[i]||'◆'),text)}if(body)formatText(body)});
   const flow=root.querySelector(':scope > .sun-concept-flow');if(flow&&!flow.querySelector('.sh-info-badge')){const text=d.createElement('span');text.textContent=flow.textContent;flow.replaceChildren(badge('🔗'),text);}
 }
 function connect(){const root=d.getElementById('smart-home-sun-concepts');if(!root)return false;
   decorate(root);new MutationObserver(()=>decorate(root)).observe(root,{childList:true});
   return true
 }
 // The existing voice demo mounts the explanatory panels after its own deferred initialization.
 if(!connect()){const main=d.querySelector('main');if(main){const wait=new MutationObserver(()=>{if(connect())wait.disconnect()});wait.observe(main,{childList:true})}}
})(document);
