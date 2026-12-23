// Run after npm run build. Checks built HTML without executing application JS.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../dist/", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const origin = new URL(
  process.env.SITE_URL ||
    "https://saptarshi-portfolio.saptarshinaruto.workers.dev",
).origin;
const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [
      key,
      value,
    ]),
  ),
);
function value(key) {
  const matches = tags.filter(
    (tag) => tag.property === key || tag.name === key,
  );
  assert.equal(matches.length, 1, `Expected one ${key} tag in initial HTML`);
  assert.ok(matches[0].content?.trim());
  return matches[0].content;
}

test("production HTML includes complete static social metadata", () => {
  for (const key of [
    "og:title",
    "og:description",
    "og:image",
    "og:url",
    "og:image:alt",
    "twitter:title",
    "twitter:description",
    "twitter:image",
    "twitter:image:alt",
  ])
    value(key);
  assert.equal(value("og:url"), `${origin}/`);
  assert.equal(value("twitter:card"), "summary_large_image");
  assert.equal(value("og:image"), `${origin}/art/social.png`);
  assert.equal(value("twitter:image"), value("og:image"));
  assert.ok(html.includes(`<link rel="canonical" href="${origin}/">`));
  assert.ok(!html.includes("your-domain.com"));
});

test("preview is a real 1200x630 PNG under 5 MB and shipped with crawler policy", () => {
  const image = readFileSync(new URL("art/social.png", root));
  assert.deepEqual(
    [...image.subarray(0, 8)],
    [137, 80, 78, 71, 13, 10, 26, 10],
  );
  assert.equal(image.readUInt32BE(16), Number(value("og:image:width")));
  assert.equal(image.readUInt32BE(20), Number(value("og:image:height")));
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(image.length < 5 * 1024 * 1024);
  assert.equal(value("og:image:type"), "image/png");
  assert.match(
    readFileSync(new URL("robots.txt", root), "utf8"),
    /User-agent: \*\s+Allow: \//,
  );
});
