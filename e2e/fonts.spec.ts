import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// The licensed fonts (Helvetica Neue, Helvetica Now, Nordique Pro) must never be downloadable from a public deployment.
// Runs against the public build: PUBLIC_BUILD=1 npx playwright test e2e/fonts.spec.ts  (Vercel sets VERCEL, which does the same).
test.skip(process.env.PUBLIC_BUILD !== "1", "only meaningful on a public build");

// names only: the font files themselves are never in the repo (see NOTICE.md)
const fontFiles: string[] = JSON.parse(readFileSync(join(__dirname, "../packages/tokens/fonts-manifest.json"), "utf8"));

test("every font file in the repo returns 404 from /fonts", async ({ request }) => {
  expect(fontFiles.length).toBeGreaterThan(5);
  for (const f of fontFiles) expect((await request.get(`/fonts/${f}`)).status(), `/fonts/${f}`).toBe(404);
});

test("the registry hosts no font files and no font urls in any component", async ({ request }) => {
  for (const s of ["majeurs", "mande", "internal"]) {
    for (const f of fontFiles) expect((await request.get(`/r/${s}/_assets/fonts/${f}`)).status(), `${s}/${f}`).toBe(404);
    const init = await (await request.get(`/r/${s}/_init.json`)).json();
    expect(init.fontsHosted).toBe(false);
    expect(init.files.filter((x: { to: string }) => /\.(woff2?|ttf|otf)$/i.test(x.to))).toEqual([]);
  }
});

test("served css never declares @font-face for the licensed fonts", async ({ page, request }) => {
  const sheets: string[] = [];
  page.on("response", async (r) => { if (r.url().endsWith(".css") || r.headers()["content-type"]?.includes("text/css")) sheets.push(await r.text().catch(() => "")); });
  for (const path of ["/", "/majeurs/Button", "/mande/Button", "/internal/Button", "/demo/majeurs/Button", "/preview/Button?system=majeurs"]) await page.goto(path);
  expect(sheets.length).toBeGreaterThan(2);
  for (const css of sheets) expect(css).not.toMatch(/@font-face\s*\{[^}]*url\(/i);
  for (const f of fontFiles) expect(sheets.join("\n")).not.toContain(f);
  void request;
});

test("components still render with the fallback font", async ({ page }) => {
  await page.goto("/demo/majeurs/Button");
  const family = await page.locator("button").first().evaluate((el) => getComputedStyle(el).fontFamily);
  expect(family).toMatch(/Helvetica|Arial|sans-serif/i);
  await expect(page.locator("button").first()).toBeVisible();
});

test("the CLI tells the user to supply the fonts themselves", async () => {
  const { execFileSync } = await import("node:child_process");
  const { mkdtempSync, writeFileSync, mkdirSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const d = mkdtempSync(join(tmpdir(), "mds-fonts-"));
  mkdirSync(join(d, "src"));
  writeFileSync(join(d, "package.json"), "{}");
  const out = execFileSync("node", [join(__dirname, "../packages/cli/bin/majeurs-ds.mjs"), "init", "majeurs", "--registry", "http://localhost:3100/r"], { cwd: d }).toString();
  expect(out).toMatch(/does not host the licensed font files/);
  expect(out).toContain("nordique-pro-regular.woff");
});
