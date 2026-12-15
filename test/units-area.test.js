import assert from "node:assert/strict";
import { test } from "node:test";
import * as area from "../src/units/area.js";

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * 1e-9, `${actual} is not ${expected}`);

test("converts hectare to squareMetre", () => {
  close(area.hectareToSquareMetre(2), 20000);
});

test("converts squareMetre to hectare", () => {
  close(area.squareMetreToHectare(2), 0.0002);
});

test("converts acre to squareMetre", () => {
  close(area.acreToSquareMetre(2), 8093.7128448);
});

test("converts squareMetre to acre", () => {
  close(area.squareMetreToAcre(2), 0.0004942107629343306);
});

test("converts squareFoot to squareMetre", () => {
  close(area.squareFootToSquareMetre(2), 0.18580608);
});

test("converts squareMetre to squareFoot", () => {
  close(area.squareMetreToSquareFoot(2), 21.527820833419444);
});

test("converts squareKilometre to squareMetre", () => {
  close(area.squareKilometreToSquareMetre(2), 2000000);
});

test("converts squareMetre to squareKilometre", () => {
  close(area.squareMetreToSquareKilometre(2), 2e-06);
});

test("rejects a value that is not a number", () => {
  assert.throws(() => area.squareMetreToHectare("5"), TypeError);
});
