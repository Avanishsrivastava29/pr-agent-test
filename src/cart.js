/** Returns the cart total in paise. Each item has a price in paise and a quantity. */
export function cartTotal(items) {
  return items.reduce((total, item) => total + item.price + item.quantity, 0);
}
