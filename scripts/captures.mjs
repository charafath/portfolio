// Prend les captures des sites en ligne et les enregistre dans public/captures/.
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const sites = { linvestisseur: "https://linvestisseur.africa", solima: "https://solima-fgv.vercel.app" };

await mkdir("public/captures", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
for (const [name, url] of Object.entries(sites)) {
  try {
    await page.goto(url, { waitUntil: "load", timeout: 90000 }); // Render peut mettre du temps à se réveiller
    await page.waitForTimeout(8000);
    await page.screenshot({ path: `public/captures/${name}.png` });
    console.log("OK", name);
  } catch (error) {
    console.error("Échec", name, error.message);
  }
}
await browser.close();
