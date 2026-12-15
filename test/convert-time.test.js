import assert from "node:assert/strict";
import { test } from "node:test";
import * as time from "../src/convert/time.js";

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * 1e-9, `${actual} is not ${expected}`);

test("converts minute to second", () => {
  close(time.minuteToSecond(2), 120);
});

test("converts second to minute", () => {
  close(time.secondToMinute(2), 0.03333333333333333);
});

test("converts hour to second", () => {
  close(time.hourToSecond(2), 7200);
});

test("converts second to hour", () => {
  close(time.secondToHour(2), 0.0005555555555555556);
});

test("converts day to second", () => {
  close(time.dayToSecond(2), 172800);
});

test("converts second to day", () => {
  close(time.secondToDay(2), 2.3148148148148147e-05);
});

test("converts week to second", () => {
  close(time.weekToSecond(2), 1209600);
});

test("converts second to week", () => {
  close(time.secondToWeek(2), 3.306878306878307e-06);
});

test("converts millisecond to second", () => {
  close(time.millisecondToSecond(2), 0.002);
});

test("converts second to millisecond", () => {
  close(time.secondToMillisecond(2), 2000.0);
});

test("rejects a value that is not a number", () => {
  assert.throws(() => time.secondToMinute("5"), TypeError);
});
