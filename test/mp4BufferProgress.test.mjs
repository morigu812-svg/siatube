import { test } from "node:test";
import assert from "node:assert/strict";
import { getMp4BufferedPercent } from "../src/utils/player/mp4BufferProgress.js";
const media = (duration, ranges) => ({
  duration, buffered: { length: ranges.length, start: i => ranges[i][0], end: i => ranges[i][1] },
});
test("unknown duration has no invented percentage", () => {
  for (const d of [NaN, Infinity, 0]) assert.equal(getMp4BufferedPercent(media(d, [])), null);
});
test("reports only actual buffered time including gaps after seeking", () => {
  for (const [ranges, expected] of [[[],0], [[[0,25]],25], [[[0,20],[50,80]],50], [[[0,20],[15,40]],40], [[[50,60]],10], [[[0,99.8]],99], [[[0,150]],100]]) {
    assert.equal(getMp4BufferedPercent(media(100,ranges)),expected);
  }
});

test("long videos report actual tenths of a percent", () => {
  assert.equal(getMp4BufferedPercent(media(7200, [[0, 18]]), true), 0.2);
  assert.equal(getMp4BufferedPercent(media(7200, [[0, 72]]), true), 1);
  assert.equal(getMp4BufferedPercent(media(7200, [[0, 7200]]), true), 100);
  assert.equal(getMp4BufferedPercent(media(NaN, []), true), null);
});
