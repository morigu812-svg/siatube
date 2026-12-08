import test from "node:test";
import assert from "node:assert/strict";
import { normalizeEmbeddedImage } from "../src/services/media/thumbnailDisplay.js";
test("preserves JPEG and corrects mislabeled embedded images", () => {
  const jpeg = "data:image/jpeg;base64,/9j/AAAA";
  assert.equal(normalizeEmbeddedImage(jpeg), jpeg);
  assert.equal(normalizeEmbeddedImage("data:image/jpeg;base64,iVBORw0KGgoAAA"), "data:image/png;base64,iVBORw0KGgoAAA");
  assert.equal(normalizeEmbeddedImage("data:image/jpeg;base64,UklGRAAAA"), "data:image/webp;base64,UklGRAAAA");
  assert.equal(normalizeEmbeddedImage("https://example.com/image.jpg"), "https://example.com/image.jpg");
});
