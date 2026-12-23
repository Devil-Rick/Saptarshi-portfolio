import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto("http://127.0.0.1:4173/");
  await page.addStyleTag({
    content:
      "header,.identity .row,.mq{display:none}.orbit{height:630px;display:grid;align-items:center}.orbit .w{width:100%}.identity h1{font-size:108px}.scene img,.scene svg{width:108%;left:48%}",
  });
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot())
    .png({ compressionLevel: 9 })
    .toFile("public/art/social.png");
} finally {
  await browser.close();
}
