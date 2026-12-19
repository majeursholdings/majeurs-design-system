import { test, expect, type Page } from "@playwright/test";

const SYSTEMS = ["majeurs", "mande", "internal"] as const;
const demo = (page: Page, s: string, name: string) => page.goto(`/demo/${s}/${name}`);

for (const s of SYSTEMS) {
  test.describe(`${s} Calendar`, () => {
    test("is compact, aligned to its grid, and does not stretch", async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await demo(page, s, "Calendar");
      const cal = page.locator("[class*='-cal']").first();
      await expect(cal).toBeVisible();
      const box = (await cal.boundingBox())!;
      expect(box.width).toBeGreaterThan(240);
      expect(box.width).toBeLessThan(400);
      // the day grid fills the calendar: first and last weekday columns are inside the box and span most of its width
      const days = page.getByRole("grid").first().locator("button, [role=gridcell]");
      expect(await days.count()).toBeGreaterThanOrEqual(28);
      const first = (await days.first().boundingBox())!;
      const last = (await days.last().boundingBox())!;
      expect(first.x).toBeGreaterThanOrEqual(box.x);
      expect(last.x + last.width).toBeLessThanOrEqual(box.x + box.width + 1);
      expect(last.x + last.width - first.x).toBeGreaterThan(box.width * 0.7);
    });

    test("navigates months, selects a day, supports the keyboard", async ({ page }) => {
      await demo(page, s, "Calendar");
      const title = page.locator("[aria-live=polite]").first();
      const before = await title.innerText();
      await page.getByRole("button", { name: /next month/i }).click();
      await expect(title).not.toHaveText(before);
      await page.getByRole("button", { name: /previous month/i }).click();
      await expect(title).toHaveText(before);
      const day = page.getByRole("button", { name: /^(?:\w+, )?\w+ 1[0-9]?,? ?\d{4}$|^1[0-9]$|^15$/ }).first();
      await day.click();
      await expect(day).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("ArrowRight");
      await expect(page.locator(":focus")).not.toHaveText(await day.innerText());
    });
  });

  test.describe(`${s} Sheet motion`, () => {
    test("slides in, then settles; Escape removes it", async ({ page }) => {
      await demo(page, s, "Sheet");
      await page.getByRole("button", { name: /open sheet/i }).first().click();
      const sheet = page.getByRole("dialog");
      await expect(sheet).toBeVisible();
      await expect(sheet).toHaveAttribute("aria-modal", "true");
      await expect.poll(async () => (await sheet.boundingBox())?.x ?? 0, { timeout: 2000 }).toBeLessThan(1280);
      // settled: transform is identity once the spring ends
      await expect.poll(() => sheet.evaluate((el) => getComputedStyle(el).transform), { timeout: 3000 }).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
      await page.keyboard.press("Escape");
      await expect(sheet).toHaveCount(0, { timeout: 2000 });
    });

    test("is mid-flight right after opening (it animates)", async ({ page }) => {
      await demo(page, s, "Sheet");
      const open = page.getByRole("button", { name: /open sheet/i }).first();
      const samples = await page.evaluate(async () => {
        const out: string[] = [];
        const btn = [...document.querySelectorAll("button")].find((b) => /open sheet/i.test(b.textContent || ""))!;
        btn.click();
        for (let i = 0; i < 12; i++) {
          await new Promise((r) => requestAnimationFrame(() => r(null)));
          const d = document.querySelector("[role=dialog]") as HTMLElement | null;
          if (d) out.push(getComputedStyle(d).transform);
        }
        return out;
      });
      expect(samples.length).toBeGreaterThan(2);
      expect(new Set(samples).size, "transform should change across frames").toBeGreaterThan(1);
      await expect(open).toBeVisible();
    });
  });

  test.describe(`${s} reduced motion`, () => {
    test.use({ reducedMotion: "reduce" });
    test("sheet and dialog appear without movement", async ({ page }) => {
      for (const name of ["Sheet", "Dialog"]) {
        await demo(page, s, name);
        await page.getByRole("button", { name: new RegExp(`open ${name}`, "i") }).first().click();
        const d = page.getByRole("dialog");
        await expect(d).toBeVisible();
        const transform = await d.evaluate((el) => getComputedStyle(el).transform);
        expect(transform, `${name} should not be translated/scaled`).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
        await page.keyboard.press("Escape");
        await expect(d).toHaveCount(0);
      }
    });
  });

  test(`${s}: accordion and tabs demos animate without breaking aria`, async ({ page }) => {
    await demo(page, s, "Accordion");
    const trigger = page.getByRole("button", { expanded: false }).first();
    await trigger.click();
    await expect(page.getByRole("button", { expanded: true }).first()).toBeVisible();
    await demo(page, s, "Tabs");
    const tabs = page.getByRole("tab");
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "false");
  });
}
