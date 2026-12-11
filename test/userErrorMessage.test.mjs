import test from "node:test";
import assert from "node:assert/strict";
import {kazuUserErrorMessage} from "../src/services/diagnostics/userErrorMessage.js";
test("user error guide covers access, retry, playback and privacy without returning raw provider text",()=>{
 for(const [error, expected] of [
  [{status:401},/認証/],[{status:403},/拒否/],[{status:429,message:"約15秒後に再試行"},/15秒以上/],
  [{code:"TIMEOUT"},/時間/],[{code:"NETWORK_ERROR"},/インターネット接続/],[{status:503},/サーバー/],
  [{code:"private"},/非公開/],[{code:"members_only"},/視聴資格/],[{code:"premiere_scheduled"},/公開予定/],
  [{code:"YT_152"},/埋め込み/],[{code:"MEDIA_DECODE"},/画質/],[{name:"NotAllowedError"},/手動/],
  [{message:"unexpected secret https://example.test/"},/運営者/]
 ]) {
   const guide=kazuUserErrorMessage(error,"play");
   assert.match(guide,expected);assert.doesNotMatch(guide,/secret|https:\/\//);
 }
});

test("403 via JSONP is a connection refusal, not a confirmed video restriction",()=>{
 const result=kazuUserErrorMessage({status:403,code:"Error",proxyUsed:true,proxyTransport:"jsonp"},"play");
 assert.match(result,/JSONP中継経由/);
 assert.match(result,/403/);
 assert.match(result,/特定できません/);
 assert.match(kazuUserErrorMessage({status:403,code:"private",proxyUsed:true,proxyTransport:"jsonp"},"play"),/非公開/);
 assert.match(kazuUserErrorMessage({status:403,code:"CHALLENGE_REQUIRED"},"play"),/接続の確認/);
 assert.doesNotMatch(kazuUserErrorMessage({code:"NOT_DENIED"},"play"),/拒否/);
});
