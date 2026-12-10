import test from "node:test";
import assert from "node:assert/strict";
import {createKazuDesignController as factory} from "../src/services/storage/designManager.js";
const check=(v,m)=>assert.ok(v,m);
test("switch themes, persist, restore and handle unavailable storage",()=>{
 const memory=new Map(),classes=new Set(),dataset={},style={isConnected:false,textContent:""};
 const doc={documentElement:{dataset,classList:{contains:k=>classes.has(k),toggle:(k,v)=>v?classes.add(k):classes.delete(k)}},getElementById:()=>style.isConnected?style:null,createElement:()=>style,head:{appendChild:s=>{s.isConnected=true}}};
 let listener;const media={matches:false,addEventListener:(_,cb)=>{listener=cb},removeEventListener:()=>{}};
 const storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 const args={documentRef:doc,getStorage:()=>storage,liquidGlassCss:"GLASS",youtubeCss:"YT",getLegacyDark:()=>true,mediaQuery:media};
 const c=factory(args);check(c.get()==="liquid-glass"&&style.textContent==="GLASS"&&classes.has("dark-mode"),"default");
 check(c.set("youtube")==="youtube"&&style.textContent==="YT"&&!classes.has("dark-mode")&&dataset.kazuDesign==="youtube","youtube switch");
 media.matches=true;listener();check(classes.has("dark-mode"),"device dark mode");
 check(factory(args).get()==="youtube","reload persistence");
 check(c.set("liquid-glass")==="liquid-glass"&&style.textContent==="GLASS"&&classes.has("dark-mode"),"restore exact glass");
 check(factory({...args,getStorage:()=>{throw Error("blocked")}}).set("youtube")==="youtube"&&style.textContent==="YT","storage denied");
 check(c.set("invalid")==="liquid-glass","invalid mode");
});
