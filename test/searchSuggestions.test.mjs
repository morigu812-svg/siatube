import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const component = readFileSync(new URL("../src/components/layout/HeaderSearch.vue", import.meta.url), "utf8");
const script = component.split("<script setup>")[1].split("</script>")[0];

function setup(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const requests = [];
  const storage = new Map();
  let unmount;
  const context = vm.createContext({
    ref: (value) => ({ value }),
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key,value) => storage.set(key,value) },
    defineEmits: () => () => {},
    defineProps: () => ({}),
    onMounted() {},
    onBeforeUnmount(callback) { unmount = callback; },
    watch() {},
    setTimeout,
    clearTimeout,
    AbortController,
    document: { removeEventListener() {} },
    fetchSearchSuggestions(keyword, signal) {
      return new Promise((resolve) => requests.push({ keyword, signal, resolve }));
    },
  });
  vm.runInContext(script.slice(script.indexOf("const emit =")) + `
    globalThis.search = { query, suggestions, onInput, clearQuery, submitSearch, onClickOutside, searchFormRef, showSearchHistory, closeSearchSuggestions, onSuggestionClick };
  `, context);
  return { ...context.search, requests, unmount, storage };
}

const flush = () => new Promise((resolve) => setImmediate(resolve));

test("suggestions wait for 250ms of inactivity and use the latest input", async (t) => {
  const search = setup(t);
  search.query.value = "first";
  search.onInput();
  t.mock.timers.tick(249);
  assert.equal(search.requests.length, 0);
  search.query.value = " latest ";
  search.onInput();
  t.mock.timers.tick(249);
  assert.equal(search.requests.length, 0);
  t.mock.timers.tick(1);
  assert.equal(search.requests.length, 1);
  assert.equal(search.requests[0].keyword, "latest");
  search.requests[0].resolve(["latest result"]);
  await flush();
  assert.deepEqual(Array.from(search.suggestions.value), ["latest result"]);
});

test("new input aborts old requests and ignores stale responses", async (t) => {
  const search = setup(t);
  search.query.value = "old";
  search.onInput();
  t.mock.timers.tick(250);
  search.query.value = "new";
  search.onInput();
  assert.equal(search.requests[0].signal.aborted, true);
  t.mock.timers.tick(250);
  search.requests[1].resolve(["new result"]);
  await flush();
  search.requests[0].resolve(["old result"]);
  await flush();
  assert.deepEqual(Array.from(search.suggestions.value), ["new result"]);
});

for (const action of ["clearQuery", "submitSearch", "unmount", "outside", "empty"]) {
  test(`${action} cancels pending suggestions`, (t) => {
    const search = setup(t);
    search.query.value = "query";
    search.onInput();
    if (action === "outside") {
      search.searchFormRef.value = { contains: () => false };
      search.onClickOutside({ target: {} });
    } else if (action === "empty") {
      search.query.value = "  ";
      search.onInput();
    } else search[action]();
    t.mock.timers.tick(250);
    assert.equal(search.requests.length, 0);
  });
}

test("search field opens local, newest-first search history and selecting an entry searches again", (t) => {
  const search = setup(t);
  for (const keyword of ["猫", "音楽", "猫"]) {
    search.query.value = keyword;
    search.submitSearch();
  }
  search.showSearchHistory();
  assert.deepEqual(Array.from(search.suggestions.value), ["猫", "音楽"]);
  search.onSuggestionClick(1);
  assert.equal(search.query.value, "音楽");
  search.showSearchHistory();
  assert.deepEqual(Array.from(search.suggestions.value), ["音楽", "猫"]);
  assert.deepEqual(JSON.parse(search.storage.get("kazu-search-history-v1")), ["音楽", "猫"]);
  search.closeSearchSuggestions();
  assert.equal(search.suggestions.value.length, 0);
  assert.equal(search.requests.length, 0);
});
test("history opens from touch and keyboard focus", () => {
  assert.match(component, /@focus="query.trim\(\) \? onInput\(\) : showSearchHistory\(\)"/);
  assert.match(component, /@click="!suggestions.length/);
  assert.match(component, /@click="onSuggestionClick\(index\)"/);
});

test("search history has no expiry and does not discard older searches after 100 entries", t=>{
  const search=setup(t);
  for(let i=0;i<150;i++){search.query.value="query "+i;search.submitSearch();}
  const saved=JSON.parse(search.storage.get("kazu-search-history-v1"));
  assert.equal(saved.length,150);assert.equal(saved.at(-1),"query 0");
  search.showSearchHistory();assert.equal(search.suggestions.value.length,150);
});
