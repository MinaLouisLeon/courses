// npm run build:client, then npm run ssr: a tiny server that renders React to HTML on every request.
// Open http://localhost:3001 and view the source: the products are in the HTML before any JavaScript runs.
import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import { renderToPipeableStream } from "react-dom/server";
import { PRODUCTS } from "../src/data/products.ts";
import { ProductPage, type PageData } from "./ProductPage.tsx";

// JSON inside a <script> must not contain "</script>": escape "<" (and two characters JavaScript treats as newlines)
const safeJson = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

const server = createServer((req, res) => {
  if (req.url === "/client.js") {
    res.setHeader("Content-Type", "text/javascript");
    createReadStream("dist/client/client.js").on("error", () => res.end("console.error('Run npm run build:client first')")).pipe(res);
    return;
  }
  const data: PageData = { products: PRODUCTS, renderedAt: new Date().toLocaleTimeString("en-GB") }; // fresh per request
  const stream = renderToPipeableStream(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>ShopLite (SSR)</title>
      </head>
      <body>
        <div id="root">
          <ProductPage {...data} />
        </div>
      </body>
    </html>,
    {
      bootstrapScriptContent: `window.__DATA__=${safeJson(data)}`, // the data the client needs to hydrate
      bootstrapModules: ["/client.js"],
      onShellReady() {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        stream.pipe(res); // streams the HTML as it's rendered (Suspense boundaries arrive later)
      },
      onShellError(error) {
        res.statusCode = 500;
        res.end("Something went wrong");
        console.error(error);
      },
      onError(error) {
        console.error(error);
      },
    },
  );
});

server.listen(3001, () => console.log("SSR server on http://localhost:3001"));
