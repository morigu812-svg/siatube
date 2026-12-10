import test from "node:test";
import assert from "node:assert/strict";
import { createKazuShortsView, resolveShortsPlaybackMode } from "../src/services/media/shortsRuntime.js";
const h=(type,props,children)=>({type,props,children});
function find(node,type){if(!node||typeof node!=="object")return [];return [...(node.type===type?[node]:[]),...(Array.isArray(node.children)?node.children.flatMap(child=>find(child,type)):[])];}
test("shorts uses the shared player and changes mode with settings",()=>{
  const player={name:"StreamPlayer"};let saved="mp4";
  const view=createKazuShortsView(h,async()=>({items:[]}),player,()=>saved);
  const vm={...view.data(),...view.methods,exhausted:false};
  vm.items=[{id:"abcdefghijk",title:"A",channel:"C",views:3},{id:"12345678901",title:"B",channel:"D",views:4}];
  assert.equal(find(view.render.call(vm),player).length,1);
  assert.equal(find(view.render.call(vm),player)[0].props.streamType,"mp4");
  saved="2";vm.syncMode();
  assert.equal(find(view.render.call(vm),player)[0].props.streamType,"2");
  saved="1";vm.syncMode();vm.active=1;
  assert.equal(find(view.render.call(vm),player)[0].props.videoId,"12345678901");
  assert.equal(find(view.render.call(vm),player)[0].props.streamType,"1");
  vm.visible=false;assert.equal(find(view.render.call(vm),player).length,0);
  assert.equal(resolveShortsPlaybackMode(()=>"invalid"),"1");
});
