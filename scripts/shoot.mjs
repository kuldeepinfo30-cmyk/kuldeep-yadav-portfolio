import puppeteer from "puppeteer-core";
import fs from "node:fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = "shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars", "--no-sandbox"],
  defaultViewport: { width: 1440, height: 960, deviceScaleFactor: 1 },
});

const page = await browser.newPage();
const logs = [];
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") logs.push(`${m.type()}: ${m.text()}`);
});
page.on("pageerror", (e) => logs.push(`pageerror: ${e.message}`));

await page.goto("http://localhost:5173", { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 3500));

const sections = ["work", "services", "process", "pricing", "faq", "contact"];
for (const id of sections) {
  await page.evaluate((id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: "instant" });
  }, id);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: `${OUT}/${id}.png` });
}

// mobile
const m = await browser.newPage();
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto("http://localhost:5173", { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 3000));
await m.screenshot({ path: `${OUT}/mobile-hero.png` });

// full page desktop
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 800));
const full = await browser.newPage();
await full.setViewport({ width: 1280, height: 900 });
await full.goto("http://localhost:5173", { waitUntil: "networkidle2" });
await full.evaluate(() => {
  document.querySelectorAll("*").forEach((el) => {
    el.scrollIntoView && null;
  });
});
// trigger reveals
await full.evaluate(async () => {
  const h = document.documentElement.scrollHeight;
  for (let y = 0; y < h; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
});
await new Promise((r) => setTimeout(r, 1200));
await full.screenshot({ path: `${OUT}/full.png`, fullPage: true });

// link + a11y checks
const checks = await page.evaluate(() => {
  const anchors = [...document.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  const brokenHash = anchors.filter((h) => h && h.startsWith("#") && h.length > 1 && !document.querySelector(h));
  const imgsMissingAlt = [...document.querySelectorAll("img")].filter((i) => !i.alt).length;
  const buttonsNoLabel = [...document.querySelectorAll("button")].filter(
    (b) => !b.textContent?.trim() && !b.getAttribute("aria-label"),
  ).length;
  return { brokenHash, imgsMissingAlt, buttonsNoLabel, title: document.title };
});

console.log(JSON.stringify({ checks, logs: logs.slice(0, 12) }, null, 2));
await browser.close();
