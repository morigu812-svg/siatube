import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("the app and routed content fill the viewport even with an empty list", () => {
  const app = read("src/App.vue");
  assert.match(app, /#app\s*\{[^}]*min-height:\s*100vh;[^}]*min-height:\s*100dvh;/);
  assert.match(app, /\.app-content\s*\{[^}]*min-height:\s*calc\(100vh - 52px\);[^}]*min-height:\s*calc\(100dvh - 52px\);/);
  assert.match(app, /min-height:\s*calc\(100dvh - 140px - env\(safe-area-inset-bottom, 0px\)\)/);
  const css = read("src/styles/global.css");
  assert.match(css, /html:root,html:root\.dark-mode,body,#app\s*\{[^}]*background-color:#060b15!important/);
  assert.match(css, /\.app-content:not\(\.watch-page\)\s*\{[^}]*background-color:#060b15/);
});
