import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("Music settings puts both quality selectors in the playback section only", () => {
  const vue = readFileSync(new URL("../src/views/SettingsView.vue", import.meta.url), "utf8");
  const playback = vue.slice(vue.indexOf("<h3>デフォルト再生方式</h3>"), vue.indexOf("<h3>MP4モードの画質</h3>"));
  assert.match(playback, /<template v-if="musicEdition">/);
  assert.match(playback, /aria-label="タイプ2優先画質"[\s\S]*?:value="preferredQuality"[\s\S]*?handlePreferredQualityChange/);
  assert.match(playback, /aria-label="MP4の画質"[\s\S]*?:value="mp4Quality"[\s\S]*?handleMp4QualityChange/);
  for (const title of ["エラー診断", "MP4モードの画質", "タイプ２優先画質"]) {
    assert.ok(new RegExp('<section v-if="!musicEdition" class="settings-section">\\s*<h3>'+title+'</h3>').test(vue), title);
  }
  assert.match(vue, /<!-- アンビエントライト -->\s*<section v-if="!musicEdition"/);
});

test("Music settings has readable responsive rows without changing option handlers",()=>{
 const view=readFileSync(new URL("../src/views/SettingsView.vue",import.meta.url),"utf8");
 const mode=readFileSync(new URL("../src/services/media/musicMode.js",import.meta.url),"utf8");
 assert.equal((view.match(/class="kazu-settings-mode-row"/g)||[]).length,2);
 assert.match(view,/class="kazu-settings-heading"/);
 assert.match(mode,/KAZU_MUSIC_SETTINGS_CSS/);
 assert.match(mode,/min-height:44px/);
 assert.match(mode,/@media\(max-width:430px\)/);
 assert.match(mode,/settings-modal-footer\{display:none\}/);
});
