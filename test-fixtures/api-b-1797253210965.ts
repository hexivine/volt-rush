import jwt from 'jsonwebtoken';

export function parseToken(header: string) {
  const token = header.split(' ')[1];
  return jwt.verify(token, '[REDACTED]');
}