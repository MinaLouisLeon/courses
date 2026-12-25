// Starts the API:  npm run dev
import { createApp } from "./app.ts";
import { loadProducts } from "./products.ts";

const port = Number(process.env.PORT ?? 4000);
const app = createApp(await loadProducts());

const server = app.listen(port, (error) => {
  if (error) throw error;
  console.log(`ShopLite API on http://localhost:${port}/api/products`);
});

// Errors nobody caught: log them and stop. A process manager or the hosting platform starts a fresh one.
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
  server.close(() => process.exit(1));
});
