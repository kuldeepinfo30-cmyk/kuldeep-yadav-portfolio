import puppeteer from "puppeteer-core";
import fs from "node:fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = "shots";
const URL = process.env.URL ?? "http://localhost:5173";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  protocolTimeout: 120000,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars", "--no-sandbox", "--disable-gpu-sandbox"],
});

const logs = [];
const page = await browser.newPage();
page.on("console", (m) => { if (m.type() === "error") logs.push(m.text()); });
page.on("pageerror", (e) => logs.push("pageerror: " + e.message));
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 30000 });
await new Promise((r) => setTimeout(r, 4500));
await page.screenshot({ path: `${OUT}/v-hero.png` });

const ids = (process.env.SECTIONS ?? "about,work,services,process,pricing,testimonials,faq,contact").split(",");
for (const id of ids) {
  await page.evaluate((id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 64);
  }, id);
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `${OUT}/s-${id}.png` });
}

await page.evaluate(() => {
  const el = document.getElementById("top");
  if (el) window.scrollTo(0, 0);
});
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: `${OUT}/v-full.png`, fullPage: true });

const a11y = await page.evaluate(() => {
  const anchors = [...document.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  return {
    title: document.title,
    brokenHash: anchors.filter((h) => h && h.startsWith("#") && h.length > 1 && !document.querySelector(h)),
    buttonsNoLabel: [...document.querySelectorAll("button")].filter((b) => !b.textContent?.trim() && !b.getAttribute("aria-label")).length,
    h1: document.querySelectorAll("h1").length,
    sections: [...document.querySelectorAll("section")].map((s) => s.id || "(none)"),
  };
});

const m = await browser.newPage();
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto(URL, { waitUntil: "domcontentloaded", timeout: 30000 });
await new Promise((r) => setTimeout(r, 4000));
await m.screenshot({ path: `${OUT}/v-mobile.png` });

console.log(JSON.stringify({ a11y, logs: logs.slice(0, 8) }, null, 2));
await browser.close();
process.exit(0);
