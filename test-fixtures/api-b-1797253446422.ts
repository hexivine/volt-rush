export function parseToken(header: string) {
  if (!header || !header.startsWith('Bearer ')) {
    throw new Error('Invalid Authorization header');
  }
  const token = header.split(' ')[1];
  if (!token || token.split('.').length !== 3) {
    throw new Error('Invalid JWT format');
  }
  const payload = token.split('.')[1];
  return JSON.parse(Buffer.from(payload, 'base64').toString());
}