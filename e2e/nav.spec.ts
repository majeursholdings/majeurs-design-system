import { test, expect } from "@playwright/test";

const SYSTEMS = [
  { id: "majeurs", title: "Majeurs", own: "SiteHeader", foreign: ["MandeJobCard", "InternalSidebar"] },
  { id: "mande", title: "Mande", own: "MandeJobCard", foreign: ["SiteHeader", "InternalSidebar"] },
  { id: "internal", title: "Internal tool", own: "InternalSidebar", foreign: ["SiteHeader", "MandeJobCard"] },
];

for (const s of SYSTEMS) {
  test.describe(`${s.id} sidebar`, () => {
    for (const path of [`/${s.id}`, `/${s.id}/Button`]) {
      test(`only shows ${s.title} on ${path}`, async ({ page }) => {
        await page.goto(path);
        const side = page.locator("aside.side");
        await expect(side).toContainText(s.title);
        await expect(side.getByRole("link", { name: s.own, exact: true })).toBeVisible();
        for (const other of SYSTEMS.filter((o) => o.id !== s.id)) {
          await expect(side.locator(`a[href^="/${other.id}"]`)).toHaveCount(0);
          await expect(side.getByText(other.title, { exact: true })).toHaveCount(0);
        }
        for (const name of s.foreign) await expect(side.getByRole("link", { name, exact: true })).toHaveCount(0);
        // no global top bar linking to the other systems
        await expect(page.locator("header.top")).toHaveCount(0);
        await expect(page.locator(`a[href="/${SYSTEMS.find((o) => o.id !== s.id)!.id}"]`)).toHaveCount(0);
      });
    }

    test("marks the current page and navigates between components", async ({ page }) => {
      await page.goto(`/${s.id}/Button`);
      await expect(page.locator("aside.side a[aria-current=page]")).toHaveText("Button");
      await page.locator("aside.side").getByRole("link", { name: "Input", exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/${s.id}/Input$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Input");
      await expect(page.locator("aside.side a[aria-current=page]")).toHaveText("Input");
    });

    test("sidebar groups components and links back to all systems and the document", async ({ page }) => {
      await page.goto(`/${s.id}`);
      const side = page.locator("aside.side");
      expect(await side.locator("h3").count()).toBeGreaterThanOrEqual(3);
      await expect(side.getByRole("link", { name: "System document" })).toHaveAttribute("href", `/${s.id}#document`);
      await expect(page.locator("#document")).toBeVisible();
      await side.getByRole("link", { name: "← All systems" }).click();
      await expect(page).toHaveURL("/");
    });

    test("system page content never names another system's components", async ({ page }) => {
      await page.goto(`/${s.id}`);
      const text = await page.locator("main").innerText();
      for (const name of s.foreign) expect(text).not.toContain(name);
    });
  });
}

test("home and combined document still list all three systems", async ({ page }) => {
  for (const url of ["/", "/about"]) {
    await page.goto(url);
    for (const id of ["majeurs", "mande", "internal"]) await expect(page.locator(`header.top nav a[href="/${id}"]`)).toBeVisible();
  }
});

test("on mobile the sidebar collapses behind a menu", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/mande");
  await expect(page.locator("aside.side summary")).toBeVisible();
});

for (const s of SYSTEMS) {
  test(`${s.id}: reference preview shows only ${s.title}`, async ({ page, request }) => {
    const cdn = await request.get("https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js").catch(() => null);
    test.skip(!cdn || !cdn.ok(), "CDN not reachable");
    for (const name of ["Button", "Table"]) {
      await page.goto(`/preview/${name}?system=${s.id}`);
      await expect(page.locator("#root [data-theme]:visible").first()).toBeVisible();
      const themes = await page.locator("#root [data-theme]:visible").evaluateAll((els) => els.map((e) => e.getAttribute("data-theme")));
      expect(themes.length).toBeGreaterThan(0);
      const allowed = s.id === "internal" ? ["internal", "internal-dark"] : [s.id];
      for (const t of themes) expect(allowed, `${name} shows theme ${t}`).toContain(t);
      const tabs = await page.locator("#root .tabs button:visible").allInnerTexts();
      for (const o of SYSTEMS.filter((x) => x.id !== s.id)) expect(tabs.join("|")).not.toContain(o.title.split(" ")[0]);
    }
  });
}
