import { test, expect } from "./fixtures";
test("homepage, discovery, selection, filtering and saving", async ({
  page,
}, info) => {
  // Allow cold Vite startup, full-page screenshots and map initialization on Windows.
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /A new place/ }),
  ).toBeVisible();
  if (info.project.name === "mobile") {
    await page.getByRole("button", { name: "Toggle menu" }).click();
    await expect(page.locator(".nav")).toBeVisible();
    await page.getByRole("button", { name: "Toggle menu" }).click();
  }
  await page.screenshot({
    path: `test-results/${info.project.name}-home.png`,
    fullPage: true,
  });
  await page.goto("/explore/");
  await expect(
    page.getByRole("heading", { name: /Somewhere that feels/ }),
  ).toBeVisible();
  await expect(page.locator(".maplibregl-canvas")).toBeVisible();
  await expect(page.locator(".price-marker").first()).toBeAttached({
    timeout: 30000,
  });
  await page.getByLabel("Search properties").fill("Kabati");
  await expect(page.locator(".discovery-top")).toContainText("2 sample spaces");
  await page.getByLabel("Clear search", { exact: true }).click();
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.getByLabel("Maximum rent (KSh)").fill("13000");
  await page
    .getByRole("button", { name: /Show \d+ spaces/ })
    .last()
    .click();
  await expect(page.locator(".discovery-top")).toContainText("6 sample spaces");
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: /Show \d+ spaces/ }).click();
  if (info.project.name === "mobile") {
    await expect(page.getByLabel("Search properties")).toBeHidden();
    await expect(
      page.getByRole("button", { name: "Collapse property results" }),
    ).toBeVisible();
  }
  await page
    .getByRole("button", { name: "Save selected property", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Save selected property" }),
  ).toHaveClass(/saved/);
  await page.screenshot({
    path: `test-results/${info.project.name}-discovery.png`,
    fullPage: true,
  });
  await page
    .locator(".selected-copy")
    .getByRole("link", { name: "Take a closer look" })
    .click();
  await expect(
    page.getByRole("button", { name: "Request a viewing" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Request a viewing" }).click();
  await page.getByLabel("Your name").fill("Sample Tenant");
  await page.getByLabel("Preferred date").fill("2027-01-15");
  await page.getByRole("button", { name: "Save sample request" }).click();
  await expect(page.getByRole("status")).toContainText("Sample viewing saved");
  await page.goto("/tenant/");
  await page
    .getByRole("button", { name: "Viewing appointments", exact: true })
    .click();
  await expect(page.locator(".panel")).toContainText("Sample Tenant");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
});
test("landlord availability changes propagate to discovery", async ({
  page,
}) => {
  await page.goto("/landlord/");
  await page.getByRole("button", { name: "Rental units", exact: true }).click();
  await page
    .getByLabel("Status unit-1", { exact: true })
    .selectOption("Occupied");
  await page.reload();
  await page.getByRole("button", { name: "Rental units", exact: true }).click();
  await expect(page.getByLabel("Status unit-1", { exact: true })).toHaveValue(
    "Occupied",
  );
  await page.goto("/explore/");
  await expect(page.locator(".discovery-top")).toContainText(
    "19 sample spaces",
  );
});
test("desktop marker selection and freehand boundary", async ({
  page,
}, info) => {
  test.skip(
    info.project.name === "mobile",
    "Freehand pointer geometry is tested on desktop; mobile controls covered separately.",
  );
  await page.goto("/explore/");
  await expect(page.locator(".price-marker").first()).toBeVisible({
    timeout: 30000,
  });
  const marker = page
    .locator(".price-marker")
    .filter({ hasText: "KSh 17,000" })
    .first();
  await marker.click();
  await expect(page.locator(".selected-price")).toContainText("17,000");
  await page.getByRole("button", { name: "Draw search boundary" }).click();
  const box = (await page.getByTestId("property-map").boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.38);
  await page.mouse.down();
  for (const [x, y] of [
    [0.7, 0.38],
    [0.75, 0.55],
    [0.65, 0.75],
    [0.35, 0.7],
    [0.3, 0.5],
    [0.4, 0.38],
  ])
    await page.mouse.move(box.x + box.width * x, box.y + box.height * y, {
      steps: 15,
    });
  await page.mouse.up();
  await expect(
    page.getByRole("button", { name: "Clear search boundary" }),
  ).toBeVisible();
  await expect(page.locator(".discovery-top")).not.toContainText(
    "20 sample spaces",
  );
  await page.screenshot({ path: "test-results/desktop-polygon.png" });
  await page.getByRole("button", { name: "Clear search boundary" }).click();
  await expect(page.locator(".discovery-top")).toContainText(
    "20 sample spaces",
  );
});
