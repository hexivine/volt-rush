import jwt from 'jsonwebtoken';

export function parseToken(header: string) {
  try {
    const parts = header?.trim().split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      throw new Error('Invalid Authorization header');
    }
    const token = parts[1];
    const payload = jwt.decode(token, { json: true });
    if (!payload) {
      throw new Error('Unable to decode token');
    }
    return payload;
  } catch (err) {
    AppLogger.error('parseToken error', err);
    throw err;
  }
}