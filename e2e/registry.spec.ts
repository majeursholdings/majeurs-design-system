import { test, expect } from "@playwright/test";

type Item = { name: string; group: string; description: string; registryDependencies: string[] };
const SYSTEMS = ["majeurs", "mande", "internal"] as const;

test("registry index lists the three systems", async ({ request }) => {
  const idx = await (await request.get("/r/index.json")).json();
  expect(idx.version).toBe("1.0.0");
  expect(idx.systems.map((s: { id: string }) => s.id)).toEqual([...SYSTEMS]);
});

for (const id of SYSTEMS) {
  test(`${id}: every component resolves, has files, and keeps to its own system`, async ({ request }) => {
    const index = await (await request.get(`/r/${id}/index.json`)).json();
    const items: Item[] = index.components;
    expect(items.length).toBeGreaterThanOrEqual(30);
    const names = new Set(items.map((i) => i.name));
    const other = SYSTEMS.filter((s) => s !== id);

    for (const it of items) {
      expect(it.description, `${it.name} description`).toBeTruthy();
      for (const dep of it.registryDependencies) expect(names.has(dep), `${it.name} depends on unknown ${dep}`).toBe(true);
      const res = await request.get(`/r/${id}/${it.name}.json`);
      expect(res.status(), it.name).toBe(200);
      const c = await res.json();
      expect(c.system).toBe(id);
      expect(c.files.some((f: { path: string }) => f.path === `components/${it.name}/${it.name}.tsx`), `${it.name} tsx`).toBe(true);
      for (const f of c.files as { path: string; content: string }[]) {
        expect(f.content.length, f.path).toBeGreaterThan(0);
        for (const o of other) expect(f.content, `${f.path} mentions ${o} package`).not.toMatch(new RegExp(`@majeurs/${o}\\b|design-system/${o}`));
      }
    }
  });

  test(`${id}: init bundle has tokens css and favicons`, async ({ request }) => {
    const init = await (await request.get(`/r/${id}/_init.json`)).json();
    expect(init.files.some((f: { to: string }) => f.to === `tokens/${id}.css`)).toBe(true);
    expect(init.files.some((f: { to: string }) => f.to.startsWith("favicons/"))).toBe(true);
    for (const f of init.files as { from: string }[]) expect((await request.get(`/r/${id}/${f.from}`)).status(), f.from).toBe(200);
  });
}

test("fonts: Majeurs and Internal ship their own, Mande ships none", async ({ request }) => {
  test.skip(process.env.PUBLIC_BUILD === "1", "public builds host no fonts, see fonts.spec.ts");
  const fonts = async (id: string) => (await (await request.get(`/r/${id}/_init.json`)).json()).files.filter((f: { to: string }) => f.to.startsWith("fonts/")).map((f: { to: string }) => f.to);
  expect((await fonts("majeurs")).some((f: string) => /helvetica-neue|nordique/i.test(f))).toBe(true);
  expect((await fonts("internal")).every((f: string) => /HelveticaNow/.test(f)) && (await fonts("internal")).length > 0).toBe(true);
  expect(await fonts("mande")).toEqual([]);
});
