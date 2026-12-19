// Fails if a public build contains licensed font files or @font-face rules for them.
// The *-fonts.css templates are allowed: they only reference font files, which are not shipped.
// Runs after `next build` when VERCEL or PUBLIC_BUILD=1 is set (or with --force).
import { readdirSync, statSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const enforce = !!process.env.VERCEL || process.env.PUBLIC_BUILD === "1" || process.argv.includes("--force");
if (!enforce) { console.log("check-no-fonts: private build, skipped"); process.exit(0); }

const FONT_FILE = /\.(woff2?|ttf|otf|eot)$/i;
const FACE = /@font-face\s*\{[^}]*url\(/i;
const bad = [];
function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) { if (e.name === "node_modules" || e.name === "cache") continue; walk(p); continue; }
    if (FONT_FILE.test(e.name)) bad.push(`font file: ${p}`);
    else if (/\.(css)$/i.test(e.name) && !/-fonts\.css$/i.test(e.name) && FACE.test(readFileSync(p, "utf8"))) bad.push(`@font-face with url: ${p}`);
  }
}
for (const d of ["apps/docs/public", "apps/docs/.next/static", "apps/docs/.next/server"]) { try { statSync(join(root, d)); walk(join(root, d)); } catch {} }
if (bad.length) { console.error("check-no-fonts FAILED. The public build would expose licensed fonts:\n  " + bad.join("\n  ")); process.exit(1); }
console.log("check-no-fonts: OK, no font files or font-face rules in the public build");
