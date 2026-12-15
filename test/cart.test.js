import assert from "node:assert/strict";
import { test } from "node:test";
import { cartTotal } from "../src/cart.js";

test("adds price times quantity", () => {
  assert.equal(cartTotal([{ price: 100, quantity: 2 }, { price: 50, quantity: 1 }]), 250);
});

test("an empty cart costs nothing", () => {
  assert.equal(cartTotal([]), 0);
});
