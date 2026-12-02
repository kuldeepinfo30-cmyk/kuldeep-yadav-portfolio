/**
 * Captures the hero section for the README preview.
 * Run the dev server first, then: node scripts/preview.mjs
 */
import puppeteer from "puppeteer-core";
import fs from "node:fs";

const CHROME =
  process.env.CHROME ?? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.env.URL ?? "http://localhost:5173";
const OUT = "docs/preview.png";

fs.mkdirSync("docs", { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--hide-scrollbars", "--no-sandbox"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle2", timeout: 30_000 });
await new Promise((resolve) => setTimeout(resolve, 4500));
await page.screenshot({ path: OUT });
await browser.close();

console.log("wrote " + OUT);
