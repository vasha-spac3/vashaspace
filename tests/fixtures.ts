import { test as base, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
// Automated tests exercise map geometry against a neutral tile fixture, avoiding
// automated traffic to the community OSM raster service. Human local browsing
// retains the live, attributed basemap.
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route("https://tile.openstreetmap.org/**", (route) =>
      route.fulfill({
        contentType: "image/png",
        body: readFileSync(new URL("./map-tile.png", import.meta.url)),
      }),
    );
    await use(page);
  },
});
export { expect };
