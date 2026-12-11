import test from "node:test";
import assert from "node:assert/strict";
import {musicVideoRows,createKazuMusicView} from "../src/services/media/musicMode.js";
const rows=musicVideoRows([{"id":"abcdefghijk","title":"Artist Song Official Music Video","duration":"3:22","channelName":"Artist"},{"id":"12345678901","title":"Official Audio"},{"id":"zzzzzzzzzzz","title":"Song MV","type":"short"},{"id":"xxxxxxxxxxx","title":"曲名 MV"}]);
const h=(type,props,children)=>({type,props,children});
const view=createKazuMusicView(h,()=>{},()=>{},"PLAYER");
function render(query,videoId){const vm={...view.data(),query,section:"",videoId,rows,select(){},navigate(){},closePlayer(){}};for(const [k,v] of Object.entries(view.computed))Object.defineProperty(vm,k,{get:()=>v.call(vm)});return view.render.call(vm)}
function has(n,c){return !!n&&typeof n==="object"&&(n.props?.class===c||Array.isArray(n.children)&&n.children.some(child=>has(child,c)))}
test("Music layout uses a grid, search rows and an MV-only watch view",()=>{assert.equal(rows.length,2);assert.equal(rows[0].duration,"3:22");assert.ok(has(render("",""),"kazu-music-grid"));assert.ok(has(render("Artist",""),"kazu-music-results"));assert.ok(has(render("","abcdefghijk"),"kazu-music-watch"));assert.ok(has(render("","12345678901"),"kazu-music-grid"))});
