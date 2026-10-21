// Turns the client build in dist/ into one static HTML file per route, with the
// page content and its own <head> tags, plus 404.html and sitemap.xml.
// Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, renderHead, routes, notFound, SITE } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
for (const marker of ["<!--app-head-->", "<!--app-html-->"]) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}

const page = (route) =>
  template
    .replace("<!--app-head-->", () => renderHead(route))
    .replace("<!--app-html-->", () => render(route.path));

for (const route of routes) {
  const out = path.join(dist, route.path, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(route));
  console.log(`prerendered ${route.path}`);
}
fs.writeFileSync(path.join(dist, "404.html"), page(notFound));
console.log("prerendered /404.html");

const lastmod = new Date().toISOString().slice(0, 10);
const urls = routes
  .map(
    (r) =>
      `  <url>\n    <loc>${SITE}${r.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${r.path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`,
  )
  .join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${routes.length} urls`);

fs.rmSync(ssrDir, { recursive: true, force: true });
