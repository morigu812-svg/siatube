import test from "node:test";
import assert from "node:assert/strict";
import { readEmbeddedThumbnailDimensions, rankThumbnailEntries, thumbnailCandidateSources, bestThumbnail, nextThumbnailSource, thumbnailPresentation } from "../src/services/media/thumbnailQuality.js";
import { normalizeSearchItems } from "../src/services/api/siatubeAdapters.js";

const low = "data:image/jpeg;base64,/9j/wAARCABaAHgDAREAAhEAAxEA/9k=";
const high = "data:image/jpeg;base64,/9j/wAARCALQBQADAREAAhEAAxEA/9k=";
const medium = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAAFoCAIAAAA=";

test("read real dimensions and prefer actual resolution to declared width", () => {
  assert.deepEqual(readEmbeddedThumbnailDimensions(high), {width:1280,height:720});
  assert.deepEqual(readEmbeddedThumbnailDimensions(medium), {width:640,height:360});
  assert.equal(bestThumbnail({thumbnails:[{width:1280,url:low},{width:120,url:high}]}), high);
});
test("retain high-resolution dictionary and standalone candidates after search adaptation", () => {
  const [item] = normalizeSearchItems([{videoId:"abcdefghijk",thumbnails:{default:{url:low},standard:{url:medium}},thumbnail:high}]);
  const ranked = rankThumbnailEntries(item);
  assert.deepEqual(ranked.slice(0,3).map(x=>x.width), [1280,640,120]);
  assert.equal(bestThumbnail(item), high);
  assert.equal(nextThumbnailSource(high,ranked.map(x=>x.url)), medium);
});
test("fallback does not override a supplied image and unsafe schemes are ignored", () => {
  assert.equal(bestThumbnail({thumbnail:low},"https://images.example/hqdefault.jpg"),low);
  assert.equal(bestThumbnail({thumbnail:"javascript:alert(1)"}),"");
  assert.equal(nextThumbnailSource(low,[high,medium,low]),"");
  assert.equal(thumbnailPresentation({thumbnail:low,thumbnails:[{url:high}]}).base64imge,high);
});


test("rendering reuses ranked API candidates and preserves fallback", () => {
  const ranked = rankThumbnailEntries({thumbnails:[{url:low},{url:high},{url:medium},{url:high}]});
  const item = {thumbnails:{candidates:ranked}};
  assert.deepEqual(thumbnailCandidateSources(item), [high,medium,low]);
  assert.deepEqual(thumbnailCandidateSources(item,"https://example.com/fallback.jpg"), [high,medium,low,"https://example.com/fallback.jpg"]);
});
