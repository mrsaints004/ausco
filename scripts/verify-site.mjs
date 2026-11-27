import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
});
const base = process.env.QA_URL || "http://localhost:5173";
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const page = await context.newPage();
const errors = [];
const failedAssets = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400 && r.url().startsWith(base + "/"))
    failedAssets.push(`${r.status()} ${r.url()}`);
});
async function go(path) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
}
async function screenshot(path, full = true) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 65));
    }
    scrollTo(0, 0);
  });
  await page.locator("img").evaluateAll(async (images) => {
    await Promise.all(
      images.map(async (image) => {
        image.loading = "eager";
        await image.decode();
      }),
    );
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: "design/" + path, fullPage: full });
}
const checks = [];
await go("/");
assert.equal(
  await page.locator("h1").textContent(),
  "KEEP MOVING.BUILD BETTER.",
);
checks.push("Homepage renders with no JavaScript errors");
await screenshot("home-desktop.png");
await page
  .getByRole("button", { name: "Search products", exact: true })
  .click();
await page.getByRole("textbox", { name: "Search all products" }).fill("apollo");
await expect(page.locator(".search-results>a")).toHaveCount(1);
await page.keyboard.press("Escape");
await expect(page.locator("dialog[open]")).toHaveCount(0);
checks.push("Global product search and keyboard dismissal");
await page
  .getByRole("button", { name: "Search products", exact: true })
  .click();
await page.getByRole("textbox", { name: "Search all products" }).fill("Apollo");
await page
  .locator(".search-dialog-input")
  .getByRole("button", { name: "Search", exact: true })
  .click();
await expect(page).toHaveURL(/\/products\?q=Apollo$/);
await expect(page.locator(".product-card")).toHaveCount(1);
checks.push("Search submission navigates to matching catalogue results");
await go("/products?category=Tyres");
await expect(page.locator(".product-card")).toHaveCount(4);
checks.push("Tyre category shows the four supplied brands");
await expect(page.locator(".product-card .photograph")).toHaveCount(3);
await expect(page.locator(".product-card .image-note")).toHaveCount(1);
checks.push("Supplied tyre photos replace three illustrative brand listings");
await page
  .getByRole("searchbox", { name: "Search catalogue" })
  .fill("no-such-product");
await expect(page.locator(".product-card")).toHaveCount(0);
await page.getByRole("button", { name: "See all products" }).click();
await expect(page.locator(".product-card")).toHaveCount(12);
await page.getByRole("button", { name: "Load more products" }).click();
await expect(page.locator(".product-card")).toHaveCount(24);
checks.push("Search, empty state, reset and catalogue pagination");
await page.getByRole("combobox", { name: "Sort products" }).selectOption("a-z");
await expect(page.locator(".product-card h3").first()).toHaveText(
  "Apollo tyres",
);
const names = await page.locator(".product-card h3").allTextContents();
assert.deepEqual(
  names,
  [...names].sort((a, b) => a.localeCompare(b)),
);
checks.push("Alphabetical sorting");
await page
  .getByRole("button", {
    name: "Add Mechanic’s tool case to enquiry",
    exact: true,
  })
  .click();
await page.getByRole("button", { name: /My enquiry/ }).click();
await expect(page.locator(".quote-item")).toHaveCount(1);
await page
  .getByRole("button", {
    name: "Increase Mechanic’s tool case quantity",
    exact: true,
  })
  .click();
await expect(
  page.getByRole("spinbutton", {
    name: "Mechanic’s tool case quantity",
    exact: true,
  }),
).toHaveValue("2");
await page.getByRole("button", { name: "Close enquiry", exact: true }).click();
await page.reload({ waitUntil: "networkidle" });
await page.getByRole("button", { name: /My enquiry/ }).click();
await expect(
  page.getByRole("spinbutton", {
    name: "Mechanic’s tool case quantity",
    exact: true,
  }),
).toHaveValue("2");
checks.push("Enquiry add, quantity updates and persistence across reloads");
await page.getByLabel("Your name", { exact: false }).fill("Test Visitor");
await page.getByLabel("Your location", { exact: false }).fill("Lagos");
await page
  .getByLabel("Anything else?", { exact: false })
  .fill("Please confirm set contents.");
const email = await page
  .getByRole("link", { name: "Prepare an email enquiry", exact: true })
  .getAttribute("href");
assert.ok(decodeURIComponent(email).includes("Test Visitor"));
assert.ok(decodeURIComponent(email).includes("quantity 2"));
const downloadPromise = page.waitForEvent("download");
await page.getByRole("button", { name: "Download list", exact: true }).click();
const download = await downloadPromise;
assert.equal(download.suggestedFilename(), "ausco-product-enquiry.txt");
await expect(page.locator(".toast button")).toHaveCount(0);
checks.push("Download confirmation has no unrelated enquiry action");
checks.push(
  "Email enquiry and downloadable quote list include entered details",
);
await page.screenshot({ path: "design/enquiry-desktop.png" });
await page
  .getByRole("button", { name: "Remove Mechanic’s tool case", exact: true })
  .click();
await expect(page.locator(".quote-item")).toHaveCount(0);
await page.keyboard.press("Escape");
checks.push("Enquiry removal");
await go("/products/green-mechanics-tool-case");
assert.equal(await page.locator("h1").textContent(), "Mechanic’s tool case");
await page
  .getByRole("spinbutton", { name: "Product quantity", exact: true })
  .fill("3");
await page.getByRole("button", { name: "Add to enquiry", exact: true }).click();
await expect(
  page.getByRole("spinbutton", {
    name: "Mechanic’s tool case quantity",
    exact: true,
  }),
).toHaveValue("3");
await page.keyboard.press("Escape");
checks.push("Product details add the selected quantity");
await screenshot("product-desktop.png");
await go("/products/apollo-tyres");
await expect(page.locator(".product-gallery button")).toHaveCount(3);
await expect(page.locator(".product-photo.large img")).toHaveAttribute(
  "src",
  "/images/products/apollo-tyres-stack.webp",
);
await page.locator(".product-gallery button").nth(1).click();
await expect(page.locator(".product-photo.large img")).toHaveAttribute(
  "src",
  "/images/products/apollo-tyres-shop-display.webp",
);
await expect(page.locator(".product-gallery button").nth(1)).toHaveAttribute(
  "aria-pressed",
  "true",
);
await page.locator(".product-gallery button").nth(2).click();
await expect(page.locator(".product-photo.large img")).toHaveAttribute(
  "src",
  "/images/products/ausco-shop-tyre-stock.webp",
);
await page.locator(".product-gallery button").first().click();
checks.push(
  "Apollo product gallery switches between all three supplied photos",
);
await screenshot("apollo-desktop.png");
await go("/contact");
await expect(page.locator(".contact-location")).toHaveCount(3);
await expect(
  page.locator("a").filter({ hasText: "Get directions" }),
).toHaveCount(3);
checks.push("All three locations and map direction links");
await screenshot("contact-desktop.png");
await go("/products");
await screenshot("catalogue-desktop.png");
for (const width of [360, 390, 768, 1440]) {
  await page.setViewportSize({ width, height: 844 });
  for (const route of [
    "/",
    "/products",
    "/products/green-mechanics-tool-case",
    "/products/apollo-tyres",
    "/contact",
  ]) {
    await go(route);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `Horizontal overflow at ${width}px: ${route}`,
    );
  }
  checks.push(`No horizontal overflow at ${width}px across all page types`);
}
await page.setViewportSize({ width: 390, height: 844 });
await go("/");
await page
  .getByRole("button", { name: "Open navigation", exact: true })
  .click();
assert.ok(await page.locator(".mobile-nav").isVisible());
await page
  .locator(".mobile-nav")
  .getByRole("link", { name: "Our products", exact: true })
  .click();
assert.ok(page.url().includes("/products"));
await page.getByRole("button", { name: "Categories", exact: true }).click();
assert.ok(await page.locator(".catalogue-sidebar").isVisible());
await page.getByRole("button", { name: /^Tyres\s*4$/ }).click();
await expect(page.locator(".product-card")).toHaveCount(4);
checks.push("Mobile navigation and category panel");
await screenshot("catalogue-mobile.png");
await go("/");
await screenshot("home-mobile.png");
assert.deepEqual(errors, []);
assert.deepEqual([...new Set(failedAssets)], []);
checks.push("All requested local images and scripts return successfully");
await fs.writeFile(
  "design/verification.json",
  JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      checks,
      errors,
      failedAssets: [...new Set(failedAssets)],
    },
    null,
    2,
  ),
);
console.log(
  JSON.stringify(
    { passed: checks.length, checks, errors, failedAssets },
    null,
    2,
  ),
);
await browser.close();
