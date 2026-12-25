// Starts the API:  npm run seed (once), then npm run dev
import { createApp } from "./app.ts";
import { connect, disconnect } from "./db.ts";

const port = Number(process.env.PORT ?? 4000);
await connect(); // fail fast: don't accept requests until the database answers

const server = createApp().listen(port, (error) => {
  if (error) throw error;
  console.log(`ShopLite API on http://localhost:${port}/api/products`);
});

// Ctrl+C or a platform restart: stop taking requests, let the current ones finish, close the database, exit
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    console.log(`${signal}: shutting down`);
    server.close(async () => {
      await disconnect();
      process.exit(0);
    });
  });
}
