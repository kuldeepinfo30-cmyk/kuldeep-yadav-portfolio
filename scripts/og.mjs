/**
 * Builds the static social share card (1200x630) with the local Chrome install.
 * Run with: node scripts/og.mjs   →  frontend/public/og.png
 */
import fs from "node:fs";
import puppeteer from "puppeteer-core";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const logo = fs.readFileSync("frontend/public/logo-mark.png").toString("base64");

const html = `<!doctype html><html><head><meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
<style>
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;background:#05060a;color:#e8eaf1;font-family:Inter,system-ui,sans-serif;overflow:hidden;position:relative}
  .grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.05) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse 80% 70% at 60% 30%,#000 30%,transparent 80%)}
  .g1{position:absolute;width:700px;height:700px;right:-120px;top:-260px;border-radius:50%;background:radial-gradient(circle,rgba(110,247,196,.20),transparent 62%)}
  .g2{position:absolute;width:620px;height:620px;left:-160px;bottom:-300px;border-radius:50%;background:radial-gradient(circle,rgba(139,123,255,.18),transparent 65%)}
  .wrap{position:relative;padding:78px 90px;height:100%;display:flex;flex-direction:column;justify-content:space-between}
  .top{display:flex;align-items:center;gap:18px}
  .mark{width:80px;height:80px;display:grid;place-items:center}
  .mark img{width:80px;height:80px;object-fit:contain}
  .role{font-family:'JetBrains Mono',monospace;font-size:15px;letter-spacing:.24em;text-transform:uppercase;color:rgba(232,234,241,.45)}
  h1{font-family:Sora;font-size:64px;line-height:1.04;letter-spacing:-.04em;font-weight:600;margin-top:30px;max-width:760px}
  h1 span{color:#6ef7c4}
  .sub{margin-top:20px;font-size:21px;line-height:1.5;color:rgba(232,234,241,.55);max-width:590px}
  .bottom{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:26px}
  .pill{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(110,247,196,.3);background:rgba(110,247,196,.07);color:#6ef7c4;border-radius:999px;padding:10px 18px;font-family:'JetBrains Mono',monospace;font-size:13px;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}
  .dot{width:8px;height:8px;border-radius:50%;background:#6ef7c4;box-shadow:0 0 12px 2px rgba(110,247,196,.8)}
  .url{font-family:'JetBrains Mono',monospace;font-size:16px;color:rgba(232,234,241,.4);letter-spacing:.14em}
</style></head><body>
<div class="grid"></div><div class="g1"></div><div class="g2"></div>
<div class="wrap">
  <div>
    <div class="top"><div class="mark"><img src="data:image/png;base64,${logo}" alt="" /></div><div class="role">Full Stack Developer<br/>Delhi, India</div></div>
    <h1>I build web products<br/>that <span>ship, scale</span><br/>and sell.</h1>
    <p class="sub">Freelance full stack developer — React, Next.js, Node and PostgreSQL. One senior person, the whole build.</p>
  </div>
  <div class="bottom">
    <div class="pill"><span class="dot"></span>Open for freelance projects</div>
    <div class="url">kuldeepyadav.dev</div>
  </div>
</div>
</body></html>`;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "frontend/public/og.png" });
await browser.close();
console.log("wrote frontend/public/og.png");
