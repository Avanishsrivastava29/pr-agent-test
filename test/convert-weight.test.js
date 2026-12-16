import assert from "node:assert/strict";
import { test } from "node:test";
import * as weight from "../src/convert/weight.js";

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * 1e-9, `${actual} is not ${expected}`);

test("converts kilogram to gram", () => {
  close(weight.kilogramToGram(2), 2000);
});

test("converts gram to kilogram", () => {
  close(weight.gramToKilogram(2), 0.002);
});

test("converts milligram to gram", () => {
  close(weight.milligramToGram(2), 0.002);
});

test("converts gram to milligram", () => {
  close(weight.gramToMilligram(2), 2000.0);
});

test("converts tonne to gram", () => {
  close(weight.tonneToGram(2), 2000000);
});

test("converts gram to tonne", () => {
  close(weight.gramToTonne(2), 2e-06);
});

test("converts pound to gram", () => {
  close(weight.poundToGram(2), 907.18474);
});

test("converts gram to pound", () => {
  close(weight.gramToPound(2), 0.004409245243697552);
});

test("converts ounce to gram", () => {
  close(weight.ounceToGram(2), 56.69904625);
});

test("converts gram to ounce", () => {
  close(weight.gramToOunce(2), 0.07054792389916083);
});

test("rejects a value that is not a number", () => {
  assert.throws(() => weight.gramToKilogram("5"), TypeError);
});
