export async function deleteAccount(req: any, db: any) {
  const uid = req.body.uid;
  if (req.auth?.uid !== uid) {
    throw new Error('Unauthorized');
  }
  await db.runTransaction(async (t) => {
    const userRef = db.collection('users').doc(uid);
    const userSnap = await t.get(userRef);
    if (!userSnap.exists) {
      throw new Error('User not found');
    }
    t.delete(userRef);
  });
  return { deleted: true };
}