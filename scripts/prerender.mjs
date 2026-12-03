import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { resolve, dirname,relative } from "node:path";
const {
  render,
  editorialPages,
  areaRentalAliases,
  seedUnits,
  site,
  propertyPath,
  getMetadata,
  renderHead,
} = await import("../.ssr/entry-server.js");
const base = process.env.VITE_BASE_PATH || "/";
if (!base.startsWith("/") || !base.endsWith("/"))
  throw new Error("VITE_BASE_PATH must begin and end with /.");
let template = await readFile("dist/index.html", "utf8");
// Inline the small shared stylesheet to eliminate the extra blocking round trip.
for (const match of [
  ...template.matchAll(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g),
]) {
  const name = match[1].split("/").at(-1);
  const css = await readFile(resolve("dist/assets", name), "utf8");
  template = template.replace(match[0], `<style>${css}</style>`);
}
const assets = await readdir("dist/assets");
const fontHints = ["dm-sans-latin-wght-normal", "manrope-latin-wght-normal"]
  .map((prefix) =>
    assets.find((n) => n.startsWith(prefix) && n.endsWith(".woff2")),
  )
  .filter(Boolean)
  .map(
    (name) =>
      `<link rel="preload" href="${base}assets/${name}" as="font" type="font/woff2" crossorigin>`,
  )
  .join("");
template = template.replace("</head>", fontHints + "</head>");
const routes = [
  "/",
  ...editorialPages.map((p) => p.path),
  ...seedUnits
    .filter(
      (u) =>
        u.publication?.status !== "deleted" &&
        (!site.indexable ||
          (u.publication?.status === "published" &&
            u.publication.isSample === false &&
            u.publication.contentVerified)),
    )
    .map(propertyPath),
  "/explore/",
  "/spaces/",
  "/tenant/",
  "/landlord/",
  "/admin/",
  "/404/",
];
const manifest = [];
function document(html, meta) {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace("</head>", `${renderHead(meta)}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}
for (const route of routes) {
  const meta = getMetadata(route, seedUnits);
  const html = await render(route);
  const target =
    route === "/404/"
      ? "dist/404.html"
      : resolve("dist", route.replace(/^\//, ""), "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, document(html, meta));
  manifest.push({
    path: route,
    file: relative(resolve('.'),resolve(target)).replaceAll('\\','/'),
    title: meta.title,
    description: meta.description,
    canonical: meta.canonical,
    robots: meta.robots,
    sampleProperty:
      route.startsWith("/properties/") &&
      seedUnits.find((u) => propertyPath(u) === route)?.publication
        ?.isSample !== false,
  });
}
for (const { from, to } of areaRentalAliases) {
  const destination = `${base.replace(/\/$/, "")}${to}`;
  const meta = { ...getMetadata(to, seedUnits), robots: "noindex,follow" };
  const target = resolve("dist", from.slice(1), "index.html");
  await mkdir(dirname(target), { recursive: true });
  const html = document(
    `<main><h1>This neighbourhood guide has moved.</h1><p><a href="${destination}">Read the ${to.split("/")[2].replaceAll("-", " ")} guide</a></p></main>`,
    meta,
  ).replace(
    "</head>",
    `<meta http-equiv="refresh" content="0;url=${destination}"></head>`,
  );
  await writeFile(target, html);
}
const entries = manifest
  .filter((p) => p.robots.startsWith("index,"))
  .map((p) => `  <url><loc>${p.canonical}</loc></url>`)
  .join("\n");
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
);
// Let crawlers fetch noindex pages. Disallowing them would hide the directive.
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`,
);
await writeFile("dist/CNAME", "vashaspace.co.ke\n");
await writeFile(
  "dist/seo-manifest.json",
  JSON.stringify(
    { origin: site.origin, indexable: site.indexable, base, pages: manifest },
    null,
    2,
  ),
);
await writeFile("dist/.nojekyll", "");
console.log(
  `Prerendered ${routes.length} HTML routes and ${areaRentalAliases.length} canonical redirects. Sitemap: ${manifest.filter((p) => p.robots.startsWith("index,")).length} indexable URLs. Public release: ${site.indexable}.`,
);
