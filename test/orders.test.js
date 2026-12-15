import assert from "node:assert/strict";
import { test } from "node:test";
import { getOrder } from "../src/orders.js";

test("returns the order", async () => {
  const db = { query: async () => [{ id: "o1", userId: "u1" }] };
  assert.deepEqual(await getOrder(db, "u1", "o1"), { id: "o1", userId: "u1" });
});
