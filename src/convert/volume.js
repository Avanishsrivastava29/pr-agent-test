const PER_LITRE = {
  millilitre: 0.001,
  cubicMetre: 1000,
  usGallon: 3.785411784,
  usPint: 0.473176473,
};

function assertNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("value must be a finite number");
  }
}

/** Converts millilitre to litre. */
export function millilitreToLitre(value) {
  assertNumber(value);
  return value * PER_LITRE.millilitre;
}

/** Converts litre to millilitre. */
export function litreToMillilitre(value) {
  assertNumber(value);
  return value / PER_LITRE.millilitre;
}

/** Converts cubicMetre to litre. */
export function cubicMetreToLitre(value) {
  assertNumber(value);
  return value * PER_LITRE.cubicMetre;
}

/** Converts litre to cubicMetre. */
export function litreToCubicMetre(value) {
  assertNumber(value);
  return value / PER_LITRE.cubicMetre;
}

/** Converts usGallon to litre. */
export function usGallonToLitre(value) {
  assertNumber(value);
  return value * PER_LITRE.usGallon;
}

/** Converts litre to usGallon. */
export function litreToUsGallon(value) {
  assertNumber(value);
  return value / PER_LITRE.usGallon;
}

/** Converts usPint to litre. */
export function usPintToLitre(value) {
  assertNumber(value);
  return value * PER_LITRE.usPint;
}

/** Converts litre to usPint. */
export function litreToUsPint(value) {
  assertNumber(value);
  return value / PER_LITRE.usPint;
}
