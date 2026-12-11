import test from "node:test";
import assert from "node:assert/strict";
import { createKazuApiTraffic,kazuRetryAfterMs,kazuMetadataCacheTtl } from "../src/services/api/apiTrafficControl.js";
const abort=()=>Object.assign(new Error("aborted"),{name:"AbortError",code:"ABORTED"});
test("Retry-After seconds and dates, shared cooldown and exponential fallback",async()=>{
  let now=0;const sleeps=[];
  const gate=createKazuApiTraffic({now:()=>now,sleep:async ms=>{sleeps.push(ms);now+=ms},makeAbort:abort});
  assert.equal(kazuRetryAfterMs({retryAfter:"7",payload:{retryAfter:10}},0),10000);
  assert.equal(kazuRetryAfterMs({retryAfter:"Thu, 01 Jan 1970 00:00:10 GMT"},0),10000);
  await gate.run(async()=>({status:429,payload:{retryAfter:8}}));
  assert.equal(gate.remaining(),8000);
  await gate.run(async()=>({status:429}));
  assert.equal(sleeps[0],8000);assert.equal(gate.remaining(),10000);
  await gate.run(async()=>({status:429,retryAfter:"120"}));
  await assert.rejects(()=>gate.wait(),{status:429,code:"RATE_LIMITED"});
  assert.equal(gate.remaining(),120000);
});
test("identical requests share an in-flight request and cache, independent subscriber cancellation",async()=>{
  let now=0,count=0,resolve;
  const gate=createKazuApiTraffic({now:()=>now,sleep:async ms=>{now+=ms},makeAbort:abort});
  const request=()=>{count++;return new Promise(r=>{resolve=r})};
  const a=new AbortController(),b=new AbortController();
  const first=gate.cached("x",1000,request,a.signal);
  const rejection=assert.rejects(first,{name:"AbortError"});
  const second=gate.cached("x",1000,request,b.signal);
  await Promise.resolve();a.abort();resolve({items:[1]});
  await rejection;assert.deepEqual(await second,{items:[1]});assert.equal(count,1);
  assert.deepEqual(await gate.cached("x",1000,request),{items:[1]});assert.equal(count,1);
  now+=1001;const third=gate.cached("x",1000,request);await Promise.resolve();assert.equal(count,2);resolve({items:[2]});assert.deepEqual(await third,{items:[2]});
  assert.equal(kazuMetadataCacheTtl("/api/search",{query:{token:"next"}}),0);
  assert.equal(kazuMetadataCacheTtl("/api/stream/abcdefghijk"),0);
});

test("playback requests have priority without increasing concurrent requests",async()=>{
 const gate=createKazuApiTraffic({sleep:async()=>{},makeAbort:abort,maxConcurrent:2});
 let releaseA,releaseB;const order=[];
 const a=gate.run(()=>new Promise(r=>releaseA=r));
 const b=gate.run(()=>new Promise(r=>releaseB=r));
 for(let i=0;i<10;i++)await Promise.resolve();
 const c=gate.run(async()=>{order.push("metadata");return {ok:true}});
 const d=gate.run(async()=>{order.push("playback");return {ok:true}},undefined,{priority:true});
 assert.deepEqual(order,[]);
 releaseA({ok:true});await a;await d;await c;releaseB({ok:true});await b;
 assert.deepEqual(order,["playback","metadata"]);
});

test("a permission denial is never rate limited, even with misleading code",async()=>{
 const gate=createKazuApiTraffic({now:()=>0,sleep:async()=>assert.fail("unexpected wait"),makeAbort:abort});
 await gate.run(async()=>({status:403,payload:{code:"RATE_LIMITED"},retryAfter:30}));
 assert.equal(gate.remaining(),0);
});
test("temporary service unavailability respects Retry-After and pacing",async()=>{
 let now=0;const starts=[];const gate=createKazuApiTraffic({now:()=>now,sleep:async ms=>{now+=ms},makeAbort:abort,minSpacing:300});
 await gate.run(async()=>{starts.push(now);return {status:503,retryAfter:8}});
 await gate.run(async()=>{starts.push(now);return {ok:true}});
 await gate.run(async()=>{starts.push(now);return {ok:true}});
 assert.deepEqual(starts,[0,8000,8300]);
 assert.equal(kazuMetadataCacheTtl("/api/channel/UCexample"),180000);
});

test("rate-limit wait triggers cleanup once per shared deadline without shortening Retry-After",async()=>{
 let now=0,clears=0;
 const sleepers=[];
 const gate=createKazuApiTraffic({now:()=>now,sleep:ms=>new Promise(resolve=>sleepers.push({ms,resolve})),makeAbort:abort,onRateLimitWait:()=>{clears++;gate.clearCache()}});
 await gate.run(async()=>({status:429,retryAfter:8}));
 assert.equal(clears,0);
 const a=gate.wait(),b=gate.wait();
 assert.equal(clears,1);
 assert.deepEqual(sleepers.map(x=>x.ms),[8000,8000]);
 assert.equal(gate.remaining(),8000);
 now=8000;sleepers.splice(0).forEach(x=>x.resolve());
 await Promise.all([a,b]);
 await gate.run(async()=>({status:429,retryAfter:2}));
 const c=gate.wait();
 assert.equal(clears,2);assert.equal(gate.remaining(),2000);
 now=10000;sleepers.splice(0).forEach(x=>x.resolve());await c;
 await gate.run(async()=>({status:503,retryAfter:3}));
 const d=gate.wait();
 assert.equal(clears,2);assert.equal(gate.remaining(),3000);
 now=13000;sleepers.splice(0).forEach(x=>x.resolve());await d;
});
test("a failing cleanup callback cannot interrupt a rate-limit wait",async()=>{
 let now=0;
 const gate=createKazuApiTraffic({now:()=>now,sleep:async ms=>{now+=ms},makeAbort:abort,onRateLimitWait:()=>{throw Error("cleanup failed")}});
 await gate.run(async()=>({status:429,retryAfter:4}));
 await gate.wait();assert.equal(now,4000);
});


test("invalid-only pruning retains successful cache entries and expires old entries",async()=>{
 let now=0,requests=0;
 const gate=createKazuApiTraffic({now:()=>now,sleep:async()=>{},makeAbort:abort});
 const good={items:[1]},bad={ok:false,status:429},old={items:[2]};
 await gate.cached("good",10000,async()=>good);
 await gate.cached("bad",10000,async()=>bad);
 await gate.cached("old",1000,async()=>old);
 now=1000;
 assert.equal(gate.pruneInvalidCache(),2);
 assert.equal(gate.pruneInvalidCache(),0);
 assert.equal(await gate.cached("good",10000,async()=>{requests++;return {items:[]}}),good);
 assert.equal(requests,0);
 assert.deepEqual(await gate.cached("bad",10000,async()=>({items:[3]})),{items:[3]});
});
