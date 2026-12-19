#!/usr/bin/env node
// majeurs-ds: zero-dependency installer for the Majeurs design systems.
//   majeurs-ds list [system]
//   majeurs-ds init <system>                      tokens css, fonts, favicons
//   majeurs-ds add <system> <Component...>        component files (+ registry dependencies)
//   majeurs-ds add <system> --all
// Options: --dir <path>   install root (default: src/design-system or design-system)
//          --registry <url|path>   default $MAJEURS_DS_REGISTRY or https://docs.majeursholdings.com/r
//          --overwrite
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const argv = process.argv.slice(2);
const flags = {}; const pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--all" || a === "--overwrite" || a === "--help" || a === "-h") flags[a.replace(/^-+/, "")] = true;
  else if (a === "--dir" || a === "--registry") flags[a.slice(2)] = argv[++i];
  else pos.push(a);
}
const [cmd, system, ...names] = pos;
const registry = (flags.registry || process.env.MAJEURS_DS_REGISTRY || "https://docs.majeursholdings.com/r").replace(/\/$/, "");
const SYSTEMS = ["majeurs", "mande", "internal"];

const die = (m) => { console.error(`\n  ${m}\n`); process.exit(1); };
const isUrl = /^https?:\/\//.test(registry);
async function get(path, binary = false) {
  if (!isUrl) {
    const p = join(resolve(registry), path);
    if (!existsSync(p)) die(`Not found: ${p}`);
    const buf = await readFile(p);
    return binary ? buf : JSON.parse(buf.toString("utf8"));
  }
  let res;
  try { res = await fetch(`${registry}/${path}`); } catch { die(`Cannot reach ${registry}. Check your connection, or pass --registry <url|path> (for a local checkout: npm run dev, then --registry http://localhost:3000/r).`); }
  if (!res.ok) die(`${res.status} for ${registry}/${path}`);
  return binary ? Buffer.from(await res.arrayBuffer()) : res.json();
}
const root = resolve(flags.dir || (existsSync("src") ? "src/design-system" : "design-system"));
async function write(file, data) {
  if (existsSync(file) && !flags.overwrite) { console.log(`  skip   ${file} (exists, use --overwrite)`); return false; }
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, data);
  console.log(`  write  ${file}`);
  return true;
}

if (!cmd || flags.help || cmd === "help") {
  console.log(`
  majeurs-ds list [system]
  majeurs-ds init <majeurs|mande|internal>
  majeurs-ds add <system> <Component...> | --all
  options: --dir <path>  --registry <url|path>  --overwrite
`);
  process.exit(0);
}

if (cmd === "list") {
  if (!system) { const i = await get("index.json"); i.systems.forEach((s) => console.log(`  ${s.id.padEnd(9)} ${s.title} (${s.surface}), ${s.count} components`)); process.exit(0); }
  if (!SYSTEMS.includes(system)) die(`Unknown system "${system}". Use: ${SYSTEMS.join(", ")}`);
  const i = await get(`${system}/index.json`);
  const groups = {};
  i.components.forEach((c) => (groups[c.group] ??= []).push(c));
  for (const [g, cs] of Object.entries(groups)) { console.log(`\n  ${g}`); cs.forEach((c) => console.log(`    ${c.name.padEnd(26)} ${c.description}`)); }
  console.log(); process.exit(0);
}

if (!SYSTEMS.includes(system)) die(`Unknown system "${system}". Use: ${SYSTEMS.join(", ")}`);

if (cmd === "init") {
  const init = await get(`${system}/_init.json`);
  const base = join(root, system);
  for (const f of init.files) await write(join(base, f.to), await get(`${system}/${f.from}`, true));
  if (init.fontsHosted === false && init.fontFiles?.length) {
    console.log(`
  Fonts: this registry does not host the licensed font files. Add your own licensed copies of these files to ${rel(join(base, "fonts"))}:
${init.fontFiles.map((f) => "    " + f).join("\n")}
  then also import ${rel(base)}/tokens/${system}-fonts.css after the tokens css. Until then the system falls back to Helvetica/Arial.`);
  }
  console.log(`
  Done. Next:
   1. Import the tokens once, in your root layout:    import "${rel(base)}/tokens/${system}.css";
   2. Set the theme on <html> or any wrapper:         <html data-theme="${init.theme}">
   3. Add components:                                 npx majeurs-ds add ${system} Button Input
   ${system === "mande" ? "" : init.fontsHosted === false ? "Fonts: see the note above, they are not included." : `Fonts (licensed; keep them private) live in ${rel(base)}/fonts.`}${system === "mande" ? "\n   Mande uses Inter: load it with next/font/google or a <link>." : ""}
`);
  process.exit(0);
}

if (cmd === "add") {
  const index = await get(`${system}/index.json`);
  const known = new Map(index.components.map((c) => [c.name, c]));
  let want = flags.all ? [...known.keys()] : names;
  if (!want.length) die(`Name at least one component, or use --all. Try: majeurs-ds list ${system}`);
  const bad = want.filter((n) => !known.has(n));
  if (bad.length) die(`Unknown component(s) for ${system}: ${bad.join(", ")}. Try: majeurs-ds list ${system}`);
  const queue = [...want]; const done = new Set(); const npmDeps = new Set();
  const base = join(root, system);
  while (queue.length) {
    const n = queue.shift(); if (done.has(n)) continue; done.add(n);
    const item = await get(`${system}/${n}.json`);
    console.log(`\n  ${n}${item.registryDependencies.length ? `  (needs ${item.registryDependencies.join(", ")})` : ""}`);
    for (const f of item.files) await write(join(base, f.path), f.content);
    (item.dependencies || []).forEach((d) => npmDeps.add(d));
    item.registryDependencies.forEach((d) => queue.push(d));
  }
  if (npmDeps.size) console.log(`\n  npm packages needed: npm install ${[...npmDeps].join(" ")}`);
  console.log(`\n  Installed ${done.size} component(s) into ${rel(base)}. Import from "${rel(base)}/components/<Name>/<Name>".\n`);
  process.exit(0);
}
die(`Unknown command "${cmd}". Run majeurs-ds help`);
function rel(p) { return p.replace(process.cwd() + "/", "./"); }
