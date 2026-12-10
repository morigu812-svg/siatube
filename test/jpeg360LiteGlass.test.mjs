import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kazuThumbnailWidth, kazuPreferJpeg360, kazuJpeg360Url, kazuRelatedJpegLoad, kazuRelatedJpegSource } from "../src/services/media/thumbnailQuality.js";
const png="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j1eoAAAAASUVORK5CYII=";
test("native JPEG at 480x360 with original fallback and no unnecessary re-encoding",()=>{
  const low={url:png,width:120};
  const item={type:"video",id:"abcdefghijk",thumbnails:{standard:low,candidates:[low]}};
  assert.equal(kazuThumbnailWidth(low),1);
  const set=kazuPreferJpeg360([item])[0].thumbnails;
  assert.equal(set.standard.url,kazuJpeg360Url(item.id));
  assert.equal(set.standard.height,360);
  assert.equal(set.candidates[1],low);
  const high={url:"https://example.test/high.jpg",width:640};
  assert.equal(kazuPreferJpeg360([{...item,thumbnails:{standard:high,candidates:[high,low]}}])[0].thumbnails.standard,high);
  assert.equal(kazuPreferJpeg360([{...item,type:"playlist"}])[0].thumbnails,item.thumbnails);
});
test("low-resolution default JPEG placeholders fall back to the original",()=>{
  const item={type:"video",videoId:"abcdefghijk",base64imge:png};
  const image={src:kazuRelatedJpegSource(item),naturalWidth:120,getAttribute(){return this.src}};
  kazuRelatedJpegLoad({target:image},item);
  assert.equal(image.src,png);
});
test("glass uses static tints and no JavaScript lens mounting",()=>{
  const css=readFileSync(new URL("../src/styles/global.css",import.meta.url),"utf8");
  const sidebar=readFileSync(new URL("../src/components/layout/Sidebar.vue",import.meta.url),"utf8");
  assert.doesNotMatch(css,/[;{]\s*(?:-webkit-)?backdrop-filter\s*:\s*blur\(/);
  assert.doesNotMatch(sidebar,/mountGlassDockMotion\(dockNav/);
  assert.match(css,/kg-lite-sheet-in 200ms/);
});
