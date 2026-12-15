import assert from "node:assert/strict";
import { test } from "node:test";
import { pageCount } from "../src/pagination.js";

test("splits items into pages", () => {
  assert.equal(pageCount(20, 10), 2);
});
