import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/styles/global.css", import.meta.url), "utf8");
test("glass theme uses local wallpaper and bounded spring motion", () => {
  assert.match(css, /--kg-wallpaper:url\("data:image\/svg\+xml,/);
  assert.match(css, /--kg-spring:cubic-bezier\(/);
  assert.match(css, /:not\(:disabled\):active\s*\{\s*transform:scale\(\.94\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /prefers-reduced-transparency:reduce/);
  assert.doesNotMatch(css, /CYBER EDITION/);
});
