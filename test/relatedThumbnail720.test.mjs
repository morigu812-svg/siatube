import test from 'node:test';
import assert from 'node:assert/strict';
import { kazuRelatedWebpSource, kazuRelatedWebpError, kazuRelatedWebpLoad, kazuVideoWebpSource } from '../src/services/media/thumbnailQuality.js';
const item = {videoId:'abcdefghijk'};
const hd = 'https://i.ytimg.com/vi_webp/abcdefghijk/maxresdefault.webp';
const low = 'https://i.ytimg.com/vi_webp/abcdefghijk/hqdefault.webp';
function image() { return {src:hd,naturalWidth:120,style:{},getAttribute(){return this.src;},removeAttribute(){this.src='';}}; }
test('watch thumbnails prefer 720p without changing search thumbnails',()=>{
 assert.equal(kazuRelatedWebpSource(item),hd);
 assert.equal(kazuVideoWebpSource(item),low);
});
test('missing HD images and placeholder images fall back without looping',()=>{
 const target=image(); kazuRelatedWebpLoad({target},item); assert.equal(target.src,low);
 kazuRelatedWebpError({target},item); assert.equal(target.src,''); assert.equal(target.style.display,'none');
 const failed=image(); kazuRelatedWebpError({target:failed},item); assert.equal(failed.src,low);
});
