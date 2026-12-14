export async function deleteAccount(req: any, db: any) {
  await db.collection('users').doc(req.body.uid).delete();
  return { deleted: true };
}
