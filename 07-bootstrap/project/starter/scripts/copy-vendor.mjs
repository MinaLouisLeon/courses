// Copies Bootstrap's JavaScript bundle (with Popper) from node_modules into vendor/, so the pages can load it
// without node_modules being deployed.   npm run vendor   (runs automatically after npm install)
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("vendor/bootstrap", { recursive: true });
for (const file of ["bootstrap.bundle.min.js", "bootstrap.bundle.min.js.map"]) {
  copyFileSync(`node_modules/bootstrap/dist/js/${file}`, `vendor/bootstrap/${file}`);
}
copyFileSync("node_modules/bootstrap/LICENSE", "vendor/bootstrap/LICENSE");
console.log("Copied Bootstrap's JavaScript bundle to vendor/bootstrap/");
