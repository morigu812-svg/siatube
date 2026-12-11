import test from "node:test";
import assert from "node:assert/strict";
import { normalizeKazuImageSource, onKazuThumbnailLoad, restoreKazuThumbnail } from "../src/services/media/thumbnailDisplay.js";

const fixtures = [
  ["image/jpeg", "/9j/4AAQSkZJRgABAQAA"],
  ["image/png", "iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB"],
  ["image/webp", "UklGRhIAAABXRUJQVlA4IAAAAAA="],
  ["image/gif", "R0lGODlhAQABAAAAACwAAAAAAQABAAA="],
  ["image/bmp", "Qk02AAAAAAAAADYAAAAoAAAA"],
  ["image/avif", "AAAAGGZ0eXBhdmlmAAAAAGF2aWZtaWYx"],
];
function verify(normalizeKazuImageSource, onKazuThumbnailLoad, restoreKazuThumbnail, assert) {
  let checks=0;
  const ok=(value,msg)=>{assert(value,msg);checks++};
  for (const [mime,data] of fixtures) {
    const canonical="data:"+mime+";base64,"+data;
    ok(normalizeKazuImageSource("data:image/jpeg;base64,"+data)===canonical,"actual signature "+mime);
    ok(normalizeKazuImageSource(data)===canonical,"bare base64 "+mime);
    ok(normalizeKazuImageSource("data:application/octet-stream;base64,"+data.replace(/=+$/,"").replace(/\+/g,"-").replace(/\//g,"_").replace(/(.{12})/g,"$1\n"))===canonical,"url safe "+mime);
    let canvasCalls=0, sourceWrites=0;
    const image={
      get src(){return canonical},
      set src(value){sourceWrites++},
      naturalWidth:3840,naturalHeight:2160,
      getAttribute(){return canonical},
      ownerDocument:{createElement(){canvasCalls++;throw Error("unexpected canvas")}}
    };
    const ev={target:image};
    ok(!onKazuThumbnailLoad(ev),"no conversion "+mime);
    ok(!onKazuThumbnailLoad(ev),"repeated load unchanged");
    ok(!restoreKazuThumbnail(ev),"no replacement required");
    ok(canvasCalls===0&&sourceWrites===0,"no resize, encoding or src write");
    ok(image.src===canonical&&image.naturalWidth===3840&&image.naturalHeight===2160,"original image preserved");
  }
  for (const value of ["https://example.test/image.png","https://siatube-web.online/?token=test","data:image/jpeg;base64,AAEC","dQw4w9WgXcQ","data:image/svg+xml,%3Csvg%3E"]) {
    ok(normalizeKazuImageSource(value)===value,"unrelated source unchanged");
  }
  const source="data:image/png;base64,"+fixtures[1][1];
  const image={src:source,naturalWidth:64,naturalHeight:32,getAttribute(){return this.src},ownerDocument:{createElement(){throw Error("canvas unavailable")}}};
  ok(!onKazuThumbnailLoad({target:image})&&image.src===source,"canvas failure preserves image");
  return checks;
}

test("embedded raster MIME normalization preserves original bytes without recompression", () => {
  assert.ok(verify(normalizeKazuImageSource, onKazuThumbnailLoad, restoreKazuThumbnail, assert.ok) > 40);
});


test("repeated normalization preserves bytes and invalid input after cache churn",()=>{
 for(let i=0;i<180;i++){
  const raw="/9j/4AAQSkZJRgABAQAA"+"AAAA".repeat(i);
  const canonical="data:image/jpeg;base64,"+raw;
  assert.equal(normalizeKazuImageSource(raw),canonical);assert.equal(normalizeKazuImageSource(raw),canonical);
 }
 assert.equal(normalizeKazuImageSource("data:image/svg+xml;base64,PHN2Zz4="),"data:image/svg+xml;base64,PHN2Zz4=");
});
