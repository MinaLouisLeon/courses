// Starts the API:  npm run dev   (restarts on every save)   or   npm start
import { createApp } from "./app.ts";
import { loadProducts } from "./products.ts";

const port = Number(process.env.PORT ?? 4000);
const app = createApp(await loadProducts());

app.listen(port, (error) => {
  if (error) throw error; // for example, the port is already in use (EADDRINUSE)
  console.log(`ShopLite API on http://localhost:${port}/api/products`);
});
