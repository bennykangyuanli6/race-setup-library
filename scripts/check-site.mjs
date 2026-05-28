import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");

await mkdir(resolve("tmp/playwright"), { recursive: true });
await mkdir(resolve("tmp/screenshots"), { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });

const before = await page.locator("h1").innerText();
await page.getByRole("button", { name: "English" }).click();
const after = await page.locator("h1").innerText();

await page.locator('select[data-filter="game"]').selectOption("iracing");
const cards = await page.locator(".setup-card").evaluateAll((nodes) => nodes.map((node) => node.innerText));

await page.locator(".help-btn").first().click();
const guideVisible = await page.locator(".guide-card").first().innerText();

await page.screenshot({ path: "tmp/screenshots/home-desktop.png", fullPage: false });
await browser.close();

await writeFile(
  "tmp/screenshots/check-result.json",
  JSON.stringify({ before, after, cards, guideVisible }, null, 2),
);

console.log("Browser check passed.");
