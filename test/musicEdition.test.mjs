import test from "node:test";
import assert from "node:assert/strict";
import {isStandaloneMusicEdition,guardMusicEdition,createMusicMemoryHistory} from "../src/utils/musicEdition.js";
test("standalone Music uses a dedicated route while ordinary Tube navigation is unchanged",()=>{
 assert.equal(isStandaloneMusicEdition({getAttribute:()=> "music"}),true);
 assert.equal(isStandaloneMusicEdition({getAttribute:()=>null}),false);
 assert.deepEqual(guardMusicEdition({name:"Home"},true),{name:"Music",replace:true});
 assert.deepEqual(guardMusicEdition({name:"Shorts"},true),{name:"Music",replace:true});
 assert.equal(guardMusicEdition({name:"Music"},true),true);
 assert.equal(guardMusicEdition({name:"Home"},false),true);
});
test("standalone history starts at Music and supports query navigation without modifying the browser URL",()=>{
 const h=createMusicMemoryHistory();assert.equal(h.location,"/music");
 h.push("/music?q=abc");h.replace("/music?q=def");let event;
 h.listen((to,from,info)=>event={to,from,info});h.go(-1);
 assert.equal(h.location,"/music");assert.equal(event.from,"/music?q=def");assert.equal(event.info.delta,-1);
});

test("normal KazuTube does not expose the internal Music route",()=>{
 assert.deepEqual(guardMusicEdition({name:"Music"},false),{name:"Home",replace:true});
 assert.equal(guardMusicEdition({name:"Music"},true),true);
});
