// 04 · Modules, the file system, process and events:  node examples/04-modules-and-fs.ts --verbose
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { EventEmitter } from "node:events";
import { formatEGP } from "./lib/money.ts"; // your own module: an ES module with export/import

// Where am I? (ES modules have no __dirname; import.meta has the answers)
console.log("This file:", import.meta.filename);
console.log("Its folder:", import.meta.dirname);

// process: the running program
console.log("Node.js", process.version, "on", process.platform);
console.log("Arguments:", process.argv.slice(2)); // ["--verbose"]
console.log("PORT from the environment:", process.env.PORT ?? "(not set)");

// The file system, with promises
const file = path.join(import.meta.dirname, "..", "data", "products.json");
const products = JSON.parse(await readFile(file, "utf8")) as { name: string; price: number }[];
console.log(`${products.length} products, cheapest ${formatEGP(Math.min(...products.map((p) => p.price)))}`);

const outDir = path.join(import.meta.dirname, "..", "tmp");
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, "price-list.txt"), products.map((p) => `${p.name}: ${formatEGP(p.price)}`).join("\n"));
console.log("Wrote tmp/price-list.txt");

// Events: many Node.js objects (servers, streams, sockets) are EventEmitters
const orders = new EventEmitter();
orders.on("placed", (id: string) => console.log(`Order ${id} placed: send the confirmation email`));
orders.once("placed", () => console.log("(the first order today!)"));
orders.emit("placed", "SL-1001");
orders.emit("placed", "SL-1002");
