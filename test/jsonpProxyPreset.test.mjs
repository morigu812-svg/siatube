import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { KAZU_DEFAULT_PROXY_URL, KAZU_JSONP_PROXY_URL, configureDefaultRequestProxy, loadRequestProxy, loadRequestProxyJsonp, saveRequestProxy, saveRequestProxyJsonp, requestProxyTransport } from "../src/services/network/requestProxy.js";

test("legacy JSONP settings cannot enable JSONP or reuse its URL", (t) => {
  const original = globalThis.localStorage;
  const values = new Map();
  globalThis.localStorage = {getItem: k => values.get(k) ?? null, setItem: (k,v) => values.set(k,v)};
  configureDefaultRequestProxy(KAZU_DEFAULT_PROXY_URL);
  t.after(() => {configureDefaultRequestProxy("");if(original===undefined)delete globalThis.localStorage;else globalThis.localStorage=original;});
  values.set("requestProxyUrl", JSON.stringify(KAZU_JSONP_PROXY_URL));
  values.set("requestProxyJsonpEnabled", JSON.stringify(true));
  assert.equal(loadRequestProxyJsonp(),false);
  assert.equal(requestProxyTransport(true),"fetch");
  assert.equal(saveRequestProxyJsonp(true),false);
  assert.equal(loadRequestProxy().url,KAZU_DEFAULT_PROXY_URL);
  values.set("requestProxyUrl",JSON.stringify("https://old.test/jsonp"));
  assert.equal(loadRequestProxy().url,"");
  assert.throws(()=>saveRequestProxy(KAZU_JSONP_PROXY_URL),TypeError);
  saveRequestProxy("https://custom.test/forward");
  assert.equal(loadRequestProxy().url,"https://custom.test/forward");
  assert.equal(loadRequestProxyJsonp(),false);
});

test("JSONP is visibly disabled and proxy URL/reset are locked during MP4",()=>{
  const source=readFileSync(new URL("../src/views/SettingsView.vue",import.meta.url),"utf8");
  const button=source.match(/<button[^>]*class="proxy-jsonp-toggle"[^>]*>[\s\S]*?<\/button>/);
  assert.ok(button);
  assert.match(button[0],/\bdisabled\b/);
  assert.match(button[0],/opacity:\.45/);
  assert.match(button[0],/利用停止中/);
  assert.doesNotMatch(button[0],/@click/);
  const reset=source.match(/v-if="([^"]+)"\s+type="button"\s+class="proxy-default-button"/);
  assert.ok(reset);
  for(const [mode,url,visible] of [["mp4","",false],["1","",true],["2",KAZU_DEFAULT_PROXY_URL,false]]){
    assert.equal(runInNewContext(reset[1],{defaultPlaybackMode:mode,requestProxyUrl:url,KAZU_DEFAULT_PROXY_URL}),visible);
  }
});
