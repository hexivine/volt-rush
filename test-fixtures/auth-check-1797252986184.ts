export async function getUserProfile(req: HttpRequest, db: DatabaseClient): Promise<UserProfile | undefined> {
  const userId = req.query.id;
  const doc = await db.collection('users').doc(userId).get();
  return doc.data();
}