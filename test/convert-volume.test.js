import assert from "node:assert/strict";
import { test } from "node:test";
import * as volume from "../src/convert/volume.js";

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * 1e-9, `${actual} is not ${expected}`);

test("converts millilitre to litre", () => {
  close(volume.millilitreToLitre(2), 0.002);
});

test("converts litre to millilitre", () => {
  close(volume.litreToMillilitre(2), 2000.0);
});

test("converts cubicMetre to litre", () => {
  close(volume.cubicMetreToLitre(2), 2000);
});

test("converts litre to cubicMetre", () => {
  close(volume.litreToCubicMetre(2), 0.002);
});

test("converts usGallon to litre", () => {
  close(volume.usGallonToLitre(2), 7.570823568);
});

test("converts litre to usGallon", () => {
  close(volume.litreToUsGallon(2), 0.5283441047162969);
});

test("converts usPint to litre", () => {
  close(volume.usPintToLitre(2), 0.946352946);
});

test("converts litre to usPint", () => {
  close(volume.litreToUsPint(2), 4.226752837730375);
});

test("rejects a value that is not a number", () => {
  assert.throws(() => volume.litreToMillilitre("5"), TypeError);
});
