import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const ui=readFileSync(new URL("../owner-ui.js",import.meta.url),"utf8");
function fixture(config,site='https://oleksandryurevych.github.io'){
 const ids=new Map(),calls=[];
 class El{
   constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.dataset={};this.disabled=false;this.textContent="";this.isConnected=false;}
   setAttribute(k,v){this.attrs[k]=v;if(k==="id"){this.id=v;ids.set(v,this)}if(k==="data-mode")this.dataset.mode=v;}
   append(...a){for(const n of a){this.children.push(n);if(n instanceof El)n.isConnected=true}}
   replaceChildren(...a){this.children=[];this.append(...a)}
   querySelector(s){if(s==="#tiles")return tiles;return null}
   insertAdjacentElement(_position,n){n.isConnected=true;main.append(n)}
 }
 const main=new El("main"),tiles=new El("section");main.append(tiles);
 const doc={readyState:"complete",documentElement:{lang:"uk"},createElement:tag=>new El(tag),getElementById:id=>ids.get(id)?.isConnected?ids.get(id):null,querySelector:s=>s==="main.shell"||s==="main"?main:null,addEventListener(){}};
 const ctx={window:{addEventListener(){},SLSmartHomeDeployment:config},location:new URL(site),document:doc,navigator:{language:"uk",mediaDevices:{getUserMedia:()=>{calls.push("mic");throw Error()}}},MutationObserver:class{observe(){}},fetch:()=>{calls.push("fetch");throw Error()},setTimeout,clearTimeout};
 vm.createContext(ctx);vm.runInContext(ui,ctx);
 const panel=ids.get('sl-smart-home-integration');assert(panel?.isConnected);
 function walk(n){return [n,...n.children.flatMap(c=>c instanceof El?walk(c):[])]}
 const all=walk(panel),buttons=all.filter(x=>x.tagName==='button');return {ctx,panel,all,buttons,calls};
}
test('undeployed owner panel is honest; no auth/network/mic/camera and disabled physical controls',()=>{
 const {ctx,panel,all,buttons,calls}=fixture();assert.equal(ctx.window.SLSmartHomeIntegration.deploymentReady,false);assert.equal(panel.dataset.mode,'unavailable');assert(buttons.length>=2);assert(buttons.every(b=>b.disabled));assert(all.some(x=>x.textContent.includes('Сервер інтеграції ще не активовано')));assert(all.some(x=>x.textContent.includes('симуляцією')));assert.deepEqual(calls,[]);
});
test('production cannot activate via config; explicit disposable HTTPS origin may enable account-check UI only',()=>{
 const base={environment:'test',ready:true,projectUrl:'https://abcdefghijklmnopqrst.supabase.co',publishableKey:'sb_publishable_'+'a'.repeat(30)};
 const prod=fixture({...base,ownerOrigin:'https://oleksandryurevych.github.io'});assert.equal(prod.ctx.window.SLSmartHomeIntegration.deploymentReady,false);assert(prod.buttons.every(b=>b.disabled));
 const bad=fixture({...base,projectUrl:'https://dodueoapkduhgwtuanrq.supabase.co',ownerOrigin:'https://isolated.example'},'https://isolated.example');assert.equal(bad.ctx.window.SLSmartHomeIntegration.deploymentReady,false);assert(bad.buttons.every(b=>b.disabled));
 const staging=fixture({...base,ownerOrigin:'https://isolated.example'},'https://isolated.example');assert.equal(staging.ctx.window.SLSmartHomeIntegration.deploymentReady,true);assert(staging.buttons.some(b=>!b.disabled));assert.deepEqual(staging.calls,[]);
});
