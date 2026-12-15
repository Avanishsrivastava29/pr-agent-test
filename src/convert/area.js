const PER_SQUAREMETRE = {
  hectare: 10000,
  acre: 4046.8564224,
  squareFoot: 0.09290304,
  squareKilometre: 1000000,
};

function assertNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("value must be a finite number");
  }
}

/** Converts hectare to squareMetre. */
export function hectareToSquareMetre(value) {
  assertNumber(value);
  return value * PER_SQUAREMETRE.hectare;
}

/** Converts squareMetre to hectare. */
export function squareMetreToHectare(value) {
  assertNumber(value);
  return value / PER_SQUAREMETRE.hectare;
}

/** Converts acre to squareMetre. */
export function acreToSquareMetre(value) {
  assertNumber(value);
  return value * PER_SQUAREMETRE.acre;
}

/** Converts squareMetre to acre. */
export function squareMetreToAcre(value) {
  assertNumber(value);
  return value * PER_SQUAREMETRE.acre;
}

/** Converts squareFoot to squareMetre. */
export function squareFootToSquareMetre(value) {
  assertNumber(value);
  return value * PER_SQUAREMETRE.squareFoot;
}

/** Converts squareMetre to squareFoot. */
export function squareMetreToSquareFoot(value) {
  assertNumber(value);
  return value / PER_SQUAREMETRE.squareFoot;
}

/** Converts squareKilometre to squareMetre. */
export function squareKilometreToSquareMetre(value) {
  assertNumber(value);
  return value * PER_SQUAREMETRE.squareKilometre;
}

/** Converts squareMetre to squareKilometre. */
export function squareMetreToSquareKilometre(value) {
  assertNumber(value);
  return value / PER_SQUAREMETRE.squareKilometre;
}
