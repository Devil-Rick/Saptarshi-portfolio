import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { routes } from "../src/routes.js";
const origin = new URL(
  process.env.SITE_URL ||
    "https://saptarshi-portfolio.saptarshinaruto.workers.dev",
).origin;
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
const titles = new Set(),
  descriptions = new Set();
for (const [id, [path, , title, description]] of Object.entries(routes)) {
  test("prerender " + path, () => {
    const html = readFileSync("dist" + path + "index.html", "utf8");
    assert.ok(html.includes('id="' + id + '"'));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.ok(
      html.includes("<title>" + title.replaceAll("&", "&amp;") + "</title>"),
    );
    assert.ok(
      html.includes('<meta name="description" content="' + description + '">'),
    );
    assert.ok(
      html.includes('<link rel="canonical" href="' + origin + path + '">'),
    );
    assert.ok(
      html.includes('property="og:url" content="' + origin + path + '"'),
    );
    assert.ok(sitemap.includes("<loc>" + origin + path + "</loc>"));
    assert.ok(!sitemap.includes("#"));
    const schema = JSON.parse(
      html.match(/application\/ld\+json">(.+?)<\/script>/)[1],
    );
    assert.equal(schema.url, origin + path);
    assert.equal(schema.mainEntity.name, "Saptarshi Dhibar");
    assert.equal(schema.mainEntity["@type"], "Person");
    if (id === "home" || id === "about")
      assert.equal(schema["@type"], "ProfilePage");
    assert.ok(!titles.has(title) && !descriptions.has(description));
    titles.add(title);
    descriptions.add(description);
  });
}
