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

// ---- brand guides ----
const GUIDE_FACTS: Record<string, { h1: string; mustHave: string[] }> = {
  majeurs: { h1: "Majeurs brand guide", mustHave: ["Nordique Pro", "#b2902f", "Don't"] },
  mande: { h1: "Mande brand guide", mustHave: ["Inter", "#08783e", "Don't"] },
  internal: { h1: "Internal tool brand guide", mustHave: ["Helvetica Now", "#6e4022", "Don't"] },
};
for (const s of SYSTEMS) {
  test(`${s.id}: brand guide has dos and don'ts and mentions only this system`, async ({ page }) => {
    await page.goto(`/${s.id}/brand`);
    const f = GUIDE_FACTS[s.id];
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(f.h1);
    for (const t of f.mustHave) await expect(page.locator(".doc")).toContainText(t, { ignoreCase: true });
    await expect(page.locator(".doc table").filter({ hasText: "Do" }).filter({ hasText: "Don't" }).first()).toBeVisible();
    expect(await page.locator(".doc table").filter({ hasText: "Don't" }).count()).toBeGreaterThanOrEqual(5);
    await expect(page.locator(".doc")).toContainText("We build for scale.");
    // sidebar: Brand guide is current, header bar with other systems is absent
    await expect(page.locator("aside.side nav a[aria-current=page]")).toHaveText("Brand guide");
    await expect(page.locator("header.top")).toHaveCount(0);
    const text = (await page.locator("main").innerText()) + (await page.locator("aside.side").innerText());
    // "Majeurs" is also the company name, so isolation is checked on names and values that belong to one system only
    const markers: Record<string, string[]> = { majeurs: ["Nordique Pro", "mjs-", "#b2902f"], mande: ["Mande", "mjm-", "#08783e"], internal: ["Internal tool", "mji-", "#6e4022"] };
    for (const other of SYSTEMS.filter((o) => o.id !== s.id)) for (const m of markers[other.id]) expect(text, `${s.id} guide contains ${m}`).not.toContain(m);
  });
}

test("combined brand guide links to all three guides and compares them", async ({ page }) => {
  await page.goto("/brand");
  for (const s of SYSTEMS) await expect(page.locator(`a[href="/${s.id}/brand"]`).first()).toBeVisible();
  await expect(page.locator(".doc")).toContainText("Choosing the right brand");
  await expect(page.locator(".doc")).toContainText("Known gaps");
  await page.locator('a[href="/mande/brand"]').first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mande brand guide");
});

// The guides are written for designers: no developer vocabulary outside the final "For developers" pointer.
const DEV_TERMS = ["npx ", "npm ", "token", "CSS", "prefix", "mjs-", "mjm-", "mji-", "<Logo", "props", "variant=", "component"];
for (const path of ["/majeurs/brand", "/mande/brand", "/internal/brand", "/brand"]) {
  test(`${path}: written for designers, not developers`, async ({ page }) => {
    await page.goto(path);
    const html = await page.locator(".doc").innerHTML();
    const text = await page.locator(".doc").innerText();
    // drop the "For developers" section and the figures' own markup
    const body = text.split(/\n\s*(?:\d+\.\s*)?For developers/)[0];
    for (const t of DEV_TERMS) expect(body, `${path} mentions "${t}"`).not.toContain(t);
    expect(html).not.toContain("<Logo");
  });
}

for (const s of SYSTEMS) {
  test(`${s.id}: brand guide shows real logo artwork, clear space, sizes, misuse and colour figures`, async ({ page }) => {
    await page.goto(`/${s.id}/brand`);
    // every image in a figure actually loads
    await page.waitForLoadState("networkidle");
    const broken = await page.locator(".doc img").evaluateAll((imgs) => (imgs as HTMLImageElement[]).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src")));
    expect(broken, "broken images").toEqual([]);
    expect(await page.locator(".bf-tile:not(.bf-bad)").count()).toBeGreaterThanOrEqual(4); // approved backgrounds
    await expect(page.locator(".bf-clear svg").first()).toBeVisible(); // clear-space diagram
    expect(await page.locator(".bf-size").count()).toBeGreaterThanOrEqual(3); // sizes at actual size
    expect(await page.locator(".bf-bad").count()).toBe(15); // 10 logo misuse + 5 partner lockup examples
    expect(await page.locator(".bf-swwrap").count()).toBeGreaterThanOrEqual(10); // palette swatches
    await expect(page.locator(".bf-sw").first()).toContainText(/HEX #[0-9A-F]{6}/);
    await expect(page.locator(".bf-sw").first()).toContainText(/RGB \d+, \d+, \d+/);
    expect(await page.locator(".bf-pair").count()).toBeGreaterThanOrEqual(8); // computed contrast pairings
    await expect(page.locator(".bf-pair figcaption").first()).toContainText(/\d+\.\d:1/);
    // downloadable logo files
    const links = await page.locator(".bf-dl a").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")));
    expect(links.length).toBeGreaterThanOrEqual(5);
    for (const href of links) expect((await page.request.get(href!)).status(), href!).toBe(200);
    // buttons in use, live
    await expect(page.locator("iframe.bf-frame")).toHaveAttribute("src", new RegExp(`/demo/${s.id}/`));
    // no font files among brand downloads
    for (const href of links) expect(href).not.toMatch(/\.(woff2?|otf|ttf)$/i);
  });
}

test("computed contrast matches known WCAG values", async ({ page }) => {
  await page.goto("/majeurs/brand");
  const row = (label: string) => page.locator(".bf-pair", { hasText: label }).first().locator("figcaption");
  await expect(row("Black on White")).toContainText("21.0:1");
  await expect(row("White on WhatsApp green")).toContainText("Fails");
});

test("logo SVGs are served and contain no fonts", async ({ request }) => {
  for (const f of ["majeurs/logo-black.svg", "majeurs/logo-white.svg", "mande/logo-black.svg", "mande/logo-white.svg", "internal/mark.svg", "internal/wordmark-black.svg"]) {
    const r = await request.get(`/brand/${f}`);
    expect(r.status(), f).toBe(200);
    const body = await r.text();
    expect(body).toContain("<svg");
    expect(body).not.toMatch(/@font-face|font-family/);
  }
});
