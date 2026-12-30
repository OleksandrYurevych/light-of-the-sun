'use strict';
const {app,BrowserWindow,protocol,session,shell,Menu}=require('electron');
const fs=require('node:fs'), path=require('node:path'), os=require('node:os');
const ORIGIN='beauty://library', PREFIX='/assets/www/', ROOT=path.join(__dirname,'www');
const SMOKE=process.argv.includes('--beauty-smoke');
if(SMOKE) app.setPath('userData',fs.mkdtempSync(path.join(os.tmpdir(),'beauty-smoke-')));
protocol.registerSchemesAsPrivileged([{scheme:'beauty',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true,stream:true}}]);
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.ico':'image/x-icon'};
let win;const missing=new Set();const blocked=new Set();
function inside(url){try{const u=new URL(url);return u.protocol==='beauty:'&&u.hostname==='library'&&u.pathname.startsWith(PREFIX)}catch{return false}}
function external(url){try{const u=new URL(url);if(u.protocol==='https:'||u.protocol==='http:')return shell.openExternal(u.href).catch(()=>{});}catch{}}
async function create(){
  win=new BrowserWindow({width:1280,height:900,minWidth:360,minHeight:550,show:!SMOKE,backgroundColor:'#2d1625',title:'Beauty Code Sun',icon:path.join(__dirname,'icon.png'),webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true,allowRunningInsecureContent:false,webviewTag:false,spellcheck:false}});
  win.webContents.on('will-attach-webview',e=>e.preventDefault());
  win.webContents.on('will-navigate',(e,url)=>{if(!inside(url)){e.preventDefault();external(url)}});
  win.webContents.setWindowOpenHandler(({url})=>{if(inside(url))win.loadURL(url);else external(url);return {action:'deny'}});
  win.on('closed',()=>{win=null});
  await win.loadURL(ORIGIN+PREFIX+'beauty-code.html');
}
async function smoke(){
  const execute=code=>win.webContents.executeJavaScript(code);
  const wait=async(code,ms=25000)=>{const deadline=Date.now()+ms;while(Date.now()<deadline){const r=await execute(code);if(r)return r;await new Promise(x=>setTimeout(x,100))}throw Error('Timed out: '+code)};
  const result={platform:process.platform,arch:process.arch,lessons:0,practice:0,terms:0,courses:[],encyclopedia:0,family:0};
  for(const [course,practices] of Object.entries({nails:3,brows:3,hygiene:4,cosmetology:6,skincare:5,hairdressing:4,barbering:6,haircolor:6,makeup:4,stagemakeup:5,cosmetics:4,massage:3})){
    await win.loadURL(ORIGIN+PREFIX+'beauty-code.html?lang=ru&course='+course+'&section=lessons');
    await wait("!!document.querySelector('.sl-offline-mark')");
    const total=await execute("document.querySelector('.sl-offline-local-progress progress').max");
    if(total!==(course==='nails'?31:25))throw Error('Lesson count: '+course);
    await execute("document.querySelector('.sl-offline-mark').click()");
    if(await execute("JSON.parse(localStorage.getItem('sl-beauty-offline-progress-v1:"+course+"')).length")!==1)throw Error('Progress not saved');
    await win.loadURL(ORIGIN+PREFIX+'beauty-code.html?lang=ru&course='+course+'&section=lessons&offline-check=1');await wait("!!document.querySelector('.sl-offline-mark')");
    if(await execute("document.querySelector('.sl-offline-mark').getAttribute('aria-pressed')")!=='true')throw Error('Progress not retained');
    await execute("[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Практические задания')).click()");
    await wait("document.querySelectorAll('.sl-professional-root article').length==="+practices);
    if(await execute("document.querySelectorAll('.sl-professional-root img').length")!==practices)throw Error('Missing practical image');
    await execute("[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Терминология')).click()");
    await wait("document.querySelectorAll('.sl-professional-root article').length===12");
    result.courses.push(course);result.lessons+=total;result.practice+=practices;result.terms+=12;
  }
  await win.loadURL(ORIGIN+PREFIX+'beauty-code.html?lang=ru');
  await wait("document.querySelectorAll('#beauty-rubrics button').length>=15");
  const langs=await execute("[...document.querySelectorAll('#language-list button')].map(x=>x.lang)");
  if(langs.length!==40||langs.slice(0,4).join(',')!=='en,uk,pl,ru')throw Error('Language order/count');
  result.languages=langs.length;
  for(const [i,n] of [[2,18],[3,12],[4,13],[5,12],[6,8],[7,11],[8,14],[9,65],[10,16],[12,7]]){
    await execute("document.querySelectorAll('#beauty-rubrics button')["+i+"].click()");
    await wait("document.querySelectorAll('#beauty-reading [data-image-cell]').length==="+n);
    result.encyclopedia+=n;
  }
  await win.loadURL(ORIGIN+PREFIX+'beauty-parents.html?lang=ru');
  await wait("document.querySelectorAll('[data-image-cell]').length===36");
  result.family=36;result.blockedNetwork=[...blocked];result.missing=[...missing];
  if(missing.size)throw Error('Missing assets: '+[...missing]);
  fs.writeFileSync(process.env.BEAUTY_QA_FILE||path.join(os.tmpdir(),'beauty-qa.json'),JSON.stringify(result,null,2));
}
app.whenReady().then(async()=>{
  protocol.handle('beauty',async req=>{
    if(!inside(req.url))return new Response('Not found',{status:404});
    const u=new URL(req.url);let target;
    try{target=path.resolve(ROOT,decodeURIComponent(u.pathname.slice(PREFIX.length)));if(!target.startsWith(ROOT+path.sep))return new Response('Forbidden',{status:403});const bytes=await fs.promises.readFile(target);return new Response(bytes,{headers:{'Content-Type':MIME[path.extname(target).toLowerCase()]||'application/octet-stream','X-Content-Type-Options':'nosniff'}})}
    catch{missing.add(u.pathname);return new Response('Not found',{status:404})}
  });
  session.defaultSession.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*','ws://*/*','wss://*/*']},(details,cb)=>{blocked.add(new URL(details.url).hostname);cb({cancel:true})});
  session.defaultSession.setPermissionRequestHandler((_wc,_perm,cb)=>cb(false));
  session.defaultSession.setPermissionCheckHandler(()=>false);
  if(process.platform==='darwin')Menu.setApplicationMenu(Menu.buildFromTemplate([{label:'Beauty Code Sun',submenu:[{role:'about'},{type:'separator'},{role:'quit'}]},{role:'editMenu'},{role:'viewMenu'},{role:'windowMenu'}]));else Menu.setApplicationMenu(null);
  await create();
  if(SMOKE){try{await smoke();app.exit(0)}catch(e){fs.writeFileSync((process.env.BEAUTY_QA_FILE||path.join(os.tmpdir(),'beauty-qa.json'))+'.error',String(e.stack));app.exit(1)}}
}).catch(e=>{console.error(e);app.exit(1)});
app.on('window-all-closed',()=>{if(process.platform!=='darwin'||SMOKE)app.quit()});
app.on('activate',()=>{if(!win&&!SMOKE)create()});
