// A JWT is three base64url parts: header.payload.signature. Anyone can READ the payload; only the key holder can
// SIGN one, so a changed payload fails verification. It also carries its own expiry.
import { SignJWT, jwtVerify, decodeJwt, errors } from "jose";

const key = new TextEncoder().encode("a-development-secret-of-at-least-32-chars");
const token = await new SignJWT({ role: "customer" })
  .setProtectedHeader({ alg: "HS256" })
  .setSubject("user-42")
  .setIssuedAt()
  .setExpirationTime("2h")
  .sign(key);

console.log("Token:", token.slice(0, 60) + "…");
const [header, payload] = token.split(".");
console.log("Header (just base64):", Buffer.from(header!, "base64url").toString());
console.log("Payload (just base64):", Buffer.from(payload!, "base64url").toString(), "← so never put a secret in it");

const { payload: checked } = await jwtVerify(token, key, { algorithms: ["HS256"] });
console.log("Verified:", { sub: checked.sub, role: checked.role });

const check = async (label: string, t: string, k = key) => {
  try {
    await jwtVerify(t, k, { algorithms: ["HS256"] });
    console.log(`${label}: accepted`);
  } catch (error) {
    console.log(`${label}: rejected (${error instanceof errors.JOSEError ? error.code : error})`);
  }
};

// 1. Someone edits the payload to become an admin: the signature no longer matches
const forged = [header, Buffer.from(JSON.stringify({ ...decodeJwt(token), role: "admin" })).toString("base64url"), token.split(".")[2]].join(".");
await check("Edited payload", forged);
// 2. Signed with another key
await check("Another key", token, new TextEncoder().encode("someone-else's-secret-of-32-characters!"));
// 3. Expired
const old = await new SignJWT({}).setProtectedHeader({ alg: "HS256" }).setExpirationTime(Math.floor(Date.now() / 1000) - 60).sign(key);
await check("Expired", old);
// 4. "alg": "none", the classic attack: no signature at all. jose (and our algorithms list) refuse it
const none = [Buffer.from('{"alg":"none"}').toString("base64url"), payload, ""].join(".");
await check('alg "none"', none);
