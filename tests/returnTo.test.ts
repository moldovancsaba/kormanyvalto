import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeReturnTo } from "../src/lib/auth";

test("a return page stays on this site", () => {
  for (const evil of ["//evil.example", "/\\evil.example", "https://evil.example/x", "https://www.kormanyvalto.com//evil.example", "javascript:alert(1)"]) {
    assert.equal(normalizeReturnTo(evil), "/", evil);
  }
  assert.equal(normalizeReturnTo("/vip?x=1#a"), "/vip?x=1#a");
  assert.equal(normalizeReturnTo("https://www.kormanyvalto.com/vip"), "/vip");
  assert.equal(normalizeReturnTo(null), "/");
});
