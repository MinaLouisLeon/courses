// Passwords: argon2id, OWASP's first choice. A hash is slow on purpose and salted, so a stolen database
// can't be reversed with lookup tables, and every guess costs an attacker real time.
import argon2 from "argon2";

export const hashPassword = (password: string) =>
  argon2.hash(password, { type: argon2.argon2id, memoryCost: 19_456, timeCost: 2, parallelism: 1 }); // OWASP minimums

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false; // a damaged hash is a failed sign-in, not a crash
  }
}

// Compared against when the email doesn't exist, so "unknown email" and "wrong password" take the same time.
// Made on first use (not with top-level await, which Jest's CommonJS can't run).
let dummy: Promise<string> | undefined;
export const dummyHash = () => (dummy ??= hashPassword("not-a-real-password"));
