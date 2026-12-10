import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalizeKazuProxyResponse } from "../src/services/api/siatubeApi.js";

const wrap = payload => ({ok:true,status:200,payload});
test("proxy error envelopes preserve real HTTP status without inventing authentication challenges",()=>{
  for (const payload of [
    {error:"Request failed with status 403"},
    {error:"Request failed with status code 403"},
    "Request failed with status 403",
    {ok:false,status:403,error:"Forbidden"},
    {ok:false,status:403,data:{error:"Forbidden"}},
  ]) {
    const actual=normalizeKazuProxyResponse(wrap(payload),true);
    assert.equal(actual.status,403);
    assert.equal(actual.ok,false);
    assert.notEqual(actual.payload?.code,"CHALLENGE_REQUIRED");
  }
  const explicit=normalizeKazuProxyResponse(wrap({ok:false,status:403,data:{code:"CHALLENGE_REQUIRED"}}),true);
  assert.equal(explicit.status,403);
  assert.equal(explicit.payload.code,"CHALLENGE_REQUIRED");
});
test("successful documented proxy envelopes are unwrapped; ordinary results and direct HTTP responses remain unchanged",()=>{
  const payload={items:[{title:"Request failed with status 403"}]};
  assert.deepEqual(normalizeKazuProxyResponse(wrap({ok:true,status:200,data:payload}),true).payload,payload);
  assert.deepEqual(normalizeKazuProxyResponse(wrap(payload),true),wrap(payload));
  assert.equal(normalizeKazuProxyResponse(wrap({error:"Request failed with status 403"}),false).status,200);
  assert.equal(normalizeKazuProxyResponse(wrap({error:"Request failed with status 429"}),true).status,429);
});
test("startup uses static markup, a cyan indeterminate progress bar and reduced-motion support",()=>{
  const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
  assert.match(html,/<div id="kazu-startup"[\s\S]*?<div id="app"><\/div>/);
  assert.match(html,/role="progressbar"/);
  assert.match(html,/#0094d4/);
  assert.match(html,/scaleX\(\.17\)/);
  assert.match(html,/scaleX\(\.64\)/);
  assert.match(html,/prefers-reduced-motion:reduce/);
  assert.match(html,/<noscript>\s*<style>#kazu-startup\{display:none!important\}/);
});
