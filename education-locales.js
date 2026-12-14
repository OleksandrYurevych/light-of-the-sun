/* Shared Education localization loader. Locale JSON files are the editable source of truth. */
const supported=['pl','de','fr','es','it','pt','nl','ro','cs','sk','hu','bg','sr','hr','sl','el','tr','sv','no','da','fi','et','lv','lt','ka','hy','az','kk','zh','ja','ko','ar','hi','id','vi','th','ms'];
export async function load(){
 const result={};
 await Promise.all(supported.map(async code=>{try{const response=await fetch(new URL('education-locales/'+code+'.json',import.meta.url));if(!response.ok)return;const p=await response.json();if(!p.ui||!p.titles||!p.strings||p.completedSubjects?.length!==40||!['ready','ready-for-integration'].includes(p.status))return;result[code]=p}catch(e){console.warn('Education language unavailable',code)}}));
 const text=(code,a,subject)=>result[code]?.subjectStrings?.[subject]?.[a]??result[code]?.strings?.[a]??a;
 function formula(code,s){const terms=result[code]?.terms||{};const keys=Object.keys(terms).sort((a,b)=>b.length-a.length);if(!keys.length)return s;const esc=x=>Array.from(x).map(ch=>'\\^$.*+?()[]{}|'.includes(ch)?'\\'+ch:ch).join('');const re=new RegExp('(^|[^A-Za-z])('+keys.map(esc).join('|')+')(?![A-Za-z])','g');return s.replace(re,(_,prefix,key)=>prefix+terms[key])}
 function addOptions(select,doc=document){for(const [code,p] of supported.filter(code=>result[code]).map(code=>[code,result[code]])){const option=doc.createElement('option');option.value=code;option.lang=code;if(code==='ar')option.dir='rtl';option.textContent=p.nativeName;select.appendChild(option)}}
 return {locales:result,text,formula,addOptions};
}