import { test } from "node:test";
import assert from "node:assert/strict";
import { selectMp4Download360 } from "../src/services/api/siatubeAdapters.js";
const good = { mediaType: "muxed", ext: "mp4", resolution: "640x360", streamUrl: "https://media.example/360.mp4" };
test("MP4 playback selects the 360p muxed download, not a larger stream", () => {
  const data = { streams: { muxed: [{ ...good, resolution: "1280x720", streamUrl: "https://media.example/720.mp4" }, good] } };
  assert.equal(selectMp4Download360(data)?.url, good.streamUrl);
});
test("missing 360p, DRM, video-only or other formats do not silently switch modes", () => {
  for (const entry of [{...good, resolution:"1280x720"}, {...good, hasDrm:true}, {...good, ext:"webm"}, {...good, mediaType:"video_only"}, {...good, streamUrl:"http://media.example/360.mp4"}, {...good,isM3u8:true}]) {
    assert.equal(selectMp4Download360({streams:{muxed:[entry]}}), null);
  }
});
