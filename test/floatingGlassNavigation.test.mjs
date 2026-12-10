import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/styles/liquid-glass.css", import.meta.url), "utf8");
const dock = css.slice(css.indexOf("/* Liquid Glass 2:"));
test("floating navigation reserves content space at all screen widths", () => {
  assert.match(dock, /padding-bottom:var\(--kg-dock-clearance\)!important/);
  assert.match(dock, /margin-left:0!important/);
  assert.match(dock, /\.sidebar\.hidden-mode[\s\S]*?display:block!important/);
  assert.match(dock, /grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
  assert.match(dock, /\.settings-modal \{[\s\S]*?bottom:var\(--kg-dock-clearance\)!important/);
});
test("the glass lens supports every route and pressed state, with accessibility fallbacks", () => {
  for (let i = 1; i <= 6; i++) {
    assert.ok(dock.includes(".sidebar-item:nth-child(" + i + ").active"));
    assert.ok(dock.includes(".sidebar-item:nth-child(" + i + "):active"));
  }
  assert.match(dock, /pointer-events:none/);
  assert.match(dock, /prefers-reduced-motion:reduce/);
  assert.match(dock, /prefers-reduced-transparency:reduce/);
});
