// Builds the installable registry into apps/docs/public/r/
//   r/index.json                       list of systems
//   r/<system>/index.json              list of components (+ group, description, deps)
//   r/<system>/<Name>.json             one component: files with content, registryDependencies, styles
//   r/<system>/_init.json              tokens css, fonts, favicons (urls), install notes
//   r/<system>/_assets/...             binary assets copied for `init`
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, cpSync, rmSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Public builds (Vercel, PUBLIC_BUILD=1) never ship the licensed font files, neither in /fonts nor in the registry.
const publicBuild = !!process.env.VERCEL || process.env.PUBLIC_BUILD === "1";
const out = join(root, "apps/docs/public/r");
const SYSTEMS = {
  majeurs: { title: "Majeurs", surface: "Customer site", theme: "majeurs", fonts: /^(helvetica-neue|nordique)/i, favicons: /^majeurs-/ },
  mande: { title: "Mande", surface: "Customer platform", theme: "mande", fonts: /^$/, favicons: /^mande-/ },
  internal: { title: "Internal tool", surface: "Sales and production workflow", theme: "internal", fonts: /^HelveticaNow/i, favicons: /^internal-/ },
};

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const rd = (p) => readFileSync(p, "utf8");
// Font file names come from the folder when it exists, otherwise from the committed manifest, so a build without the licensed files still works.
const fontsDir = join(root, "packages/tokens/fonts");
const manifestPath = join(root, "packages/tokens/fonts-manifest.json");
if (existsSync(fontsDir)) writeFileSync(manifestPath, JSON.stringify(readdirSync(fontsDir).sort(), null, 2) + "\n");
const allFontNames = existsSync(manifestPath) ? JSON.parse(rd(manifestPath)) : [];
const systemsIndex = [];

for (const [id, sys] of Object.entries(SYSTEMS)) {
  const pkg = join(root, "packages", id, "src");
  const compDir = join(pkg, "components");
  if (!existsSync(compDir)) { console.warn(`skip ${id}: no components yet`); continue; }
  const dir = join(out, id);
  mkdirSync(dir, { recursive: true });
  const items = [];
  for (const name of readdirSync(compDir).sort()) {
    const base = join(compDir, name);
    if (!statSync(base).isDirectory() || !existsSync(join(base, "meta.json"))) continue;
    const meta = JSON.parse(rd(join(base, "meta.json")));
    const files = meta.files.map((f) => ({ path: `components/${name}/${f}`, content: rd(join(base, f)) }));
    const styles = (meta.styles ?? []).map((f) => ({ path: `styles/${f}`, content: rd(join(pkg, "styles", f)) }));
    const lib = (meta.lib ?? []).map((f) => ({ path: `lib/${f}`, content: rd(join(pkg, "lib", f)) }));
    const item = {
      name, system: id, group: meta.group, description: meta.description,
      registryDependencies: meta.registryDependencies ?? [], dependencies: meta.dependencies ?? [], usage: meta.usage ?? "",
      files: [...files, ...styles, ...lib],
    };
    writeFileSync(join(dir, `${name}.json`), JSON.stringify(item, null, 1));
    items.push({ name, group: item.group, description: item.description, registryDependencies: item.registryDependencies, usage: item.usage });
  }
  // init bundle
  const tok = join(root, "packages/tokens");
  const assets = join(dir, "_assets");
  mkdirSync(join(assets, "fonts"), { recursive: true });
  mkdirSync(join(assets, "favicons"), { recursive: true });
  const initFiles = [];
  cpSync(join(tok, "css", `${id}.css`), join(assets, `${id}.css`));
  initFiles.push({ from: `_assets/${id}.css`, to: `tokens/${id}.css` });
  const fontFiles = allFontNames.filter((f) => sys.fonts.test(f));
  if (publicBuild) rmSync(join(assets, "fonts"), { recursive: true, force: true });
  else for (const f of fontFiles) {  // private build only: the folder must exist
    cpSync(join(tok, "fonts", f), join(assets, "fonts", f)); initFiles.push({ from: `_assets/fonts/${f}`, to: `fonts/${f}` }); }
  if (fontFiles.length) { cpSync(join(tok, "css", `${id}-fonts.css`), join(assets, `${id}-fonts.css`)); initFiles.push({ from: `_assets/${id}-fonts.css`, to: `tokens/${id}-fonts.css` }); }
  for (const f of readdirSync(join(tok, "assets/favicons"))) if (sys.favicons.test(f)) { cpSync(join(tok, "assets/favicons", f), join(assets, "favicons", f)); initFiles.push({ from: `_assets/favicons/${f}`, to: `favicons/${f}` }); }
  const allCss = join(pkg, "styles", "all.css");
  writeFileSync(join(dir, "_init.json"), JSON.stringify({ system: id, theme: sys.theme, files: initFiles, hasAllCss: existsSync(allCss), fontsHosted: !publicBuild, fontFiles }, null, 1));
  writeFileSync(join(dir, "index.json"), JSON.stringify({ system: id, title: sys.title, surface: sys.surface, theme: sys.theme, components: items }, null, 1));
  systemsIndex.push({ id, title: sys.title, surface: sys.surface, count: items.length });
  console.log(`${id}: ${items.length} components`);
}
writeFileSync(join(out, "index.json"), JSON.stringify({ version: "1.0.0", systems: systemsIndex }, null, 1));

// Assets for the docs site itself (legacy previews + font urls)
const pub = join(root, "apps/docs/public");
const ds = join(pub, "ds");
rmSync(ds, { recursive: true, force: true });
mkdirSync(ds, { recursive: true });
rmSync(join(pub, "fonts"), { recursive: true, force: true });
if (!publicBuild) cpSync(fontsDir, join(pub, "fonts"), { recursive: true });
let legacy = "";
for (const id of ["majeurs", "mande", "internal"]) {
  let css = rd(join(root, "packages/tokens/css", `${id}.css`));
  css = css.replace(/@font-face\{[^}]*\}/g, (m) => (id === "majeurs" ? m.replace("../fonts/", "/fonts/") : m.replace("../fonts/", "/fonts/")));
  if (id !== "majeurs") css = css.replace(":root, [data-theme", "[data-theme");
  legacy += css + "\n";
}
// legacy previews use these semantic names for every theme; brand vars exist only where defined
writeFileSync(join(ds, "legacy-tokens.css"), legacy);

// Reference previews, bundled into the server route so it never reads public/ at runtime (Vercel functions do not ship it).
const previews = {};
const pdir = join(pub, "legacy/previews");
for (const n of readdirSync(pdir)) { const f = join(pdir, n, "preview.html"); if (existsSync(f)) previews[n] = rd(f); }
writeFileSync(join(root, "apps/docs/lib/previews.generated.json"), JSON.stringify(previews));
console.log(publicBuild ? "public build: fonts excluded" : "private build: fonts included");
