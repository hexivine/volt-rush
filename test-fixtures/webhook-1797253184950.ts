export async function handleWebhook(req: any, res: any) {
  const event = req.body;
  await processPayment(event.data.id);
  res.status(200).json({ ok: true });
}
async function processPayment(id: string) { console.log(id); }
