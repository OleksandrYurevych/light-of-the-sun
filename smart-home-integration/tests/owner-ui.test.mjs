import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const ui=readFileSync(new URL("../owner-ui.js",import.meta.url),"utf8");
test("undeployed owner panel is honest; no auth/network/mic/camera and disabled physical controls",()=>{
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
 const ctx={window:{addEventListener(){}},document:doc,navigator:{language:"uk",mediaDevices:{getUserMedia:()=>{calls.push("mic");throw Error()}}},MutationObserver:class{observe(){}},fetch:()=>{calls.push("fetch");throw Error()},setTimeout,clearTimeout};
 vm.createContext(ctx);vm.runInContext(ui,ctx);
 const panel=ids.get("sl-smart-home-integration");assert(panel?.isConnected);assert.equal(ctx.window.SLSmartHomeIntegration.deploymentReady,false);assert.equal(panel.dataset.mode,"unavailable");
 function walk(n){return [n,...n.children.flatMap(c=>c instanceof El?walk(c):[])]}
 const all=walk(panel),buttons=all.filter(x=>x.tagName==="button");
 assert(buttons.length>=2);assert(buttons.every(b=>b.disabled));assert(all.some(x=>x.textContent.includes("Сервер інтеграції ще не активовано")));assert(all.some(x=>x.textContent.includes("симуляцією")));
 assert.deepEqual(calls,[]);
});
