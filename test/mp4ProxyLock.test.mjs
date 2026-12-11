import test from "node:test";
import assert from "node:assert/strict";
import { saveDefaultPlayback } from "../src/services/storage/settingsManager.js";
import { KAZU_JSONP_PROXY_URL, loadRequestProxy, saveRequestProxy, loadRequestProxyJsonp, saveRequestProxyJsonp, requestProxyTransport } from "../src/services/network/requestProxy.js";

test("MP4 locks the effective proxy to JSONP and preserves non-MP4 preferences", () => {
  const values = new Map();
  const previousStorage = globalThis.localStorage;
  const previousDocument = globalThis.document;
  globalThis.localStorage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  globalThis.document = { cookie: "" };
  try {
    const standard = "https://example.com/proxy";
    saveDefaultPlayback("1");
    saveRequestProxy(standard);
    saveRequestProxyJsonp(false);
    assert.equal(loadRequestProxy().url, standard);
    assert.equal(requestProxyTransport(), "fetch");
    for (let i = 0; i < 3; i++) {
      saveDefaultPlayback("mp4");
      assert.equal(loadRequestProxy().url, KAZU_JSONP_PROXY_URL);
      assert.equal(loadRequestProxyJsonp(), true);
      assert.equal(requestProxyTransport(false), "jsonp");
      assert.equal(saveRequestProxy(""), KAZU_JSONP_PROXY_URL);
      assert.equal(saveRequestProxyJsonp(false), true);
      saveDefaultPlayback("2");
      assert.equal(loadRequestProxy().url, standard);
      assert.equal(loadRequestProxyJsonp(), false);
      assert.equal(requestProxyTransport(), "fetch");
    }
  } finally {
    globalThis.localStorage = previousStorage;
    globalThis.document = previousDocument;
  }
});
