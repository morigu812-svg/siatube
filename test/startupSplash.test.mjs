import test from "node:test";
import assert from "node:assert/strict";
import {finishKazuStartup} from "../src/utils/startupSplash.js";
test("startup remains visible for the minimum time and dismisses only after painting",()=>{
 const frames=[],timers=[],classes=[];
 const splash={dataset:{paintedAt:"0"},isConnected:true,classList:{add:c=>classes.push(c)},remove(){this.isConnected=false;}};
 const args={documentRef:{getElementById:()=>splash},frame:fn=>frames.push(fn),now:()=>100,schedule:(fn,ms)=>timers.push({fn,ms})};
 finishKazuStartup(args);finishKazuStartup(args);
 assert.equal(frames.length,1);
 frames.shift()();frames.shift()();
 assert.equal(timers[0].ms,1700);
 timers.shift().fn();assert.deepEqual(classes,["kazu-startup-exit"]);
 assert.equal(timers[0].ms,200);timers.shift().fn();
 assert.equal(splash.isConnected,false);
});
