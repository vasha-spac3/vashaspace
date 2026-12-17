import { test, expect } from "./fixtures";
import { createServer, type Server } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
let server: Server;
let base = "";
let indexable = false;
test.beforeAll(async () => {
  const manifest = JSON.parse(await readFile("dist/seo-manifest.json", "utf8"));
  base = manifest.base.replace(/\/$/, "");
  indexable = manifest.indexable;
  server = createServer(async (req, res) => {
    const path = decodeURIComponent(
      new URL(req.url || "/", "http://localhost").pathname,
    );
    const root = resolve("dist");
    let file = resolve(root, "." + path.slice(base.length));
    if (
      (base && !path.startsWith(base + "/")) ||
      (file !== root && !file.startsWith(root + sep))
    ) {
      res.writeHead(404).end();
      return;
    }
    try {
      if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
      const body = await readFile(file);
      const mime: Record<string, string> = {
        ".html": "text/html",
        ".js": "application/javascript",
        ".css": "text/css",
        ".webp": "image/webp",
        ".avif": "image/avif",
        ".woff2": "font/woff2",
        ".svg": "image/svg+xml",
        ".xml": "application/xml",
        ".json": "application/json",
        ".txt": "text/plain",
      };
      res
        .writeHead(200, {
          "Content-Type": mime[extname(file)] || "application/octet-stream",
        })
        .end(body);
    } catch {
      res
        .writeHead(404, { "Content-Type": "text/html" })
        .end(await readFile(resolve(root, "404.html")));
    }
  });
  await new Promise<void>((r) => server.listen(4182, "127.0.0.1", r));
});
test.afterAll(async () => {
  await new Promise<void>((r, j) => server.close((e) => (e ? j(e) : r())));
});

test("Noma landing keeps navigation, headline and search usable", async ({
  page,
}, info) => {
  const widths =
    info.project.name === "mobile" ? [360, 390, 760] : [1024, 1440];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(`http://127.0.0.1:4182${base}/`);
    const header = await page.locator(".header").boundingBox();
    const search = await page.locator(".home-search").boundingBox();
    const headline = await page.locator(".reference-hero h1").boundingBox();
    const hero = await page.locator(".reference-hero").boundingBox();
    expect(search!.y).toBeGreaterThanOrEqual(hero!.y + hero!.height);
    expect(headline!.y).toBeGreaterThan(header!.y + header!.height);
    expect(headline!.y + headline!.height).toBeLessThan(hero!.y + hero!.height);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await page
        .locator(".home-page > main")
        .evaluate((element) => getComputedStyle(element).backgroundColor),
    ).toBe("rgb(247, 244, 235)");
    expect(
      await page
        .locator(".rental-intro")
        .evaluate((element) => getComputedStyle(element).backgroundImage),
    ).not.toBe("none");
    expect(
      await page
        .locator(".neighbourhood-section")
        .evaluate(
          (element) => getComputedStyle(element, "::after").backgroundImage,
        ),
    ).not.toBe("none");
    await expect(page.locator(".hero-image")).toHaveJSProperty(
      "complete",
      true,
    );
    expect(
      await page
        .locator(".hero-image")
        .evaluate((image) => (image as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
  }
  await page.screenshot({
    path: `test-results/${info.project.name}-reference-hero.png`,
  });
});

test("scroll folds the hero into neighbourhood cards and reveals the story", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`http://127.0.0.1:4182${base}/`);
  await expect(page.locator(".noma-landing")).toHaveClass(/landing-motion/);
  const hero = page.locator(".landing-hero");
  const deck = page.locator(".landing-destinations");
  await expect(hero).toHaveJSProperty("inert", false);
  await expect(deck).toHaveJSProperty("inert", true);
  await page
    .locator(".landing-journey")
    .evaluate((el) =>
      window.scrollTo(
        0,
        el.getBoundingClientRect().top +
          scrollY +
          el.clientHeight -
          innerHeight,
      ),
    );
  await expect(hero).toHaveJSProperty("inert", true);
  await expect(deck).toHaveJSProperty("inert", false);
  await expect(deck.locator("a").first()).toBeInViewport();
  await page.screenshot({ path: "test-results/landing-scroll-deck.png" });
  const story = page.locator(".landing-story");
  await story.evaluate((el) =>
    window.scrollTo(
      0,
      el.getBoundingClientRect().top + scrollY + innerHeight * 0.3,
    ),
  );
  await expect
    .poll(() =>
      page
        .locator(".landing-story-frame")
        .evaluate((el) =>
          Number(getComputedStyle(el).getPropertyValue("--scene-copy")),
        ),
    )
    .toBe(1);
  await page.screenshot({ path: "test-results/landing-scroll-story.png" });
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect
    .poll(() =>
      page
        .locator(".landing-signature span")
        .first()
        .evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBe(1);
  await page.screenshot({ path: "test-results/landing-scroll-footer.png" });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(hero).toHaveJSProperty("inert", false);
  await expect(deck).toHaveJSProperty("inert", false);
  expect(errors).toEqual([]);
});

test("50 upcoming spaces show supplied prices, filters and image placeholders", async ({
  page,
}) => {
  await page.goto(`http://127.0.0.1:4182${base}/spaces/`);
  await expect(page.locator(".upcoming-card")).toHaveCount(50);
  await expect(
    page.getByText("Illustrative image", { exact: true }),
  ).toHaveCount(50);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex,follow",
  );
  for (const [name, count, price] of [
    ["Bedsitter (17)", 17, "5,000"],
    ["One-bedroom (17)", 17, "10,000"],
    ["Two-bedroom (16)", 16, "18,000"],
  ] as const) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(page.locator(".upcoming-card")).toHaveCount(count);
    await expect(page.locator(".upcoming-card .price").first()).toContainText(
      price,
    );
    const image = page.locator(".upcoming-card img").first();
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute("alt", /Illustrative .* interior/);
    await expect
      .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("editorial sections stay separated and landlord promotion is hidden", async ({
  page,
}, info) => {
  const widths =
    info.project.name === "mobile" ? [360, 390, 760] : [1024, 1440];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of [
      "/guides/",
      "/rent/naivasha/",
      "/neighbourhoods/kabati/",
    ]) {
      await page.goto(`http://127.0.0.1:4182${base}${path}`);
      const layout = await page.locator(".editorial-layout").boundingBox();
      const aside = await page.locator(".editorial-aside").boundingBox();
      const related = await page.locator(".related-content").boundingBox();
      expect(layout).not.toBeNull();
      expect(aside).not.toBeNull();
      expect(related).not.toBeNull();
      expect(related!.y).toBeGreaterThanOrEqual(
        Math.max(layout!.y + layout!.height, aside!.y + aside!.height),
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
  }
  await page.goto(`http://127.0.0.1:4182${base}/`);
  await expect(page.locator('a[href*="/landlord"]')).toHaveCount(0);
  await expect(page.locator(".landlord-cta")).toHaveCount(0);
});
test("fictional property HTML is excluded from release indexing", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const response = await page.goto(
    `http://127.0.0.1:4182${base}/properties/2-bedroom-apartment-naivasha-town-unit-1/`,
  );
  expect(response?.status()).toBe(indexable ? 404 : 200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex,follow",
  );
  expect((await page.content()).includes('"@type":"RealEstateListing"')).toBe(
    false,
  );
  await context.close();
});
test("clean nested public URLs contain useful HTML without JavaScript", async ({
  browser,
}, info) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: info.project.use.viewport,
  });
  const page = await context.newPage();
  for (const path of [
    "/",
    "/rent/naivasha/two-bedroom/",
    "/neighbourhoods/kabati/",
    "/guides/what-to-check-before-renting/",
  ]) {
    const response = await page.goto(`http://127.0.0.1:4182${base}${path}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    expect((await page.locator("main").innerText()).length).toBeGreaterThan(
      300,
    );
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      `https://vashaspace.co.ke${path}`,
    );
    await expect(page.locator("meta[name=robots]")).toHaveAttribute(
      "content",
      indexable ? /^index,/ : /^noindex,/,
    );
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
  }
  await page.screenshot({
    path: `test-results/${info.project.name}-seo-no-js.png`,
    fullPage: true,
  });
  const missing = await page.goto(
    `http://127.0.0.1:4182${base}/missing-public-page/`,
  );
  expect(missing?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /This space hasn’t/ }),
  ).toBeVisible();
  await context.close();
});
test("clean routes hydrate into working navigation and preserve social metadata", async ({
  page,
}) => {
  const errors: string[] = [];
  const missing: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.url().startsWith("http://127.0.0.1:4182") && r.status() >= 400)
      missing.push(r.url());
  });
  await page.goto(`http://127.0.0.1:4182${base}/guides/`);
  await page.locator(".journal-card").first().click();
  await expect(page).toHaveURL(
    /\/guides\/best-neighbourhoods-to-rent-in-naivasha\/$/,
  );
  await page.reload();
  await expect(page.locator("h1")).toContainText("The best neighbourhood");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    /Choosing a neighbourhood/,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /^https:\/\/vashaspace.co.ke\//,
  );
  expect(errors).toEqual([]);
  expect(missing).toEqual([]);
});
