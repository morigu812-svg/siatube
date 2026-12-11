import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../"+path, import.meta.url), "utf8");

test("Music GAS build does not start a second document replacement", () => {
  const source = read("src/composables/useAppNotifications.js");
  assert.match(source, /if \(!musicEdition\) checkForUpdate\(\)/);
  assert.match(source, /if \(musicEdition \|\| disposed \|\| temporaryUpdateLoading.value\) return/);
});
test("Published version matches both standalone build versions", () => {
  const version = JSON.parse(read("version.txt"));
  assert.equal(JSON.parse(read("package.json")).version,version);
  for(const path of ["dist/siatube-full.html.txt","dist/kazutube-music-full.html.txt"]){
    const html = read(path);
    assert.ok(html.includes('="'+version+'"') || html.includes('=`'+version+'`'));
    assert.ok(html.includes('KazuMusic v'+version));
  }
});
