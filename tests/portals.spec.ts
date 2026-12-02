import { test, expect } from "./fixtures";
test("building and unit editing, reconfirmation, and moderation", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/landlord/");
  await page.getByRole("button", { name: "Buildings", exact: true }).click();
  await page.getByRole("button", { name: "Add building", exact: true }).click();
  await page.getByLabel("Building name").fill("Sample Cedar Court");
  await page
    .getByRole("combobox", { name: "Neighbourhood", exact: true })
    .selectOption("Kabati");
  await page
    .getByRole("button", { name: "Save building", exact: true })
    .click();
  await expect(page.locator(".panel")).toContainText("Sample Cedar Court");
  await page.getByRole("button", { name: "Rental units", exact: true }).click();
  await page
    .getByRole("button", { name: "Add rental unit", exact: true })
    .click();
  await page.getByLabel("Listing title").fill("Sample Cedar Studio");
  await page
    .getByRole("combobox", { name: "Building", exact: true })
    .selectOption({ label: "Sample Cedar Court" });
  await page
    .getByRole("combobox", { name: "Property type", exact: true })
    .selectOption("Studio");
  await page.getByLabel("Bedrooms", { exact: true }).fill("0");
  await page.getByLabel("Monthly rent (KSh)").fill("9500");
  await page
    .getByRole("combobox", { name: "Status", exact: true })
    .selectOption("Available");
  await page
    .getByRole("button", { name: "Save sample unit", exact: true })
    .click();
  await page.getByLabel("Search inventory").fill("Cedar");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await expect(page.locator("tbody")).toContainText("9,500");
  await page
    .locator("tbody")
    .getByRole("button", { name: /Reconfirm/ })
    .click();
  await expect(page.getByRole("status")).toContainText("reconfirmed");
  await page.screenshot({
    path: `test-results/${info.project.name}-landlord.png`,
    fullPage: true,
  });
  await page.goto("/explore/");
  await page.getByLabel("Search properties").fill("Cedar");
  await expect(page.locator(".discovery-top")).toContainText("1 sample spaces");
  await page.goto("/admin/");
  await page
    .getByRole("button", { name: "Verification requests", exact: true })
    .click();
  const approvals = page.getByRole("button", { name: "Approve sample" });
  const count = await approvals.count();
  await approvals.first().click();
  await expect(approvals).toHaveCount(count - 1);
  expect(errors).toEqual([]);
});
test("saved search restores all chosen filters and gallery opens", async ({
  page,
}, info) => {
  await page.goto("/explore/");
  await page
    .getByRole("combobox", { name: "Property type", exact: true })
    .selectOption("House");
  await page.getByLabel("Bedrooms", { exact: true }).selectOption("3");
  await page.getByRole("button", { name: "Save search", exact: true }).click();
  await page.goto("/tenant/");
  await page
    .getByRole("button", { name: "Saved searches", exact: true })
    .click();
  await page.getByRole("link", { name: "Explore again" }).click();
  await expect(
    page.getByRole("combobox", { name: "Property type", exact: true }),
  ).toHaveValue("House");
  await expect(page.getByLabel("Bedrooms", { exact: true })).toHaveValue("3");
  await page.goto("/property/unit-1");
  await page.locator("#property-gallery a").first().click();
  await expect(page.locator(".pswp--open")).toBeVisible();
  await page.screenshot({
    path: `test-results/${info.project.name}-gallery.png`,
  });
  await page.keyboard.press("Escape");
  await expect(page.locator(".pswp--open")).toHaveCount(0);
});
