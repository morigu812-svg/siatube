import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
const source = readFileSync(new URL("../src/views/SearchView.vue", import.meta.url), "utf8");

function harness(search) {
  const methods = source.slice(source.indexOf("    resetSearchActivity() {"), source.indexOf("\n    loadMore()"));
  const timers = new Map();
  let id = 0;
  const timer = (fn, ms) => { timers.set(++id, {fn, ms}); return id; };
  const clear = id => timers.delete(id);
  const state = {
    ...runInNewContext("({" + methods + "})", {
      searchSiaTube: search, normalizeSearchItems: items => items || [],
      searchErrorMessage: () => "error", performance, console, AbortController,
      setTimeout: timer, clearTimeout: clear, setInterval: timer, clearInterval: clear,
    }),
    searchSequence: 0, loading: false, loadingMore: false, retrying: false,
    activeSearchKey: null, videos: [], searchDeadline: null, searchTicker: null,
  };
  return {state, timers};
}

test("a stuck API promise cannot keep the search view loading", () => {
  const {state, timers} = harness(() => new Promise(() => {}));
  void state.fetchSearchResults("test");
  assert.equal(state.loading, true);
  [...timers.values()].find(t => t.ms === 30000).fn();
  assert.equal(state.loading, false);
  assert.equal(state.activeSearchKey, null);
  assert.match(state.error, /30秒/);
  assert.equal(timers.size, 0);
});

test("late results cannot replace a canceled search", async () => {
  let resolve;
  const {state, timers} = harness(() => new Promise(r => { resolve = r; }));
  const pending = state.fetchSearchResults("test");
  state.cancelSearch();
  resolve({items: [{id: "one"}]});
  await pending;
  assert.equal(state.videos.length, 0);
  assert.equal(state.loading, false);
  assert.match(state.error, /中止/);
  assert.equal(timers.size, 0);
});
