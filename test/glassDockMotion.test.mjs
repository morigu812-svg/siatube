import test from "node:test";
import assert from "node:assert/strict";
import { stepGlassDockSpring, glassDockShape } from "../src/composables/glassDockMotion.js";
test("spring overshoots and settles", () => {
  let s = {position:0,velocity:0}, peak=0;
  for(let i=0;i<180;i++){s=stepGlassDockSpring(s,4,1/60);peak=Math.max(peak,s.position)}
  assert.ok(peak>4 && peak<4.6);
  assert.deepEqual(s,{position:4,velocity:0});
});
test("rapid changes retarget the same spring", () => {
  let s={position:0,velocity:0};
  for(let i=0;i<8;i++)s=stepGlassDockSpring(s,4,1/60);
  const previous=s.position;
  s=stepGlassDockSpring(s,1,1/60);
  assert.ok(Math.abs(s.position-previous)<1);
  for(let i=0;i<180;i++)s=stepGlassDockSpring(s,1,1/60);
  assert.deepEqual(s,{position:1,velocity:0});
});
test("lens responds to touch and velocity", () => {
  assert.ok(glassDockShape(10,0).x>1 && glassDockShape(10,0).y<1);
  assert.ok(glassDockShape(0,1).x>1 && glassDockShape(0,1).y>1);
  assert.deepEqual(glassDockShape(0,0),{x:1,y:1});
});
