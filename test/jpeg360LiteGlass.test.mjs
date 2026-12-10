import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kazuThumbnailWidth, kazuPreferJpeg360, kazuVideoJpegSources, kazuJpeg360Url, kazuRelatedJpegLoad, kazuRelatedJpegError, kazuIsJpeg } from "../src/services/media/thumbnailQuality.js";
const png="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j1eoAAAAASUVORK5CYII=",jpg="data:image/jpeg;base64,/9j/2Q==";
const item={type:"video",id:"abcdefghijk",thumbnails:{standard:{url:png,width:120},candidates:[{url:png,width:120},{url:"https://example.test/x.webp",width:480},{url:jpg,width:320}]}};
test("search prefers 360-height native JPEG and retains JPEG sources only",()=>{
  const native=kazuJpeg360Url(item.id);
  assert.equal(kazuThumbnailWidth(item.thumbnails.standard),1);
  assert.deepEqual(kazuVideoJpegSources(item,true),[native,jpg]);
  assert.deepEqual(kazuVideoJpegSources(item,false),[jpg,native]);
  assert.ok(kazuPreferJpeg360([item])[0].thumbnails.candidates.every(kazuIsJpeg));
  const high={url:"https://example.test/high.jpg",width:640};
  assert.deepEqual(kazuVideoJpegSources({...item,thumbnails:{standard:high,candidates:[item.thumbnails.standard]}},true),[high.url,native]);
  assert.equal(kazuIsJpeg({url:"data:image/jpeg;base64,"+png.split(",")[1]}),false);
  const channel={type:"channel",channelIcon:png};
  assert.equal(kazuPreferJpeg360([channel])[0],channel);
});
test("related video errors try JPEG only, then hide the image",()=>{
  const native=kazuJpeg360Url(item.id);
  const make=()=>({src:native,naturalWidth:120,style:{},getAttribute(){return this.src},removeAttribute(){delete this.src}});
  const a=make(),b=make();
  kazuRelatedJpegLoad({target:a},{type:"video",videoId:item.id,base64imge:png});
  assert.equal(a.src,undefined);assert.equal(a.style.display,"none");
  const related={type:"video",videoId:item.id,base64imge:jpg};
  kazuRelatedJpegLoad({target:b},related);assert.equal(b.src,jpg);
  kazuRelatedJpegError({target:b},related);assert.equal(b.src,undefined);
});
test("glass uses static tints and no JavaScript lens mounting",()=>{
  const css=readFileSync(new URL("../src/styles/global.css",import.meta.url),"utf8");
  const sidebar=readFileSync(new URL("../src/components/layout/Sidebar.vue",import.meta.url),"utf8");
  assert.doesNotMatch(css,/[;{]\s*(?:-webkit-)?backdrop-filter\s*:\s*blur\(/);
  assert.doesNotMatch(sidebar,/mountGlassDockMotion\(dockNav/);
  assert.match(css,/kg-lite-sheet-in 200ms/);
});
