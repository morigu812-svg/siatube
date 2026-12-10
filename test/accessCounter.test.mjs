import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
test("home uses a separate KazuTube visit counter, not the SiaTube counter",()=>{
 const home=readFileSync(new URL("../src/views/HomeView.vue",import.meta.url),"utf8");
 const url=new URL(home.match(/src="(https:\/\/count\.getloli\.com\/[^"]+)"/)[1]);
 assert.equal(url.pathname,"/@morigu812-svg-kazutube-linkbase");
 assert.equal(url.searchParams.get("name"),"morigu812-svg-kazutube-linkbase");
 assert.equal(url.searchParams.get("theme"),"minecraft");
 assert.match(home,/loading="eager"/);
 assert.match(home,/referrerpolicy="no-referrer"/);
 const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
 assert.doesNotMatch(html,/siatube\.goatcounter\.com|gc\.zgo\.at\/count\.js/);
});
