/** Returns an order for the signed-in user, or null when the order does not exist. */
export async function getOrder(db, userId, orderId) {
  const rows = await db.query("SELECT * FROM orders WHERE id = ? AND userId = ?", [orderId, userId]);
  return rows[0] ?? null;
}
