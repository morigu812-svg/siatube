import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
test("layout has independent desktop and mobile navigation and search rows",()=>{
 const css=read("src/styles/global.css");
 assert.match(css,/@media\(min-width:768px\)/);
 assert.match(css,/\.sidebar\.compact-mode\{width:72px!important/);
 assert.match(css,/\.app-content\.watch-page\.sidebar-closed\{margin-left:0!important/);
 assert.match(css,/@media\(max-width:767px\)/);
 assert.match(read("src/views/HomeView.vue"),/class="kazu-home-page"/);
 assert.match(read("src/views/SearchView.vue"),/class="kazu-search-page"/);
 assert.match(css,/\.kazu-search-page \.video-list\{display:flex;flex-direction:column/);
});
