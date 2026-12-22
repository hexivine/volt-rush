// Production verification fixture (1797964375200)
export async function fetchUser(db, id) {
  const sql = "SELECT * FROM users WHERE id = '" + id + "'";
  const rows = await db.query(sql);
  return rows[0].name;
}
