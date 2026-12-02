import { readFile, stat } from "node:fs/promises";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";
const manifest = JSON.parse(await readFile("dist/seo-manifest.json", "utf8"));
const titles = new Set(),
  descriptions = new Set();
let links = 0,
  schemas = 0;
for (const page of manifest.pages) {
  const file =
    page.path === "/404/"
      ? "dist/404.html"
      : resolve("dist", page.path.slice(1), "index.html");
  const html = await readFile(file, "utf8");
  assert(html.includes("<main"), "Meaningful HTML missing: " + page.path);
  assert(
    (html.match(/<h1[\s>]/g) || []).length === 1,
    "Expected one H1: " + page.path,
  );
  assert.equal((html.match(/<title>/g) || []).length, 1);
  assert(!titles.has(page.title), "Duplicate title: " + page.title);
  assert(
    !descriptions.has(page.description),
    "Duplicate description: " + page.description,
  );
  titles.add(page.title);
  descriptions.add(page.description);
  assert(page.canonical.startsWith("https://vashaspace.co.ke/"));
  assert(!page.canonical.includes("#") && !page.canonical.includes("?"));
  assert(html.includes(`href="${page.canonical}"`));
  for (const tag of [
    "og:title",
    "og:description",
    "og:url",
    "og:image",
    "twitter:card",
  ])
    assert(html.includes(`"${tag}"`), `Missing ${tag}: ${page.path}`);
  for (const match of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    const data = JSON.parse(match[1]);
    assert.equal(data["@context"], "https://schema.org");
    schemas++;
    if (page.sampleProperty)
      assert(
        !JSON.stringify(data).includes("RealEstateListing"),
        "Sample listing schema leaked",
      );
  }
  if (
    page.sampleProperty ||
    /^\/(explore|admin|tenant|landlord)\//.test(page.path)
  )
    assert(page.robots.startsWith("noindex"));
  for (const match of html.matchAll(/href="([^"#]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const path = href.split("?")[0];
    if (path.includes("/assets/") || path.includes("/media/") || extname(path))
      continue;
    if (path.startsWith("/property/"))
      throw new Error("Legacy internal property link: " + path);
    const stripped =
      manifest.base === "/"
        ? path
        : path.replace(manifest.base.slice(0, -1), "");
    const target = resolve("dist", stripped.slice(1), "index.html");
    await stat(target);
    links++;
  }
}
const sitemap = await readFile("dist/sitemap.xml", "utf8");
assert(
  sitemap.includes(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ),
);
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.equal(new Set(urls).size, urls.length);
for (const url of urls) {
  assert(!/\/(admin|tenant|landlord|explore)\//.test(url));
  assert(
    manifest.pages.some(
      (p) => p.canonical === url && p.robots.startsWith("index,"),
    ),
  );
}
assert.equal(
  urls.length,
  manifest.pages.filter((p) => p.robots.startsWith("index,")).length,
);
if (!manifest.indexable) assert.equal(urls.length, 0);
const robots = await readFile("dist/robots.txt", "utf8");
assert(robots.includes("Sitemap: https://vashaspace.co.ke/sitemap.xml"));
assert(!robots.includes("Disallow: /"));
await stat("dist/404.html");
console.log(
  JSON.stringify(
    {
      htmlPages: manifest.pages.length,
      uniqueTitles: titles.size,
      uniqueDescriptions: descriptions.size,
      checkedInternalLinks: links,
      parsedJsonLd: schemas,
      sitemapUrls: urls.length,
      prototypeNoindex: !manifest.indexable,
    },
    null,
    2,
  ),
);
