import sharp from "sharp";
import { chromium } from "playwright";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.goto("http://127.0.0.1:4173/");
  await page.addStyleTag({
    content:
      "header,.actions,.social,.proof,section:not(#home),footer{display:none}#home{height:630px;padding:0}*{animation:none!important}",
  });
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot())
    .png({ compressionLevel: 9 })
    .toFile("public/art/social.png");
} finally {
  await browser.close();
}
