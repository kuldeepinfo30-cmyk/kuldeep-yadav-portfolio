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
await new Promise((r) => setTimeout(r, 4000));
await page.screenshot({ path: `${OUT}/check-hero.png` });

// section numbering + structure audit
const audit = await page.evaluate(() => {
  const eyebrows = [...document.querySelectorAll(".eyebrow")].map((e) => e.textContent?.trim());
  const anchors = [...document.querySelectorAll("a")].map((a) => a.getAttribute("href")).filter(Boolean);
  const brokenHash = anchors.filter((h) => h.startsWith("#") && h.length > 1 && !document.querySelector(h));
  const imgsMissingAlt = [...document.querySelectorAll("img")].filter((i) => !i.alt).length;
  const buttonsNoLabel = [...document.querySelectorAll("button")].filter(
    (b) => !b.textContent?.trim() && !b.getAttribute("aria-label"),
  ).length;
  const faqLd = [...document.querySelectorAll('script[type="application/ld+json"]')]
    .map((s) => s.textContent || "")
    .join(" ")
    .includes("FAQPage");
  const h1 = document.querySelectorAll("h1").length;
  return { eyebrows, brokenHash, imgsMissingAlt, buttonsNoLabel, faqLd, h1 };
});

// modal check: open first case study, verify focus + escape
const modal = await page.evaluate(async () => {
  const card = document.querySelector('button[aria-label*="case study"]');
  if (card) card.click();
  await new Promise((r) => setTimeout(r, 500));
  const dialog = document.querySelector('[role="dialog"]');
  const focused = document.activeElement?.getAttribute("aria-label") || document.activeElement?.tagName;
  return { opened: !!dialog, focused };
});
await page.screenshot({ path: `${OUT}/check-modal.png` });
await page.keyboard.press("Escape");
await new Promise((r) => setTimeout(r, 400));
const closed = await page.evaluate(() => !document.querySelector('[role="dialog"]'));

// mobile
const m = await browser.newPage();
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto("http://localhost:5173", { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 4200));
await m.screenshot({ path: `${OUT}/check-mobile.png` });
const mobileOverflow = await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

// desktop hero at smaller laptop width
const lap = await browser.newPage();
await lap.setViewport({ width: 1280, height: 800 });
await lap.goto("http://localhost:5173", { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 3800));
await lap.screenshot({ path: `${OUT}/check-laptop.png` });

console.log(JSON.stringify({ audit, modal, closed, mobileOverflow, logs: logs.slice(0, 10) }, null, 2));
await browser.close();
