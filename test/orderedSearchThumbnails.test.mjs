import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kazuVideoWebpSources, kazuAdvanceWebp, kazuWebpPlaceholder } from "../src/services/media/thumbnailQuality.js";

function harness(stateCode, methodCode) {
  const frames = new Map(), timers = new Map();
  let id = 0;
  const enqueue = (queue, cb) => { queue.set(++id, cb); return id; };
  const options = new Function("requestAnimationFrame","cancelAnimationFrame","setTimeout","clearTimeout","kazuVideoWebpSources","kazuAdvanceWebp","kazuWebpPlaceholder",
    "return ({" + stateCode + "methods: {" + methodCode + "}});")(
      cb => enqueue(frames, cb), key => frames.delete(key), cb => enqueue(timers, cb), key => timers.delete(key),kazuVideoWebpSources,kazuAdvanceWebp,kazuWebpPlaceholder);
  const state = {
    ...options.data(), ...options.methods,
    sequentialThumbnails: true,
    videos: [
      { id: "a", type: "video", thumbnails: { medium: {url: "https://images.test/a.webp"} } },
      { id: "b", type: "channel", channelIcon: "https://images.test/b" },
      { id: "c", type: "video", thumbnails: { medium: {url: "https://images.test/c.webp"}, candidates:[{url:"https://images.test/c.webp"},{url:"https://images.test/fallback-c.webp"}] } },
    ],
    normalizeKazuImageSource: value => value,
    restoreKazuThumbnail: () => false,
    onKazuThumbnailLoad: () => false,
    getPrimaryThumbnail: id => "https://images.test/fallback-" + id,
    onImageError: () => { state.originalErrors++; },
    onChannelIconError: () => { state.originalErrors++; },
    originalErrors: 0,
  };
  const paint = () => { for (const [key, cb] of [...frames]) { frames.delete(key); cb(); } };
  const next = () => { paint(); paint(); };
  const expire = () => { for (const [key, cb] of [...timers]) { timers.delete(key); cb(); } };
  return { state, options, paint, next, expire, frames, timers };
}
function verify(stateCode, methodCode, assert) {
  const {state:s, options:o, paint,next,expire,frames,timers}=harness(stateCode,methodCode);
  let checks=0;
  const ok=(value,message)=>{assert(value,message);checks++;};
  o.mounted.call(s);
  ok(!s.canLoadThumbnail(0)&&!s.canLoadThumbnail(1),"text first");
  paint();
  ok(!s.canLoadThumbnail(0),"paint before image");
  paint();
  ok(s.canLoadThumbnail(0)&&s.thumbnailPending(0)&&!s.canLoadThumbnail(1),"only first image loads");
  let conversions = 0;
  s.onKazuThumbnailLoad = () => { conversions++; return true; };
  s.onOrderedThumbnailLoad({target:{}},0);
  ok(conversions===1,"conversion initiated without waiting for second load");
  ok(s.canLoadThumbnail(0)&&!s.thumbnailPending(0)&&!s.canLoadThumbnail(1),"first reveals before second");
  let restores = 0;
  s.restoreKazuThumbnail = () => { restores++; return true; };
  s.onOrderedThumbnailError({target:{}},s.videos[1],1);
  ok(restores===1&&s.canLoadThumbnail(0),"channel icon restoration remains supported");
  s.restoreKazuThumbnail = () => false;
  next();
  ok(s.canLoadThumbnail(1)&&s.thumbnailPending(1)&&!s.canLoadThumbnail(2),"second in order");
  s.onOrderedThumbnailError({target:{}},s.videos[1],1);
  ok(!s.canLoadThumbnail(1)&&s.thumbnailFinished===2,"failed channel skipped");
  next();
  const image={dataset:{},style:{},getAttribute(){return this.src},src:"https://images.test/c.webp"};
  s.onOrderedThumbnailError({target:image},s.videos[2],2);
  ok(image.src==="https://images.test/fallback-c.webp"&&s.thumbnailPending(2)&&timers.size===1,"one existing fallback");
  expire();
  ok(s.thumbnailFinished===3&&s.canLoadThumbnail(2)&&frames.size===0,"timeout progresses but retains the image");
  s.onOrderedThumbnailLoad({target:image},2);
  ok(s.thumbnailFinished===3&&s.canLoadThumbnail(2)&&conversions===2,"late load remains displayable");
  s.videos.push({id:"d",type:"video",thumbnail:"https://images.test/d.webp"});
  o.watch["videos.length"].call(s);
  next();
  ok(s.thumbnailPending(3)&&s.canLoadThumbnail(3),"append preserves order");
  o.beforeUnmount.call(s);
  ok(timers.size===0&&frames.size===0&&s.thumbnailCursor===-1,"unmount cancels queue");
  s.sequentialThumbnails=false;
  ok(s.canLoadThumbnail(100)&&!s.thumbnailPending(0),"home not affected");
  s.onOrderedThumbnailError({target:{}},s.videos[0],0);
  s.onOrderedThumbnailError({target:{}},s.videos[1],1);
  ok(s.originalErrors===1,"channel error handling kept outside search");
  return checks;
}

test("ordered search image loading starts after paint and continues through failures, pagination, and unmount", () => {
  const source = readFileSync(new URL("../src/components/video/VideoList.vue", import.meta.url), "utf8");
  const i = source.indexOf("  data() {\n    return {\n      thumbnailCursor: -1,");
  const j = source.indexOf("    thumbnailSource(video) {", i);
  const k = source.indexOf("    onOrderedThumbnailError(event, video, index) {", j);
  const end = source.indexOf("\n    },", k) + 7;
  assert.ok(i >= 0 && j >= 0 && k >= 0);
  const stateCode = source.slice(i,j).replace(/(?:  )?methods:\s*\{\s*$/, "");
  assert.equal(verify(stateCode, source.slice(j,end), assert.ok), 15);
  const search = readFileSync(new URL("../src/views/SearchView.vue", import.meta.url), "utf8");
  assert.match(search, /renderKazuFilteredSearch/);
  const render = readFileSync(new URL("../src/services/media/searchVideoKinds.js", import.meta.url), "utf8");
  assert.match(render, /key:vm\.searchSequence,videos:vm\.videos/);
  assert.match(render, /sequentialThumbnails:true/);
});
