export async function findOrder(db: any, orderId: string) {
  return db.query(`SELECT * FROM orders WHERE id = '${orderId}'`);
}
