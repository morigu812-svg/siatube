import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSearchItem } from "../src/services/api/siatubeAdapters.js";
import { normalizeThumbnailPayload, resolveThumbnailSource } from "../src/services/network/thumbnailSource.js";
import { base64ToArrayBuffer, arrayBufferToDataUrl, storedThumbnailValue } from "../src/utils/imageEncoding.js";
const png = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j1eoAAAAASUVORK5CYII=";
const correct = "data:image/png;base64," + png;
const wrong = "data:image/jpeg;base64," + png;
test("normalize supplied raster images and diverse search thumbnail formats without changing networking", () => {
  for (const item of [
    { thumbnails: { medium: { width: 320, base64: png } } },
    { thumbnails: [{ url: wrong }] },
    { thumbnail: { data: png } },
    { thumbnailUrl: "data:application/octet-stream;base64," + png },
  ]) {
    const api = normalizeThumbnailPayload({ ...item, videoId: "dQw4w9WgXcQ", type: "video" }, { mode: "txt" });
    assert.equal(normalizeSearchItem(api).thumbnails.medium.url, correct);
  }
  const payload = normalizeThumbnailPayload({thumbnail: wrong, description: wrong, url: wrong, channelIcons: [{url: wrong}]}, {mode: "txt"});
  assert.equal(payload.thumbnail, correct);
  assert.equal(payload.description, wrong);
  assert.equal(payload.url, wrong);
  assert.equal(payload.channelIcons[0].url, wrong);
  assert.equal(resolveThumbnailSource("https://example.test/thumb.png", "txt"), "https://example.test/thumb.png");
});
test("stored raster bytes retain their actual MIME, including legacy records", () => {
  const bytes = base64ToArrayBuffer(png.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""));
  assert.ok(bytes instanceof ArrayBuffer);
  assert.equal(arrayBufferToDataUrl(bytes), correct);
  assert.equal(storedThumbnailValue({thumbnailBinary: bytes}), correct);
});
