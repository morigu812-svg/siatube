import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import {
  KAZU_DEFAULT_PROXY_URL,
  loadRequestProxy,
  loadRequestProxyJsonp,
  saveRequestProxy,
  saveRequestProxyJsonp,
} from "../src/services/network/requestProxy.js";

const expected = "https://script.google.com/macros/s/AKfycbw1jOd5EoWpPbhjCwaRgQr_LKZeOk9cN_O8wEsugF44dleFVVtz-iKzLaxar8WLkgbDFQ/exec";

test("toggling JSONP selects and saves the correct proxy before checking it", (t) => {
  const original = globalThis.localStorage;
  const values = new Map();
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
  };
  t.after(() => {
    if (original === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = original;
  });

  const source = readFileSync(new URL("../src/views/SettingsView.vue", import.meta.url), "utf8");
  const match = source.match(/const handleRequestProxyJsonpToggle = \(\) => \{[\s\S]*?\n\};/);
  assert.ok(match);
  const requestProxyJsonpEnabled = { value: false };
  const requestProxyUrl = { value: "https://custom.test/" };
  saveRequestProxy(requestProxyUrl.value);
  const checks = [];
  const toggle = runInNewContext(match[0] + "\nhandleRequestProxyJsonpToggle;", {
    requestProxyJsonpEnabled,
    requestProxyUrl,
    KAZU_DEFAULT_PROXY_URL,
    saveRequestProxy,
    saveRequestProxyJsonp,
    restoreRequestProxyCheck: () => checks.push([loadRequestProxy().url, loadRequestProxyJsonp()]),
  });

  toggle();
  assert.equal(requestProxyUrl.value, expected);
  assert.equal(loadRequestProxy().url, expected);
  assert.equal(loadRequestProxyJsonp(), true);
  assert.deepEqual(checks, [[expected, true]]);

  toggle();
  assert.equal(loadRequestProxyJsonp(), false);
  assert.equal(requestProxyUrl.value, KAZU_DEFAULT_PROXY_URL);
  assert.equal(loadRequestProxy().url, KAZU_DEFAULT_PROXY_URL);
  assert.deepEqual(checks[1], [KAZU_DEFAULT_PROXY_URL, false]);

  requestProxyUrl.value = saveRequestProxy("https://another.test/");
  toggle();
  assert.equal(requestProxyUrl.value, expected);
  assert.deepEqual(checks[2], [expected, true]);

  requestProxyUrl.value = saveRequestProxy("https://manual.test/");
  toggle();
  assert.equal(requestProxyUrl.value, KAZU_DEFAULT_PROXY_URL);
  assert.equal(loadRequestProxy().url, KAZU_DEFAULT_PROXY_URL);
  assert.deepEqual(checks[3], [KAZU_DEFAULT_PROXY_URL, false]);
});

test("the default proxy reset button is hidden when JSONP is enabled", () => {
  const source = readFileSync(new URL("../src/views/SettingsView.vue", import.meta.url), "utf8");
  const match = source.match(/v-if="([^"]+)"\s+type="button"\s+class="proxy-default-button"/);
  assert.ok(match);
  const defaultUrl = "https://default.test/";
  for (const [enabled, url, visible] of [
    [true, defaultUrl, false],
    [true, expected, false],
    [true, "", false],
    [false, defaultUrl, false],
    [false, expected, true],
    [false, "", true],
    [false, " " + defaultUrl + " ", false],
  ]) {
    assert.equal(runInNewContext(match[1], {
      requestProxyJsonpEnabled: enabled,
      requestProxyUrl: url,
      KAZU_DEFAULT_PROXY_URL: defaultUrl,
    }), visible);
  }
});
