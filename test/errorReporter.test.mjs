import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {kazuDiagnosticRecord,kazuDiagnosticApiOperation,kazuDiagnosticPage,kazuDiagnosticVueContext} from "../src/services/diagnostics/errorReporter.js";
test("privacy and canonical HTTP status",()=>{
 const event=kazuDiagnosticRecord({code:"HTTP_ERROR",status:403,message:"secret"},{operation:"search",page:"search",transport:"jsonp"});
 assert.deepEqual(event,{version:JSON.parse(readFileSync(new URL("../package.json",import.meta.url),"utf8")).version,page:"search",operation:"search",code:"HTTP_ERROR",status:403,transport:"jsonp",count:1});
 assert.equal(kazuDiagnosticApiOperation("https://x.test/api/video/private?q=secret"),"video");
 assert.equal(kazuDiagnosticRecord({name:"AbortError"}),null);
 const row=new Function(readFileSync(new URL("../deploy/error-logger/Code.gs",import.meta.url),"utf8")+";return kazuLogRow;")();
 assert.equal(row(event,new Date())[6],"HTTP 403 / API request failed");
 assert.equal(row({...event,query:"secret"},new Date()),null);
 assert.equal(row({...event,code:"=IMPORTXML()"},new Date()),null);
});

test("auto-send does not require a checkbox or writable storage, but respects opt-out",()=>{
 const source=readFileSync(new URL("../src/services/diagnostics/errorReporter.js",import.meta.url),"utf8").replaceAll("export async function ","async function ").replaceAll("export function ","function ");
 const create=storage=>new Function("globalThis",source+";return {kazuDiagnosticsEnabled,kazuSetDiagnosticsEnabled};")({localStorage:storage});
 assert.equal(create({getItem:()=>null}).kazuDiagnosticsEnabled(),true);
 assert.equal(create({getItem:()=>"1"}).kazuDiagnosticsEnabled(),false);
 const denied=create({getItem(){throw new Error("storage blocked")},setItem(){throw new Error("storage blocked")}});
 assert.equal(denied.kazuDiagnosticsEnabled(),true);
 denied.kazuSetDiagnosticsEnabled(false);
 assert.equal(denied.kazuDiagnosticsEnabled(),false);
});


test("diagnostic POST waits for explicit acknowledgement and rejects receiver errors",async()=>{
 const source=readFileSync(new URL("../src/services/diagnostics/errorReporter.js",import.meta.url),"utf8").replaceAll("export async function ","async function ").replaceAll("export function ","function ");
 const events=[{version:"2.2.76",page:"other",operation:"test",code:"TEST",status:0,transport:"none",count:1}];
 let options; const build=fetch=>new Function("fetch",source+";return kazuSendDiagnosticBatch;")(fetch);
 const send=build(async(url,opts)=>{options=opts;return {ok:true,json:async()=>({ok:true,saved:1})}});
 assert.equal((await send(events)).saved,1);assert.equal(options.mode,"cors");assert.equal(options.redirect,"follow");assert.deepEqual(JSON.parse(options.body).events,events);
 await assert.rejects(build(async()=>({ok:true,json:async()=>({ok:false,error:"not_configured"})}))(events),/not_configured/);
 await assert.rejects(build(async()=>({ok:true,json:async()=>({ok:true,saved:0})}))(events),/invalid_response/);
});


test("route and component context are categorized without identifiers",()=>{
 assert.equal(kazuDiagnosticPage({path:"/music",query:{v:"private-id",q:"secret"}}),"watch");
 assert.equal(kazuDiagnosticPage({path:"/music",query:{q:"secret"}}),"search");
 assert.equal(kazuDiagnosticPage({path:"/music",query:{section:"history"}}),"history");
 assert.deepEqual(kazuDiagnosticVueContext({$options:{name:"SettingsView"}}),{page:"settings",operation:"vue"});
 assert.deepEqual(kazuDiagnosticVueContext({$:{type:{__name:"StreamMp4"}}}),{page:"watch",operation:"media"});
});

test("HTTP refusal retains the confirmed status without leaking unknown provider codes",()=>{
 const details={operation:"stream",page:"watch",transport:"jsonp"};
 assert.equal(kazuDiagnosticRecord({status:403,code:"unknown provider message"},details).code,"HTTP_ERROR");
 assert.equal(kazuDiagnosticRecord({status:403,code:"private"},details).code,"private");
 assert.equal(kazuDiagnosticRecord({status:403,code:"CHALLENGE_REQUIRED"},details).code,"CHALLENGE_REQUIRED");
 assert.equal(kazuDiagnosticRecord({code:"Error"},details).code,"Error");
});


test("error cache cleanup is scoped to Music and leaves persistent data and policy state alone",async()=>{
 const {kazuRegisterMusicCacheCleanup,kazuClearMusicCachesOnError}=await import("../src/services/diagnostics/errorReporter.js");
 const caches=Array.from({length:5},()=>new Map([["good","data"],["bad",null]]));
 const history=["song"],settings={quality:"720p"},cooldown={remaining:60};
 const music={getAttribute:key=>key==="data-kazu-edition"?"music":null},tube={getAttribute:()=>null};
 kazuRegisterMusicCacheCleanup(caches.map(cache=>()=>cache.delete("bad")?1:0));
 try{
  assert.equal(kazuClearMusicCachesOnError({status:503},tube),false);
  assert.ok(caches.every(cache=>cache.size===2));
  assert.equal(kazuClearMusicCachesOnError({name:"AbortError"},music),false);
  assert.equal(kazuClearMusicCachesOnError({code:"TEST"},music),false);
  for(const error of [{status:429},{status:403},{status:503},{code:"TIMEOUT"},new TypeError("test error")]){
   caches.forEach(cache=>cache.set("bad",null));
   assert.equal(kazuClearMusicCachesOnError(error,music),true);
   assert.ok(caches.every(cache=>cache.size===1&&cache.get("good")==="data"));
  }
  assert.deepEqual(history,["song"]);assert.deepEqual(settings,{quality:"720p"});assert.equal(cooldown.remaining,60);
 }finally{kazuRegisterMusicCacheCleanup([]);}
});

test("Music cleanup shows one nonblocking success notice only after completed cleanup",async(t)=>{
 const {kazuRegisterMusicCacheCleanup,kazuClearMusicCachesOnError}=await import("../src/services/diagnostics/errorReporter.js");
 t.mock.timers.enable({apis:["setTimeout"]});
 let notice=null,appends=0,clears=0;
 const doc={
  getElementById:id=>notice?.id===id?notice:null,
  createElement:()=>({style:{},setAttribute(){},remove(){notice=null}}),
  body:{appendChild(element){notice=element;appends++}}
 };
 const music={getAttribute:()=> "music",ownerDocument:doc},tube={getAttribute:()=>null,ownerDocument:doc};
 kazuRegisterMusicCacheCleanup([()=>{clears++;return 1}]);
 try{
  assert.equal(kazuClearMusicCachesOnError({status:503},tube),false);
  assert.equal(kazuClearMusicCachesOnError({name:"AbortError"},music),false);
  assert.equal(kazuClearMusicCachesOnError({code:"TEST"},music),false);
  assert.equal(notice,null);
  assert.equal(kazuClearMusicCachesOnError({status:503},music),true);
  assert.equal(notice.textContent,"キャッシュを削除しました");
  assert.equal(kazuClearMusicCachesOnError({status:503},music),true);
  assert.equal(appends,1);assert.equal(clears,2);
  t.mock.timers.tick(3000);
  assert.equal(notice,null);
  kazuRegisterMusicCacheCleanup([()=>0]);
  assert.equal(kazuClearMusicCachesOnError({status:503},music),false);
  assert.equal(notice,null);
  kazuRegisterMusicCacheCleanup([()=>{throw Error("cleanup failed")}]);
  assert.equal(kazuClearMusicCachesOnError({status:503},music),false);
  assert.equal(notice,null);
  kazuRegisterMusicCacheCleanup([]);
  assert.equal(kazuClearMusicCachesOnError({status:503},music),false);
  assert.equal(notice,null);
 }finally{kazuRegisterMusicCacheCleanup([]);}
});
