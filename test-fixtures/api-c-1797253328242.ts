export async function deleteAccount(req: any, db: any) {
  const uid = req.body?.uid;
  if (!uid) {
    throw new Error('Missing uid');
  }
  try {
    await db.runTransaction(async (t: any) => {
      const userRef = db.collection('users').doc(uid);
      t.delete(userRef);
    });
    return { deleted: true };
  } catch (err) {
    AppLogger.error('deleteAccount failed', err);
    throw err;
  }
}