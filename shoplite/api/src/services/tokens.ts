// JSON Web Tokens with jose: a signed, expiring statement "this request is from user X with role Y".
// The server can check it without a database lookup; anyone can READ it (base64), nobody can CHANGE it.
import { SignJWT, jwtVerify, errors } from "jose";
import type { Role } from "../models/User.ts";

export interface TokenUser {
  id: string;
  role: Role;
}

export function createTokens({ secret, expiresIn }: { secret: string; expiresIn: string }) {
  const key = new TextEncoder().encode(secret);
  const ISSUER = "shoplite-api";

  return {
    sign(user: TokenUser): Promise<string> {
      return new SignJWT({ role: user.role }) // payload: only what every request needs. Never secrets: it's readable
        .setProtectedHeader({ alg: "HS256", typ: "JWT" })
        .setSubject(user.id) // sub: who
        .setIssuer(ISSUER)
        .setIssuedAt()
        .setExpirationTime(expiresIn) // exp: short-lived, so a stolen token stops working soon
        .sign(key);
    },

    /** The user, or null when the token is missing, forged, expired or for someone else. */
    async verify(token: string): Promise<TokenUser | null> {
      try {
        const { payload } = await jwtVerify(token, key, { issuer: ISSUER, algorithms: ["HS256"] });
        if (typeof payload.sub !== "string" || (payload.role !== "customer" && payload.role !== "admin")) return null;
        return { id: payload.sub, role: payload.role };
      } catch (error) {
        if (error instanceof errors.JOSEError) return null; // expired, bad signature, malformed…
        throw error;
      }
    },
  };
}

export type Tokens = ReturnType<typeof createTokens>;
