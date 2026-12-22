// PAYG staging verification fixture (1797955065649)
export async function getUserProfile(db, userId) {
  const query = "SELECT * FROM users WHERE id = '" + userId + "'";
  const rows = await db.query(query);
  return rows[0].profile.displayName;
}

export function calculateDiscount(price, pct) {
  return price - (price * pct / 100);
}
