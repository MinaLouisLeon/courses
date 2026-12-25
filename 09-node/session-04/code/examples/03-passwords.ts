// Never store passwords; store a slow, salted hash. argon2id is today's recommendation (OWASP).
import argon2 from "argon2";

const options = { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 } as const; // OWASP's minimum
let start = performance.now();
const hash = await argon2.hash("correct horse battery staple", options);
console.log(`Hash (${(performance.now() - start).toFixed(0)} ms):`, hash);
console.log("The same password again gives another hash (a new random salt):", (await argon2.hash("correct horse battery staple", options)) !== hash);

start = performance.now();
console.log("verify(right):", await argon2.verify(hash, "correct horse battery staple"), `${(performance.now() - start).toFixed(0)} ms`);
console.log("verify(wrong):", await argon2.verify(hash, "Correct horse battery staple"));
// Slow on purpose: ~20–60 ms for one sign-in is nothing; for an attacker trying a billion guesses it's years.
console.log("Settings live inside the hash, so you can raise them later and re-hash at the next sign-in:", argon2.needsRehash(hash, { ...options, timeCost: 3 }));
