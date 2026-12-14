export async function deleteAccount(req: any, db: any) {
  const userRef = db.collection('users').doc(req.body.uid);
  await db.runTransaction(async (transaction: any) => {
    const doc = await transaction.get(userRef);
    if (!doc.exists) {
      throw new Error('User does not exist');
    }
    transaction.delete(userRef);
  });
  return { deleted: true };
}