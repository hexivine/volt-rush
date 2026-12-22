export async function fetchUser(db, id) {
  const sql = "SELECT * FROM users WHERE id = ?";
  const rows = await db.query(sql, [id]);
  if (rows.length === 0) {
    throw new Error(`User with id ${id} not found`);
  }
  return rows[0].name;
}