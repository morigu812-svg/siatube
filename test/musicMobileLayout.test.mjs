import test from "node:test";
import assert from "node:assert/strict";
import {musicVideoRows,createKazuMusicView} from "../src/services/media/musicMode.js";
const h=(type,props,children)=>({type,props,children});
const rows=musicVideoRows([{id:"abcdefghijk",title:"Song Official Music Video"},{id:"xxxxxxxxxxx",title:"曲名 MV"}]);
const view=createKazuMusicView(h,()=>{},()=>{},"PLAYER");
function render(query,videoId){const vm={...view.data(),query,section:"",videoId,rows,select(){},navigate(){},closePlayer(){},closeMobileMenu(){},focusSearch(){}};for(const [k,v] of Object.entries(view.computed))Object.defineProperty(vm,k,{get:()=>v.call(vm)});return view.render.call(vm)}
function has(n,c){return !!n&&typeof n==="object"&&(n.props?.class===c||Array.isArray(n.children)&&n.children.some(child=>has(child,c)))}
test("Music navigation is available in browse, search, and playback layouts",()=>{for(const result of [render("",""),render("Artist",""),render("","abcdefghijk")]){assert.ok(has(result,"kazu-music-mobile-nav"));assert.ok(has(result,"kazu-music-overlay"))}assert.ok(has(render("","abcdefghijk"),"kazu-music-watch"))});

test("mobile navigation has exactly Home, Popular, AI playlist, BGM and History",()=>{
 const find=(n)=>{if(!n||typeof n!=="object")return null;if(n.props?.class==="kazu-music-mobile-nav")return n;return (Array.isArray(n.children)?n.children:[]).map(find).find(Boolean)||null};
 const menu=find(render("",""));
 assert.deepEqual(menu.children.map(n=>n.children[1].children),["ホーム","人気","AIリスト","BGM","履歴"]);
});

test("the same player key and stable host persist across music navigation",()=>{
 const vm={...view.data(),query:"",section:"ai",videoId:rows[0].id,rows,activeTrack:rows[0],activeQueue:rows,activeIsAi:true};
 for(const [k,v] of Object.entries(view.computed))Object.defineProperty(vm,k,{get:()=>v.call(vm)});
 const find=(n,p)=>!n||typeof n!=="object"?null:p(n)?n:(Array.isArray(n.children)?n.children:[]).map(child=>find(child,p)).find(Boolean)||null;
 const full=view.render.call(vm);vm.section="history";vm.query="";vm.videoId="";vm.rows=[];const mini=view.render.call(vm);
 for(const n of [full,mini]){assert.equal(find(n,x=>x.type==="PLAYER").props.key,rows[0].id);assert.ok(find(n,x=>x.props?.key==="persistent-music-player"));}
});
