import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createMp4PlaybackSession } from "../src/utils/player/mp4PlaybackSession.js";
test("direct JSONP stream metadata is preserved, while denial remains a denial",()=>{
 const source=readFileSync(new URL("../src/services/network/requestProxy.js",import.meta.url),"utf8");
 const code=source.slice(source.indexOf("function normalizeJsonpResponse("),source.indexOf("/** Load a JSONP proxy response"));
 const normalize=new Function("function jsonpError(m,c){return Object.assign(new Error(m),{code:c});}\n"+code+";return normalizeJsonpResponse;")();
 const data={ok:true,status:200,streams:{muxed:[]}};
 assert.equal(normalize(data).data,data);
 assert.equal(normalize({ok:false,status:403,error:"Forbidden"}).status,403);
 assert.throws(()=>normalize({ok:true,status:403,streams:{muxed:[]}}));
});
test("MP4 failures are reported without media URLs and describe decoding failure",async()=>{
 const reports=[];
 const session=createMp4PlaybackSession({fetchStream:async()=>({}),selectCandidates:()=>[{url:"https://example.test/owned.mp4"}],onFailure:e=>reports.push(e)});
 await session.start("abcdefghijk");
 session.event(session.getState().key,"media-decode");
 assert.match(session.getState().error,/デコード/);
 assert.deepEqual(reports,[{code:"MEDIA_ERROR"}]);
});
