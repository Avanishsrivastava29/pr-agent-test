/** Returns how many pages are needed to show every item. */
export function pageCount(totalItems, pageSize) {
  return Math.ceil(totalItems / pageSize);
}
