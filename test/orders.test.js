import assert from "node:assert/strict";
import { test } from "node:test";
import { getOrder } from "../src/orders.js";

test("returns the order", async () => {
  const db = { query: async () => [{ id: "o1", userId: "u1" }] };
  assert.deepEqual(await getOrder(db, "u1", "o1"), { id: "o1", userId: "u1" });
});

test("only looks for the user's own orders", async () => {
  const calls = [];
  const db = { query: async (sql, params) => { calls.push({ sql, params }); return []; } };
  assert.equal(await getOrder(db, "u2", "o1"), null);
  assert.match(calls[0].sql, /userId = \?/);
  assert.deepEqual(calls[0].params, ["o1", "u2"]);
});
