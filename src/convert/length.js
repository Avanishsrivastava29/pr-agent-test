const PER_METRE = {
  kilometre: 1000,
  centimetre: 0.01,
  millimetre: 0.001,
  mile: 1609.344,
  yard: 0.9144,
  foot: 0.3048,
  inch: 0.0254,
};

function assertNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("value must be a finite number");
  }
}

/** Converts kilometre to metre. */
export function kilometreToMetre(value) {
  assertNumber(value);
  return value * PER_METRE.kilometre;
}

/** Converts metre to kilometre. */
export function metreToKilometre(value) {
  assertNumber(value);
  return value / PER_METRE.kilometre;
}

/** Converts centimetre to metre. */
export function centimetreToMetre(value) {
  assertNumber(value);
  return value * PER_METRE.centimetre;
}

/** Converts metre to centimetre. */
export function metreToCentimetre(value) {
  assertNumber(value);
  return value / PER_METRE.centimetre;
}

/** Converts millimetre to metre. */
export function millimetreToMetre(value) {
  assertNumber(value);
  return value * PER_METRE.millimetre;
}

/** Converts metre to millimetre. */
export function metreToMillimetre(value) {
  assertNumber(value);
  return value / PER_METRE.millimetre;
}

/** Converts mile to metre. */
export function mileToMetre(value) {
  assertNumber(value);
  return value * PER_METRE.mile;
}

/** Converts metre to mile. */
export function metreToMile(value) {
  assertNumber(value);
  return value / PER_METRE.mile;
}

/** Converts yard to metre. */
export function yardToMetre(value) {
  assertNumber(value);
  return value * PER_METRE.yard;
}

/** Converts metre to yard. */
export function metreToYard(value) {
  assertNumber(value);
  return value / PER_METRE.yard;
}

/** Converts foot to metre. */
export function footToMetre(value) {
  assertNumber(value);
  return value * PER_METRE.foot;
}

/** Converts metre to foot. */
export function metreToFoot(value) {
  assertNumber(value);
  return value / PER_METRE.foot;
}

/** Converts inch to metre. */
export function inchToMetre(value) {
  assertNumber(value);
  return value * PER_METRE.inch;
}

/** Converts metre to inch. */
export function metreToInch(value) {
  assertNumber(value);
  return value / PER_METRE.inch;
}
