import test from "node:test";
import assert from "node:assert/strict";
import { renderKazuSkeleton } from "../src/components/layout/KazuSkeleton.js";
const h = (type, props, children) => ({ type, props, children });
test("skeletons render bounded decorative placeholder cards and a status label", () => {
  for (const variant of ["grid", "library", "history", "rows", "comment", "menu"]) {
    const node = renderKazuSkeleton(h, {variant,count:3,heading:true,label:"loading"});
    assert.equal(node.props.role,"status");
    assert.equal(node.children[0].children,"loading");
    assert.equal(node.children[1].props["aria-hidden"],"true");
    assert.equal(node.children[1].children.at(-1).children.length,3);
    assert.ok(!JSON.stringify(node).includes('"type":"img"'));
  }
  assert.equal(renderKazuSkeleton(h,{count:100}).children[1].children.at(-1).children.length,8);
});
