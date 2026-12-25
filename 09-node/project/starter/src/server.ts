// Starts the API:  npm run seed (once), then npm run dev. In production: npm start, with the variables set by the host.
import { loadConfig } from "./config.ts";
import { createApp } from "./app.ts";
import { connect, disconnect } from "./db.ts";

const config = loadConfig(); // stops here with a clear message if a variable is missing or invalid
await connect(config.MONGODB_URI);

const server = createApp(config).listen(config.PORT, (error) => {
  if (error) throw error;
  console.log(`ShopLite API (${config.NODE_ENV}) on http://localhost:${config.PORT}/api  ·  docs: /api/docs`);
});

// Hosting platforms send SIGTERM before replacing the process: finish the requests in flight, then close
let stopping = false;
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    if (stopping) return;
    stopping = true;
    console.log(`${signal}: shutting down`);
    server.close(async () => {
      await disconnect();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref(); // don't wait forever for slow connections
  });
}

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
  process.exit(1);
});
