const PER_SECOND = {
  minute: 60,
  hour: 3600,
  day: 86400,
  week: 604800,
  millisecond: 0.001,
};

function assertNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("value must be a finite number");
  }
}

/** Converts minute to second. */
export function minuteToSecond(value) {
  assertNumber(value);
  return value * PER_SECOND.minute;
}

/** Converts second to minute. */
export function secondToMinute(value) {
  assertNumber(value);
  return value / PER_SECOND.minute;
}

/** Converts hour to second. */
export function hourToSecond(value) {
  assertNumber(value);
  return value * PER_SECOND.hour;
}

/** Converts second to hour. */
export function secondToHour(value) {
  assertNumber(value);
  return value / PER_SECOND.hour;
}

/** Converts day to second. */
export function dayToSecond(value) {
  assertNumber(value);
  return value * PER_SECOND.day;
}

/** Converts second to day. */
export function secondToDay(value) {
  assertNumber(value);
  return value / PER_SECOND.day;
}

/** Converts week to second. */
export function weekToSecond(value) {
  assertNumber(value);
  return value * PER_SECOND.week;
}

/** Converts second to week. */
export function secondToWeek(value) {
  assertNumber(value);
  return value / PER_SECOND.week;
}

/** Converts millisecond to second. */
export function millisecondToSecond(value) {
  assertNumber(value);
  return value * PER_SECOND.millisecond;
}

/** Converts second to millisecond. */
export function secondToMillisecond(value) {
  assertNumber(value);
  return value / PER_SECOND.millisecond;
}
