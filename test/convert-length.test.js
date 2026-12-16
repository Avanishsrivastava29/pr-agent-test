import assert from "node:assert/strict";
import { test } from "node:test";
import * as length from "../src/convert/length.js";

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * 1e-9, `${actual} is not ${expected}`);

test("converts kilometre to metre", () => {
  close(length.kilometreToMetre(2), 2000);
});

test("converts metre to kilometre", () => {
  close(length.metreToKilometre(2), 0.002);
});

test("converts centimetre to metre", () => {
  close(length.centimetreToMetre(2), 0.02);
});

test("converts metre to centimetre", () => {
  close(length.metreToCentimetre(2), 200.0);
});

test("converts millimetre to metre", () => {
  close(length.millimetreToMetre(2), 0.002);
});

test("converts metre to millimetre", () => {
  close(length.metreToMillimetre(2), 2000.0);
});

test("converts mile to metre", () => {
  close(length.mileToMetre(2), 3218.688);
});

test("converts metre to mile", () => {
  close(length.metreToMile(2), 0.0012427423844746678);
});

test("converts yard to metre", () => {
  close(length.yardToMetre(2), 1.8288);
});

test("converts metre to yard", () => {
  close(length.metreToYard(2), 2.1872265966754156);
});

test("converts foot to metre", () => {
  close(length.footToMetre(2), 0.6096);
});

test("converts metre to foot", () => {
  close(length.metreToFoot(2), 6.561679790026246);
});

test("converts inch to metre", () => {
  close(length.inchToMetre(2), 0.0508);
});

test("converts metre to inch", () => {
  close(length.metreToInch(2), 78.74015748031496);
});

test("rejects a value that is not a number", () => {
  assert.throws(() => length.metreToKilometre("5"), TypeError);
});
