// Load variables from .env (Node 20.12+). Imported first so every other module sees them.
try {
  process.loadEnvFile();
} catch {
  // No .env file: defaults are used (mock provider).
}
