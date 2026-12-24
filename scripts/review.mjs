import { chromium } from "playwright";
import { routes } from "../src/routes.js";
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const output = process.env.REVIEW_DIR || join(tmpdir(), "portfolio-review");
const origin = process.env.PREVIEW_URL || "http://127.0.0.1:4173";
const sizes = [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [360, 800],
];
const errors = [];
const report = [];
// Run in the page so measurements include loaded fonts and the actual CSS cascade.
function inspect() {
  const issues = [];
  const visible = (e) =>
    e.getClientRects().length && getComputedStyle(e).visibility === "visible";
  const all = (s) => Array.from(document.querySelectorAll(s)).filter(visible);
  const box = (e) => e.getBoundingClientRect();
  const label = (e) => e.id || e.className || e.textContent.trim().slice(0, 24);
  if (document.documentElement.scrollWidth > innerWidth)
    issues.push("document overflow");
  for (const el of all(
    "header,footer,nav a,.view,.pb,.card,.seg,.mbox,main :is(button,a,p,h1,h2,h3,input,textarea,select,summary,li,strong,.mt,.tg2 span),footer a,.mbox button",
  )) {
    const r = box(el);
    if (r.left < -1 || r.right > innerWidth + 1)
      issues.push("outside viewport: " + label(el));
    if (el.clientWidth && el.scrollWidth > el.clientWidth + 2)
      issues.push("horizontal clipping: " + label(el));
    if (
      el.clientHeight &&
      el.scrollHeight > el.clientHeight + 2 &&
      ["clip", "hidden"].includes(getComputedStyle(el).overflowY)
    )
      issues.push("vertical clipping: " + label(el));
  }
  for (const s of [
    ".modules button",
    ".roles button",
    ".seg button",
    ".gallery article",
    "footer a",
    "header :is(a,button)",
    ".bio>*",
    ".career>*",
    "#contact>*",
    ".education>*",
    ".prior>*",
    "#cf>*",
    ".mf :is(button,a)",
  ]) {
    const group = all(s);
    group.forEach((el, i) => {
      const a = box(el);
      for (const other of group.slice(i + 1)) {
        const b = box(other);
        if (
          Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
          Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
        )
          issues.push("overlap: " + s + " " + i);
      }
    });
  }
  for (const grid of all(".gallery")) {
    const rows = new Map();
    for (const card of grid.children) {
      const r = box(card),
        y = Math.round(r.top);
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push(r);
    }
    for (const [y, row] of rows) {
      if (
        Math.abs(row.at(-1).right - box(grid).right) > 2 ||
        Math.abs(row[0].left - box(grid).left) > 2
      )
        issues.push("unfinished row " + y);
      if (row.some((r) => Math.abs(r.height - row[0].height) > 1))
        issues.push("unequal row " + y);
    }
  }
  const menu = document.querySelector(".nl.open");
  if (menu && (box(menu).bottom > innerHeight + 1 || box(menu).top < 0))
    issues.push("menu outside viewport");
  for (const node of all(".modules button,.roles button,.seg button")) {
    const r = box(node),
      p = box(node.parentElement);
    if (
      r.left < p.left - 1 ||
      r.right > p.right + 1 ||
      r.top < p.top - 1 ||
      r.bottom > p.bottom + 1
    )
      issues.push("outside group: " + label(node));
  }
  const anchor = box(document.querySelector("header"));
  for (const el of all("footer,main .view.w,main .view>.w,.orbit>.w")) {
    const r = box(el);
    if (
      Math.abs(r.left - anchor.left) > 1 ||
      Math.abs(r.right - anchor.right) > 1
    )
      issues.push("margin: " + label(el));
  }
  return {
    issues,
    viewport: [innerWidth, innerHeight],
    ratio: devicePixelRatio,
    header: all("header,.lg,.tgl,.cv,.mb,#nl a").map((e) =>
      [box(e).x, box(e).y, box(e).width, box(e).height].map(Math.round),
    ),
  };
}
const zoom = process.argv.includes("--zoom")
  ? join(output, "zoom-extension")
  : null;
mkdirSync(output, { recursive: true });
if (zoom) {
  mkdirSync(zoom, { recursive: true });
  writeFileSync(
    join(zoom, "manifest.json"),
    JSON.stringify({
      manifest_version: 3,
      version: "1.0",
      name: "Portfolio zoom review",
      background: { service_worker: "worker.js" },
    }),
  );
  writeFileSync(
    join(zoom, "worker.js"),
    "chrome.runtime.onInstalled.addListener(()=>{});",
  );
}
// An optional local test extension enables native Chromium tab zoom.
const context = await chromium.launchPersistentContext("", {
  reducedMotion: "reduce",
  ...(zoom
    ? {
        channel: "chromium",
        args: [
          "--disable-extensions-except=" + zoom,
          "--load-extension=" + zoom,
        ],
      }
    : {}),
});
try {
  const page = context.pages()[0];
  page.on("pageerror", (e) => errors.push(String(e)));
  if (zoom) {
    await page.goto(origin);
    const worker =
      context.serviceWorkers()[0] ||
      (await context.waitForEvent("serviceworker"));
    await worker.evaluate(async () => {
      const [tab] = await chrome.tabs.query({ active: true });
      await chrome.tabs.setZoom(tab.id, 1.25);
    });
  }
  await page.goto(origin);
  for (const theme of ["graphite", "daylight"]) {
    const dir = join(output, theme);
    mkdirSync(dir, { recursive: true });
    await page.evaluate((t) => localStorage.setItem("pal", t), theme);
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      let header;
      for (const [key, [path]] of Object.entries(routes)) {
        const id = key + "-" + width;
        await page.goto(origin + path);
        await page.waitForFunction(
          (t) => document.documentElement.dataset.pal === t,
          theme,
        );
        async function check(state = "", capture = true) {
          await page.evaluate(async () => {
            await document.fonts.ready;
            await Promise.all(
              [...document.images].map((i) => {
                i.loading = "eager";
                return i.decode();
              }),
            );
            await new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            );
          });
          const data = await page.evaluate(inspect);
          if (zoom && Math.abs(data.ratio - 1.25) > 0.01)
            throw Error("Browser zoom was not applied");
          if (!state) {
            header ??= data.header;
            if (JSON.stringify(header) !== JSON.stringify(data.header))
              data.issues.push("header shifted");
          }
          if (data.issues.length) errors.push([theme, id, state, data.issues]);
          report.push({ theme, id, state, ...data });
          // Native zoom crops Playwright full-page captures. Use viewport
          // screenshots there and measure the entire document in both modes.
          if (capture && !zoom && state !== "-modal")
            await page.evaluate(() => window.scrollTo(0, 0));
          if (capture)
            await page.screenshot({
              path: join(dir, id + state + ".png"),
              fullPage: !zoom && !["-menu", "-modal"].includes(state),
            });
        }
        await check();
        if (theme !== "graphite" || ![1440, 768, 360].includes(width)) continue;
        if (await page.locator("#mb").isVisible()) {
          await page.locator("#mb").click();
          await check("-menu", key === "about");
          await page.keyboard.press("Escape");
        }
        if (key === "work") {
          const buttons = await page.locator(".seg button").all();
          for (const [i, btn] of buttons.entries()) {
            await btn.click();
            await check("-filter" + i, i === 1 || i === 3);
          }
          await page.locator(".open-project").first().click();
          await check("-modal");
          await page.keyboard.press("Escape");
        }
        if (key === "about") {
          for (const [i, btn] of (
            await page.locator(".modules button").all()
          ).entries()) {
            await btn.click();
            await check("-technology" + i, i === 2);
          }
        }
        if (key === "experience") {
          const prior = await page
            .locator(".prior")
            .evaluate((e) => e.offsetTop);
          for (const [i, btn] of (
            await page.locator(".roles button").all()
          ).entries()) {
            await btn.click();
            if (
              (await page.locator(".prior").evaluate((e) => e.offsetTop)) !==
              prior
            )
              errors.push([id, "role shift", i]);
            await page.locator("article:visible summary").click();
            await check("-expanded" + i, i === 0);
          }
        }
      }
      console.log(theme, width);
    }
  }
} finally {
  await context.close();
  writeFileSync(
    join(output, "layout.json"),
    JSON.stringify({ errors, report }, null, 2),
  );
  console.log(JSON.stringify(errors));
  if (errors.length) process.exitCode = 1;
}
