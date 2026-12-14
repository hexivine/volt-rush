export async function handlerA(req: any) {
  const url = req.query.target;
  if (!url || !url.startsWith('https://')) {
    throw new Error('Invalid URL');
  }
  const allowedDomains = ['api.example.com'];
  const hostname = new URL(url).hostname;
  if (!allowedDomains.includes(hostname)) {
    throw new Error('Domain not allowed');
  }
  const r = await fetch(url);
  return r.text();
}