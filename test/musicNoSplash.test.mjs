import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("Music has no startup overlay or timer, while Tube retains its splash", () => {
  const markup = path => readFileSync(new URL(path, import.meta.url), "utf8").split('<script type="module">')[0];
  const music = markup("../dist/kazutube-music-full.html.txt");
  const tube = markup("../dist/siatube-full.html.txt");
  assert.match(music, /data-kazu-edition="music"/);
  assert.match(music, /id="app"/);
  assert.doesNotMatch(music, /id="kazu-startup"|kazu-startup-style|splash\.dataset\.paintedAt/);
  assert.match(tube, /id="kazu-startup"/);
});
