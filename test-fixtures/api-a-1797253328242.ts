export async function handlerA(req: any) {
  const url = req.query.target;
  const r = await fetch(url);
  return r.text();
}
