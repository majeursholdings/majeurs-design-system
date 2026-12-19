import { test, expect, type Page } from "@playwright/test";

// Real TSX components rendered by the harness pages (apps/docs/app/e2e/<system>).
const SYSTEMS = [
  { id: "majeurs", radius: "0px", height: null, primary: "#000000" },
  { id: "mande", radius: "8px", height: 32, primary: "#08783e" },
  { id: "internal", radius: "6px", height: 40, primary: "#6e4022" },
] as const;

// the production CSS minifier shortens #000000 to #000
const hex6 = (v: string) => (/^#[0-9a-f]{3}$/i.test(v) ? "#" + [...v.slice(1)].map((c) => c + c).join("") : v).toLowerCase();
const cssVar = (page: Page, name: string) =>
  page.locator('[data-testid="theme-root"]').evaluate((el, n) => getComputedStyle(el).getPropertyValue(n).trim(), name);

for (const s of SYSTEMS) {
  test.describe(s.id, () => {
    test.beforeEach(async ({ page }) => { await page.goto(`/e2e/${s.id}`); await expect(page.locator("#harness")).toBeVisible(); });

    test("tokens load for the theme and drive the primary colour", async ({ page }) => {
      expect(hex6(await cssVar(page, "--primary"))).toBe(s.primary);
      const bg = await page.getByTestId("btn-primary").evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(bg).not.toBe("rgba(0, 0, 0, 0)");
    });

    test("button has this system's shape", async ({ page }) => {
      const b = page.getByTestId("btn-primary");
      expect(await b.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe(s.radius);
      if (s.height) expect((await b.boundingBox())?.height).toBe(s.height);
      if (s.id === "majeurs") expect(await b.evaluate((el) => getComputedStyle(el).textTransform)).toBe("uppercase");
    });

    test("input accepts text; checkbox and switch toggle", async ({ page }) => {
      await page.getByLabel("Name").fill("Adaeze Obi");
      await expect(page.getByLabel("Name")).toHaveValue("Adaeze Obi");
      const cb = page.getByLabel("Send updates");
      await cb.check(); await expect(cb).toBeChecked();
      const sw = page.getByRole("switch", { name: "Notifications" });
      await expect(sw).toHaveAttribute("aria-checked", "false");
      await sw.click(); await expect(sw).toHaveAttribute("aria-checked", "true");
      await sw.press("Space"); await expect(sw).toHaveAttribute("aria-checked", "false");
    });

    test("tabs switch panels and expose aria-selected", async ({ page }) => {
      const overview = page.getByRole("tab", { name: "Overview" });
      const orders = page.getByRole("tab", { name: "Orders" });
      await expect(overview).toHaveAttribute("aria-selected", "true");
      await expect(page.getByText("Overview panel")).toBeVisible();
      await orders.click();
      await expect(orders).toHaveAttribute("aria-selected", "true");
      await expect(page.getByText("Orders panel")).toBeVisible();
      await expect(page.getByText("Overview panel")).toBeHidden();
    });

    test("accordion expands one item and collapses it", async ({ page }) => {
      const second = page.getByRole("button", { name: "Second question" });
      await expect(second).toHaveAttribute("aria-expanded", "false");
      await second.click();
      await expect(second).toHaveAttribute("aria-expanded", "true");
      await expect(page.getByText("Second answer")).toBeVisible();
      await second.click();
      await expect(page.getByText("Second answer")).toBeHidden();
    });

    test("dialog opens, is modal, closes with Escape and with its button, restores focus", async ({ page }) => {
      const opener = page.getByTestId("open-dialog");
      await opener.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog).toContainText("Confirm action");
      await expect(dialog).toHaveAttribute("aria-modal", "true");
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(opener).toBeFocused();
      await opener.click();
      await page.getByRole("button", { name: "Close it" }).click();
      await expect(dialog).toBeHidden();
    });

    test("keyboard focus is visible on the button", async ({ page }) => {
      await page.getByTestId("btn-primary").focus();
      const outline = await page.getByTestId("btn-primary").evaluate((el) => { const c = getComputedStyle(el); return `${c.outlineStyle} ${c.outlineWidth} ${c.boxShadow}`; });
      expect(outline).not.toMatch(/^none 0px none$/);
    });
  });
}

test("systems do not leak into each other: same class name, different look", async ({ browser }) => {
  const radius: Record<string, string> = {};
  for (const s of SYSTEMS) {
    const ctx = await browser.newContext(); const p = await ctx.newPage();
    await p.goto(`/e2e/${s.id}`);
    radius[s.id] = await p.getByTestId("btn-primary").evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
    await ctx.close();
  }
  expect(new Set(Object.values(radius)).size).toBe(3);
});
