import assert from "node:assert/strict";
import { test } from "node:test";
import { pageCount } from "../src/pagination.js";

test("splits items into pages", () => {
  assert.equal(pageCount(20, 10), 2);
});

test("counts a part-filled last page", () => {
  assert.equal(pageCount(21, 10), 3);
});
