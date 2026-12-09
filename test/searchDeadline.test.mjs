import test from "node:test";
import assert from "node:assert/strict";
import { getJson, search, setEmbeddedThumbnailPreference, __resetApiRateLimitForTests } from "../src/services/api/siatubeApi.js";
import { __resetGuardSessionForTests } from "../src/services/guard/guard-session.js";
import { __resetChallengeForTests, ensureGuardChallenge } from "../src/services/guard/challenge.js";
import { guardedGet } from "../src/services/guard/guarded-request.js";

function installGlobals(t) {
  const originalFetch = globalThis.fetch;
  const originalStorage = globalThis.localStorage;
  const storage = new Map();
  globalThis.localStorage = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) };
  __resetApiRateLimitForTests();
  __resetGuardSessionForTests();
  __resetChallengeForTests();
  setEmbeddedThumbnailPreference(true);
  t.after(() => {
    globalThis.fetch = originalFetch;
    if (originalStorage === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = originalStorage;
    __resetApiRateLimitForTests();
    __resetGuardSessionForTests();
    __resetChallengeForTests();
    setEmbeddedThumbnailPreference(false);
  });
}

test("search exits loading when the underlying request never settles", { timeout: 2000 }, async t => {
  installGlobals(t);
  let calls = 0;
  globalThis.fetch = () => { calls++; return new Promise(() => {}); };
  await assert.rejects(search("test", { timeout: 25, retries: 0 }), { code: "TIMEOUT" });
  assert.equal(calls, 1);
});

test("cancelling an unresponsive request releases the caller", { timeout: 2000 }, async t => {
  installGlobals(t);
  const controller = new AbortController();
  globalThis.fetch = () => new Promise(() => {});
  const pending = getJson("/api/search", { query: { q: "test" }, signal: controller.signal, timeout: 0, retries: 0 });
  controller.abort();
  await assert.rejects(pending, { code: "ABORTED" });
});

test("a successful search still returns its images and continuation data", async t => {
  installGlobals(t);
  let calls = 0;
  const payload = { items: [{ videoId: "abcdefghijk", title: "test", thumbnail: "data:image/jpeg;base64,AAECAw==" }], continuationToken: "next" };
  globalThis.fetch = async () => { calls++; return new Response(JSON.stringify(payload), { status: 200 }); };
  assert.deepEqual(await search("test"), payload);
  assert.equal(calls, 1);
});
