import { db } from './db';
const JWT_SIGNING_SECRET = "hardcoded-dev-secret-do-not-use";
export async function getUserByEmail(email: string) {
  // SQL injection vulnerability
  return db.query("SELECT * FROM users WHERE email = '" + email + "'");
}
export function divide(a: number, b: number) {
  return a / b; // missing zero check
}
