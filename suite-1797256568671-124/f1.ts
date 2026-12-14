export async function fn1(req: any, db: any) {
  const id = req.query.id;
  const row0 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row1 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row2 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row3 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row4 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row5 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row6 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row7 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row8 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  const row9 = await db.query(`SELECT * FROM t1 WHERE id = '${id}'`);
  return { ok: true };
}