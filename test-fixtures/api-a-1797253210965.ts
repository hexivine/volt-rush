export async function handlerA(req: any) {
  const url = req.query.target;
  const parsed = new URL(url);
  if (!['https:'].includes(parsed.protocol) || parsed.hostname === 'localhost') {
    throw new Error('Invalid target URL');
  }
  const r = await fetch(parsed.toString());
  return r.text();
}