import test from "node:test";
import assert from "node:assert/strict";
import { createTrendLoader } from "../src/services/api/trendCache.js";

test("home feed shares in-flight calls and expires the memory cache", async () => {
  let time = 0, calls = 0, release;
  const payload = { trending: [], gaming: [], music: [] };
  const load = createTrendLoader(() => {
    calls++;
    return new Promise(resolve => { release = () => resolve({ ok: true, json: async () => payload }); });
  }, () => time);
  const a = load(), b = load();
  assert.equal(a, b);
  await Promise.resolve();
  assert.equal(calls, 1);
  release();
  assert.equal(await a, payload);
  assert.equal(await load(), payload);
  assert.equal(calls, 1);
  time = 60001;
  const next = load();
  await Promise.resolve();
  assert.equal(calls, 2);
  release();
  assert.equal(await next, payload);
});

test("failed feed requests are not cached", async () => {
  let calls = 0;
  const load = createTrendLoader(async () => ({ ok: ++calls > 1, json: async () => ({ trending: [] }) }));
  await assert.rejects(load());
  assert.deepEqual(await load(), { trending: [] });
  assert.equal(calls, 2);
});
