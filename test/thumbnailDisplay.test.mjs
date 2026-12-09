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
    let calls=0;
    const canvas={getContext(){return {fillRect(){},drawImage(){calls++}}},toDataURL(mime,quality){ok(mime==="image/jpeg"&&quality===0.9,"encode jpeg");return "data:image/jpeg;base64,"+fixtures[0][1]}};
    const image={src:canonical,naturalWidth:640,naturalHeight:360,getAttribute(){return this.src},ownerDocument:{createElement(){return canvas}}};
    const ev={target:image};
    if(mime==="image/jpeg")ok(!onKazuThumbnailLoad(ev)&&calls===0,"skip jpeg");
    else {
      ok(onKazuThumbnailLoad(ev)&&calls===1,"convert "+mime);
      ok(!onKazuThumbnailLoad(ev)&&calls===1,"no conversion loop");
      ok(restoreKazuThumbnail(ev)&&image.src===canonical,"preserve original");
      ok(!onKazuThumbnailLoad(ev)&&calls===1,"no retry loop");
    }
  }
  for (const value of ["https://example.test/image.png","https://siatube-web.online/?token=test","data:image/jpeg;base64,AAEC","dQw4w9WgXcQ","data:image/svg+xml,%3Csvg%3E"]) {
    ok(normalizeKazuImageSource(value)===value,"unrelated source unchanged");
  }
  const source="data:image/png;base64,"+fixtures[1][1];
  const image={src:source,naturalWidth:64,naturalHeight:32,getAttribute(){return this.src},ownerDocument:{createElement(){throw Error("canvas unavailable")}}};
  ok(!onKazuThumbnailLoad({target:image})&&image.src===source,"canvas failure preserves image");
  return checks;
}

test("embedded raster MIME normalization and JPEG conversion preserve successful decoding", () => {
  assert.ok(verify(normalizeKazuImageSource, onKazuThumbnailLoad, restoreKazuThumbnail, assert.ok) > 40);
});
