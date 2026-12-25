// Prints the report:  node run.js
import { readFileSync } from "node:fs";
import { report } from "./report.js";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
console.log(report(read("./orders.json"), read("./products.json")));
