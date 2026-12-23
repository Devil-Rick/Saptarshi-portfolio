import { chromium } from "playwright";
import { routes } from "../src/routes.js";
import { mkdirSync } from "node:fs";
mkdirSync("review-v3", { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1920, 1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 });
    for (const [key, [path]] of Object.entries(routes)) {
      await page.goto("http://127.0.0.1:4173" + path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        );
      });
      await page.screenshot({
        path: "review-v3/" + key + "-" + width + ".png",
        fullPage: true,
      });
      const overflow = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            "main button,main a,main h1,main input,header a,main article",
          ),
        ]
          .filter(
            (el) =>
              el.getBoundingClientRect().right > innerWidth + 1 ||
              el.getBoundingClientRect().left < -1,
          )
          .map((el) => el.outerHTML.slice(0, 80)),
      );
      if (overflow.length) errors.push([width, key, overflow]);
      if (key === "lab") {
        for (const tab of await page.locator(".lab-tabs button").all()) {
          await tab.click();
          const collisions = await page
            .locator(".node")
            .evaluateAll((els) =>
              els
                .map((e) => e.getBoundingClientRect())
                .some((r, i, a) =>
                  a
                    .slice(i + 1)
                    .some(
                      (b) =>
                        r.left < b.right &&
                        r.right > b.left &&
                        r.top < b.bottom &&
                        r.bottom > b.top,
                    ),
                ),
            );
          if (collisions)
            errors.push([width, await tab.textContent(), "node collision"]);
        }
      }
    }
    console.log("Captured", width);
  }
  console.log(errors);
  if (errors.length) process.exitCode = 1;
} finally {
  await browser.close();
}
