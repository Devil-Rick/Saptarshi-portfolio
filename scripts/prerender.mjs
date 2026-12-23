import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { routes } from "../src/routes.js";
const origin = new URL(
  process.env.SITE_URL ||
    "https://saptarshi-portfolio.saptarshinaruto.workers.dev",
).origin;
const template = readFileSync("dist/index.html", "utf8");
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
const person = {
  "@type": "Person",
  name: "Saptarshi Dhibar",
  url: origin + "/",
  jobTitle: "AI Engineer & Python Developer",
  sameAs: [
    "https://github.com/Devil-Rick",
    "https://www.linkedin.com/in/saptarshi-dhibar-28a182328/",
  ],
  homeLocation: { "@type": "City", name: "Pune" },
};
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const tags = (attr, prefix, values) =>
  Object.entries(values)
    .map(
      ([k, v]) =>
        "<meta " +
        attr +
        '="' +
        prefix +
        ":" +
        k +
        '" content="' +
        escape(v) +
        '">',
    )
    .join("\n");
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  for (const [page, [path, , title, description]] of Object.entries(routes)) {
    const url = origin + path;
    const schema = {
      "@context": "https://schema.org",
      "@type": ["home", "about"].includes(page) ? "ProfilePage" : "WebPage",
      name: title,
      url,
      description,
      mainEntity: person,
    };
    const social = {
      title,
      description,
      image: origin + "/art/social.png",
      "image:alt":
        "Saptarshi Dhibar, AI Engineer and Python Developer, with an orbiting network of neural nodes",
    };
    const head = [
      "<title>" + escape(title) + "</title>",
      '<meta name="description" content="' + escape(description) + '">',
      '<link rel="canonical" href="' + url + '">',
      tags("property", "og", {
        ...social,
        url,
        type: "website",
        "image:width": "1200",
        "image:height": "630",
        "image:type": "image/png",
      }),
      tags("name", "twitter", { ...social, card: "summary_large_image" }),
      '<script type="application/ld+json">' +
        JSON.stringify(schema) +
        "</script>",
    ].join("\n");
    const html = renderToString(createElement(App, { initialPage: page }));
    mkdirSync("dist" + path, { recursive: true });
    writeFileSync(
      "dist" + path + "index.html",
      template
        .replace("</head>", head + "</head>")
        .replace(
          '<div id="root"></div>',
          () => '<div id="root" data-page="' + page + '">' + html + "</div>",
        ),
    );
  }
  writeFileSync(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
  );
  writeFileSync(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      Object.values(routes)
        .map(([path]) => "<url><loc>" + origin + path + "</loc></url>")
        .join("") +
      "</urlset>",
  );
} finally {
  await vite.close();
}
