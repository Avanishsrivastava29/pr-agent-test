const PER_GRAM = {
  kilogram: 1000,
  milligram: 0.001,
  tonne: 1000000,
  pound: 453.59237,
  ounce: 28.349523125,
};

function assertNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("value must be a finite number");
  }
}

/** Converts kilogram to gram. */
export function kilogramToGram(value) {
  assertNumber(value);
  return value * PER_GRAM.kilogram;
}

/** Converts gram to kilogram. */
export function gramToKilogram(value) {
  assertNumber(value);
  return value / PER_GRAM.kilogram;
}

/** Converts milligram to gram. */
export function milligramToGram(value) {
  assertNumber(value);
  return value * PER_GRAM.milligram;
}

/** Converts gram to milligram. */
export function gramToMilligram(value) {
  assertNumber(value);
  return value / PER_GRAM.milligram;
}

/** Converts tonne to gram. */
export function tonneToGram(value) {
  assertNumber(value);
  return value * PER_GRAM.tonne;
}

/** Converts gram to tonne. */
export function gramToTonne(value) {
  assertNumber(value);
  return value / PER_GRAM.tonne;
}

/** Converts pound to gram. */
export function poundToGram(value) {
  assertNumber(value);
  return value * PER_GRAM.pound;
}

/** Converts gram to pound. */
export function gramToPound(value) {
  assertNumber(value);
  return value / PER_GRAM.pound;
}

/** Converts ounce to gram. */
export function ounceToGram(value) {
  assertNumber(value);
  return value * PER_GRAM.ounce;
}

/** Converts gram to ounce. */
export function gramToOunce(value) {
  assertNumber(value);
  return value / PER_GRAM.ounce;
}
