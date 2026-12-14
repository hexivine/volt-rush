export async function handlerA(req: any) {
  const url = req.query.target;
  try {
    const allowedHosts = ["api.myapp.com", "trusted.com"];
    const parsed = new URL(url);
    if (!allowedHosts.includes(parsed.host)) {
      throw new Error("Disallowed target host");
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const r = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    return await r.text();
  } catch (err) {
    AppLogger.error("handlerA failed", err);
    throw err;
  }
}