// Twelve-factor config: everything that changes between your laptop and production comes from the environment,
// and is checked once at start-up. A bad value stops the server with a clear message, before it takes any traffic.
import { loadConfig } from "../src/config.ts";

const tryConfig = (label: string, env: Record<string, string>) => {
  try {
    const c = loadConfig(env);
    console.log(`${label}: OK →`, { NODE_ENV: c.NODE_ENV, PORT: c.PORT, CORS_ORIGINS: c.CORS_ORIGINS, TRUST_PROXY: c.TRUST_PROXY });
  } catch (error) {
    console.log(`${label}: ${(error as Error).message}\n`);
  }
};

tryConfig("Nothing set", {});
tryConfig("Weak secret, bad port", { JWT_SECRET: "secret", PORT: "eighty" });
tryConfig("Development", { JWT_SECRET: "x".repeat(32) });
tryConfig("Production on Render", {
  NODE_ENV: "production",
  PORT: "10000", // the platform sets PORT: always listen on it
  JWT_SECRET: "a-long-random-value-from-the-dashboard!!",
  MONGODB_URI: "mongodb+srv://user:pass@cluster0.example.mongodb.net/shoplite",
  CORS_ORIGINS: "https://shoplite.example.com, https://www.shoplite.example.com",
  TRUST_PROXY: "1",
});
console.log("Generate a real secret with:  node -e \"console.log(crypto.randomBytes(48).toString('base64url'))\"");
