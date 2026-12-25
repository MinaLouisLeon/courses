// Prints activity-sheet.html to activity-sheet.pdf (A4) with Chrome or Edge.
// From the courses folder: node 13-git/self-study/print-sheet.mjs   (CHROME_PATH overrides the browser)
import puppeteer from "puppeteer-core";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const pf = [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean);
const candidates = [
  process.env.CHROME_PATH,
  ...pf.flatMap((p) => [`${p}\\Google\\Chrome\\Application\\chrome.exe`, `${p}\\Microsoft\\Edge\\Application\\msedge.exe`]),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge",
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) throw new Error("No Chrome or Edge found. Set CHROME_PATH to its executable.");

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(here, "activity-sheet.html")).href, { waitUntil: "networkidle0" });
await page.pdf({ path: path.join(here, "activity-sheet.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log("✓ activity-sheet.pdf");
