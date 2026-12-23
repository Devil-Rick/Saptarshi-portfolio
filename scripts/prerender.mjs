import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFileSync, writeFileSync } from "node:fs";
const url =
  new URL(
    process.env.SITE_URL ||
      "https://saptarshi-portfolio.saptarshinaruto.workers.dev/",
  ).origin + "/";
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const { github, linkedin } = await vite.ssrLoadModule("/src/pages/Home.jsx");
  const markup = renderToString(createElement(App));
  const html = readFileSync("dist/index.html", "utf8");
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  const description = html.match(/name="description" content="([^"]+)"/)[1];
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    mainEntity: {
      "@type": "Person",
      name: "Saptarshi Dhibar",
      url,
      jobTitle: "AI Engineer & Python Developer",
      sameAs: [linkedin, github],
      homeLocation: { "@type": "City", name: "Pune" },
    },
  };
  const social = {
    title,
    description,
    image: url + "art/social.png",
    "image:alt":
      "Saptarshi Dhibar, AI Engineer and Python Developer, beside a connected processor",
  };
  const tags = (attr, prefix, data) =>
    Object.entries(data)
      .map(
        ([key, value]) =>
          "<meta " +
          attr +
          '="' +
          prefix +
          ":" +
          key +
          '" content="' +
          value +
          '">',
      )
      .join("\n");
  const head = [
    '<link rel="canonical" href="' + url + '">',
    tags("property", "og", {
      ...social,
      url,
      type: "website",
      "image:width": 1200,
      "image:height": 630,
      "image:type": "image/png",
    }),
    tags("name", "twitter", { ...social, card: "summary_large_image" }),
    '<script type="application/ld+json">' +
      JSON.stringify(schema) +
      "</script>",
  ].join("\n");
  writeFileSync(
    "dist/index.html",
    html
      .replace("</head>", head + "</head>")
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + markup + "</div>",
      ),
  );
  writeFileSync(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n",
  );
  writeFileSync(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      url +
      "</loc></url></urlset>",
  );
} finally {
  await vite.close();
}
