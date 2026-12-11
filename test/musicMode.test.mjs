import test from "node:test";
import assert from "node:assert/strict";
import {musicVideoRows} from "../src/services/media/musicMode.js";
test("music mode retains MV and excludes audio tracks, lyrics, reactions and Shorts",()=>{
 const rows=[{"id":"abcdefghijk","title":"Artist - Song (Official Music Video)"},{"id":"12345678901","title":"Official Audio"},{"id":"zzzzzzzzzzz","title":"Song MV","type":"short"},{"id":"yyyyyyyyyyy","title":"Song lyric video MV"},{"id":"xxxxxxxxxxx","title":"曲名 MV"},{"id":"wwwwwwwwwww","title":"song","musicVideoType":"MUSIC_VIDEO_TYPE_OMV"},{"id":"vvvvvvvvvvv","title":"MV reaction"},{"id":"uuuuuuuuuuu","title":"MV","musicVideoType":"MUSIC_VIDEO_TYPE_ATV"}];
 assert.deepEqual(musicVideoRows(rows).map(row=>row.id),["abcdefghijk","xxxxxxxxxxx","wwwwwwwwwww"]);
});
