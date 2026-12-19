import { test, expect } from "@playwright/test";

const SYSTEMS = [
  { id: "majeurs", title: "Majeurs", sample: "SiteHeader" },
  { id: "mande", title: "Mande", sample: "MandeShopHeader" },
  { id: "internal", title: "Internal tool", sample: "InternalSidebar" },
];

test("home shows the tagline and the three systems", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We build for scale.");
  for (const s of SYSTEMS) await expect(page.locator(`a.card[href="/${s.id}"]`)).toContainText(s.title);
  await expect(page.locator("body")).not.toContainText(/handcraft|african furniture/i);
});

for (const s of SYSTEMS) {
  test(`${s.id}: system page lists components and its document`, async ({ page }) => {
    await page.goto(`/${s.id}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(s.title);
    await expect(page.locator(`a.item[href="/${s.id}/${s.sample}"]`)).toBeVisible();
    expect(await page.locator("a.item").count()).toBeGreaterThanOrEqual(30);
    await expect(page.getByRole("heading", { name: "System document" })).toBeVisible();
    // the per-system document is standalone: it must not describe the other systems' install commands
    await expect(page.locator(".doc")).toContainText(`majeurs-ds init ${s.id}`);
  });

  test(`${s.id}: component page has install command, usage, source and preview`, async ({ page }) => {
    await page.goto(`/${s.id}/Button`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Button");
    await expect(page.locator("pre").first()).toContainText(`majeurs-ds.mjs add ${s.id} Button`);
    await expect(page.locator("details summary", { hasText: "components/Button/Button.tsx" })).toBeVisible();
    await expect(page.locator("iframe.frame").first()).toHaveAttribute("src", `/demo/${s.id}/Button`);
    await expect(page.locator("details.ref iframe")).toHaveAttribute("src", `/preview/Button?system=${s.id}`);
    await expect(page.frameLocator("iframe.frame").first().locator("button").first()).toBeVisible();
  });
}

test("animated components list framer-motion as an npm dependency", async ({ page }) => {
  await page.goto("/mande/Sheet");
  await expect(page.getByText("npm install framer-motion")).toBeVisible();
});

test("component with dependencies shows what else gets installed", async ({ page }) => {
  await page.goto("/internal/InternalMobileNav");
  await expect(page.getByText("Also installs:")).toContainText("InternalSidebar");
});

test("unknown component is a 404", async ({ page }) => {
  const res = await page.goto("/mande/DoesNotExist");
  expect(res?.status()).toBe(404);
});

test("about page renders the combined document", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator(".doc h1").first()).toContainText("Majeurs");
});

test("preview route wraps a reference preview and rejects bad names", async ({ request }) => {
  const ok = await request.get("/preview/Button");
  expect(ok.status()).toBe(200);
  const html = await ok.text();
  expect(html).toContain("/legacy/bundle.js");
  expect(html).toContain("/ds/legacy-tokens.css");
  expect((await request.get("/preview/..%2Fetc")).status()).toBeGreaterThanOrEqual(400);
  expect((await request.get("/preview/NopeNope")).status()).toBe(404);
});

test("reference preview renders (needs jsdelivr for React 18)", async ({ page, request }) => {
  const cdn = await request.get("https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js").catch(() => null);
  test.skip(!cdn || !cdn.ok(), "CDN not reachable");
  await page.goto("/preview/Button");
  await expect(page.locator("#root button").first()).toBeVisible();
});
