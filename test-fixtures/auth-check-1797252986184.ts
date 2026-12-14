export async function getUserProfile(req: any, db: any) {
  const userId = req.query.id;
  const doc = await db.collection('users').doc(userId).get();
  return doc.data();
}
