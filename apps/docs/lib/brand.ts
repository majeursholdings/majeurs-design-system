import data from "./brand-data.json";
import { renderDoc } from "./registry";

type Swatch = { name: string; hex: string; role: string };
type Palette = { title: string; swatches: Swatch[] };
type SystemData = { title: string; palettes: Palette[]; pairings: [string, string][] };
const DATA = data as unknown as Record<string, SystemData>;

// ---------- colour maths (WCAG 2.x) ----------
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
const lum = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const textOn = (bg: string) => (contrast("#000000", bg) >= contrast("#ffffff", bg) ? "#000000" : "#ffffff");
const rgbLabel = (hex: string) => rgb(hex).join(", ");
// Plain RGB to CMYK conversion: a starting point for print. A printed proof decides the final values.
const cmykLabel = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => v / 255);
  const k = 1 - Math.max(r, g, b);
  if (k >= 1) return "0, 0, 0, 100";
  return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map((v) => Math.round(v * 100)).join(", ");
};
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- logo artwork per system ----------
// light = artwork for light backgrounds, dark = artwork for dark backgrounds. w/h = native size.
// clear = clear-space unit x as a fraction of the logo height. min = smallest allowed width (px). sizes = common widths.
type Family = { name: string; light: string; dark: string; w: number; h: number; clear: number; clearNote: string; min: number; sizes: { px: number; label: string }[] };
type Bg = { name: string; hex: string; use: "light" | "dark"; family?: number };
type Config = { families: Family[]; backgrounds: Bg[]; downloads: { label: string; file: string; kind: string }[]; demo: string };

const CONFIG: Record<string, Config> = {
  majeurs: {
    families: [{ name: "Majeurs logo", light: "/brand/majeurs/logo-black.svg", dark: "/brand/majeurs/logo-white.svg", w: 653, h: 101, clear: 1, clearNote: "x = the height of the logo", min: 90,
      sizes: [{ px: 90, label: "Smallest allowed" }, { px: 104, label: "Mobile header" }, { px: 130, label: "Desktop header" }, { px: 151, label: "Large desktop" }] }],
    backgrounds: [
      { name: "White", hex: "#ffffff", use: "light" }, { name: "Sand", hex: "#e2dddb", use: "light" },
      { name: "Black", hex: "#000000", use: "dark" }, { name: "Night", hex: "#16181b", use: "dark" }, { name: "Brown", hex: "#53390b", use: "dark" },
    ],
    downloads: [
      { label: "Logo, black (for light backgrounds)", file: "/brand/majeurs/logo-black.svg", kind: "SVG" },
      { label: "Logo, white (for dark backgrounds)", file: "/brand/majeurs/logo-white.svg", kind: "SVG" },
      { label: "Favicon 48 px", file: "/brand/majeurs/favicon-48.png", kind: "PNG" },
      { label: "Icon 200 px", file: "/brand/majeurs/icon-200.png", kind: "PNG" },
      { label: "Apple touch icon 180 px", file: "/brand/majeurs/apple-icon-180.png", kind: "PNG" },
    ],
    demo: "Button",
  },
  mande: {
    families: [{ name: "Mande logo", light: "/brand/mande/logo-black.svg", dark: "/brand/mande/logo-white.svg", w: 355, h: 84, clear: 0.5, clearNote: "x = half the height of the logo", min: 101,
      sizes: [{ px: 101, label: "Smallest allowed" }, { px: 120, label: "Sidebar and header" }, { px: 180, label: "Large" }, { px: 260, label: "Hero and print" }] }],
    backgrounds: [
      { name: "White", hex: "#ffffff", use: "light" }, { name: "Mist", hex: "#f0f4f2", use: "light" },
      { name: "Deep green", hex: "#0c4d2b", use: "dark" }, { name: "Mist dark", hex: "#1d2522", use: "dark" }, { name: "Ink", hex: "#171717", use: "dark" },
    ],
    downloads: [
      { label: "Logo, black lettering (for light backgrounds)", file: "/brand/mande/logo-black.svg", kind: "SVG" },
      { label: "Logo, white lettering (for dark backgrounds)", file: "/brand/mande/logo-white.svg", kind: "SVG" },
      { label: "Favicon (green and red marks)", file: "/brand/mande/favicon.svg", kind: "SVG" },
      { label: "Favicon, multi-size (.ico)", file: "/brand/mande/favicon.ico", kind: "ICO" },
      { label: "Favicon 84 px", file: "/brand/mande/favicon-84.png", kind: "PNG" },
      { label: "Shop favicon 16 px", file: "/brand/mande/shop-favicon-16.png", kind: "PNG" },
    ],
    demo: "Button",
  },
  internal: {
    families: [
      { name: "Shield mark", light: "/brand/internal/mark.svg", dark: "/brand/internal/mark-white.png", w: 150, h: 150, clear: 0.25, clearNote: "x = a quarter of the width of the mark", min: 24,
        sizes: [{ px: 24, label: "Smallest allowed" }, { px: 36, label: "Collapsed sidebar" }, { px: 64, label: "Login and splash" }, { px: 120, label: "Large" }] },
      { name: "Wordmark", light: "/brand/internal/wordmark-black.svg", dark: "/brand/internal/wordmark-white.svg", w: 653, h: 101, clear: 1, clearNote: "x = the height of the wordmark", min: 80,
        sizes: [{ px: 80, label: "Smallest allowed" }, { px: 104, label: "Sidebar header" }, { px: 150, label: "Large" }] },
    ],
    backgrounds: [
      { name: "Page", hex: "#faf9f8", use: "light" }, { name: "White", hex: "#ffffff", use: "light" },
      { name: "Dark page", hex: "#14110e", use: "dark" }, { name: "Dark card", hex: "#211d1a", use: "dark" },
    ],
    downloads: [
      { label: "Shield mark (colour, for light backgrounds)", file: "/brand/internal/mark.svg", kind: "SVG" },
      { label: "Shield mark, black", file: "/brand/internal/mark-black.png", kind: "PNG" },
      { label: "Shield mark, white (for dark backgrounds)", file: "/brand/internal/mark-white.png", kind: "PNG" },
      { label: "Wordmark, black", file: "/brand/internal/wordmark-black.svg", kind: "SVG" },
      { label: "Wordmark, white", file: "/brand/internal/wordmark-white.svg", kind: "SVG" },
      { label: "Favicon 32 px", file: "/brand/internal/favicon-32.png", kind: "PNG" },
    ],
    demo: "Button",
  },
};

// ---------- figures ----------
const logoImg = (src: string, w: number, alt: string, extra = "") => `<img src="${src}" alt="${esc(alt)}" width="${w}" ${extra}/>`;

function logoBackgrounds(system: string) {
  const c = CONFIG[system];
  const fam = c.families.map((f, fi) => {
    const tiles = c.backgrounds.map((b) => {
      const ratio = contrast(b.hex, b.use === "light" ? "#000000" : "#ffffff");
      const w = Math.min(220, f.w >= f.h * 3 ? 220 : 96);
      return `<figure class="bf-tile"><div class="bf-stage" style="background:${b.hex}">${logoImg(b.use === "light" ? f.light : f.dark, w, `${f.name} on ${b.name}`)}</div><figcaption><b>${esc(b.name)}</b> <code class="hex"><i class="chip" style="background:${b.hex}"></i>${b.hex}</code><br/><span class="bf-ok">✓ Use the ${b.use === "light" ? "black / colour" : "white"} logo</span> <span class="muted">(${ratio.toFixed(1)}:1)</span></figcaption></figure>`;
    }).join("");
    return `<h4>${esc(f.name)}</h4><div class="bf-grid">${tiles}</div>`;
  }).join("");
  return `<div class="bf">${fam}</div>`;
}

function clearSpace(system: string) {
  return `<div class="bf">${CONFIG[system].families.map((f) => {
    const W = f.w >= f.h * 3 ? 360 : 150; const s = W / f.w; const H = f.h * s; const x = f.clear * (f.clearNote.includes("width") ? W : H);
    const outerW = W + 2 * x, outerH = H + 2 * x;
    const sq = (px: number, py: number) => `<rect x="${px}" y="${py}" width="${x}" height="${x}" fill="rgba(37,99,235,.12)" stroke="#2563eb" stroke-width="1"/><text x="${px + x / 2}" y="${py + x / 2 + 4}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${Math.max(11, Math.min(15, x * 0.55))}" font-weight="700" fill="#1d4ed8">x</text>`;
    return `<figure class="bf-clear"><svg viewBox="0 0 ${outerW + 2} ${outerH + 2}" width="${Math.min(outerW + 2, 520)}" role="img" aria-label="Clear space around the ${esc(f.name)}: ${esc(f.clearNote)}"><rect x="1" y="1" width="${outerW}" height="${outerH}" fill="#fff" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 4"/>${sq(1, 1)}${sq(1 + outerW - x, 1)}${sq(1, 1 + outerH - x)}${sq(1 + outerW - x, 1 + outerH - x)}<rect x="${1 + x}" y="${1 + x}" width="${W}" height="${H}" fill="none" stroke="#9ca3af" stroke-width=".8"/><image href="${f.light}" x="${1 + x}" y="${1 + x}" width="${W}" height="${H}"/></svg><figcaption><b>${esc(f.name)}.</b> Keep this space free on all four sides: ${esc(f.clearNote)}. Nothing else (text, edges of the page, other logos, photos) enters the dashed area.</figcaption></figure>`;
  }).join("")}</div>`;
}

function logoSizes(system: string) {
  return `<div class="bf">${CONFIG[system].families.map((f) => {
    const items = f.sizes.map((s) => `<div class="bf-size"><div class="bf-size-art">${logoImg(f.light, s.px, `${f.name} at ${s.px} pixels wide`)}</div><span><b>${s.px} px</b> wide<br/>${esc(s.label)}</span></div>`).join("");
    return `<figure class="bf-sizes"><div class="bf-size-row">${items}</div><figcaption><b>${esc(f.name)}.</b> Never smaller than ${f.min} px wide on screen (shown here at actual size on a standard screen).</figcaption></figure>`;
  }).join("")}</div>`;
}

function partnerLockup(system: string) {
  const c = CONFIG[system]; const f = c.families[system === "internal" ? 1 : 0];
  const w = 120;
  const dark = system === "majeurs" ? "#000" : system === "mande" ? "#0c4d2b" : "#14110e";
  const accent = system === "majeurs" ? "#b2902f" : system === "mande" ? "#08783e" : "#6e4022";
  const logo = (src = f.light, ww = w) => `<img src="${src}" alt="" width="${ww}"/>`;
  const pn = (color = "#000", size = 17) => `<span class="bf-partner" style="color:${color};font-size:${size}px">PARTNER</span>`;
  const sep = (color = "#000", h = 36) => `<span class="bf-sep" style="background:${color};height:${h}px"></span>`;
  const row = (inner: string, gap = 22) => `<div class="bf-lock" style="gap:${gap}px">${inner}</div>`;
  const ok = (label: string, stage: string, inner: string) => `<figure class="bf-tile"><div class="bf-stage" style="${stage}">${inner}</div><figcaption><span class="bf-ok">Do.</span> ${esc(label)}</figcaption></figure>`;
  const bad = (label: string, inner: string) => `<figure class="bf-tile bf-bad"><div class="bf-stage" style="background:#fff">${inner}</div><figcaption><span class="bf-x">✕</span> ${esc(label)}</figcaption></figure>`;
  const tiles = [
    ok("Ours first, a thin divider, then the partner. Equal visual height.", "background:#fff", row(`${logo()}${sep()}${pn()}`)),
    ok("On dark grounds both logos switch to white.", `background:${dark}`, row(`${logo(f.dark)}${sep("#fff")}${pn("#fff")}`)),
    bad("Don't make one logo much bigger than the other", row(`${logo(f.light, 70)}${sep("#000", 44)}${pn("#000", 30)}`, 16)),
    bad("Don't crowd them: no gap and no divider", row(`${logo()}${pn()}`, 4)),
    bad("Don't box, ring or frame the pair", `<div style="border:2px solid #000;border-radius:8px;padding:12px 16px">${row(`${logo(f.light, 90)}${sep("#000", 30)}${pn("#000", 15)}`, 14)}</div>`),
    bad("Don't put the partner first or swap the order", row(`${pn()}${sep()}${logo()}`)),
    bad("Don't recolour the partner logo in our colours", row(`${logo()}${sep()}${pn(accent)}`)),
  ].join("");
  return `<div class="bf"><div class="bf-grid">${tiles}</div></div>`;
}

function logoMisuse(system: string) {
  const c = CONFIG[system]; const f = c.families[system === "internal" ? 1 : 0];
  const w = f.w >= f.h * 3 ? 170 : 80;
  const busy = "repeating-linear-gradient(45deg,#d9a441 0 10px,#2b6cb0 10px 20px,#e8e1d5 20px 30px),radial-gradient(circle at 30% 30%,#fff3 0 30%,transparent 31%)";
  const tile = (label: string, stage: string, inner: string) => `<figure class="bf-tile bf-bad"><div class="bf-stage" style="${stage}">${inner}</div><figcaption><span class="bf-x">✕</span> ${esc(label)}</figcaption></figure>`;
  const img = (style: string, src = f.light, ww = w) => `<img src="${src}" alt="" width="${ww}" style="${style}"/>`;
  const tiles = [
    tile("Don't stretch or squash it", "background:#fff", img("transform:scale(1.35,.6)")),
    tile("Don't change its colours", "background:#fff", img("filter:invert(27%) sepia(95%) saturate(4000%) hue-rotate(250deg)")),
    tile("Don't rotate or tilt it", "background:#fff", img("transform:rotate(-16deg)")),
    tile("Don't add shadows, glows or effects", "background:#fff", img("filter:drop-shadow(5px 6px 3px rgba(0,0,0,.55)) drop-shadow(0 0 8px #f59e0b)")),
    tile("Don't put it on a dark colour in black", "background:#3d3a38", img("")),
    tile("Don't put it on a busy photo or pattern", `background:${busy}`, img("")),
    tile("Don't retype it in another font", "background:#fff", `<span class="bf-fake" style="font-size:${Math.round(w / 6.2)}px">${esc(system === "mande" ? "MANDE" : "MAJEURS")}</span>`),
    tile("Don't put a border, ring or frame around it", "background:#fff", `<div style="border:3px solid #000;border-radius:50%;padding:18px 14px">${img("", f.light, w - 70)}</div>`),
    tile("Don't put it in a circle or badge", "background:#fff", `<div style="width:120px;height:120px;border-radius:50%;background:#e2dddb;display:flex;align-items:center;justify-content:center">${img("", f.light, 84)}</div>`),
    tile("Don't crop it or crowd it", "background:#fff;overflow:hidden;position:relative", `<div style="position:absolute;left:-14%;top:50%;transform:translateY(-50%)">${img("", f.light, w + 60)}</div>`),
  ].join("");
  return `<div class="bf"><div class="bf-grid bf-grid-4">${tiles}</div></div>`;
}

function palette(system: string) {
  return `<div class="bf">${DATA[system].palettes.map((p) => `<h4>${esc(p.title)}</h4><div class="bf-swatches">${p.swatches.map((s) => `<figure class="bf-swwrap"><div class="bf-sw" style="background:${s.hex};color:${textOn(s.hex)}"><b>${esc(s.name)}</b><span>HEX ${s.hex.toUpperCase()}</span><span>RGB ${rgbLabel(s.hex)}</span><span>CMYK ${cmykLabel(s.hex)}</span></div><figcaption>${esc(s.role)}</figcaption></figure>`).join("")}</div>`).join("")}</div>`;
}

function pairings(system: string) {
  const all = DATA[system].palettes.flatMap((p) => p.swatches);
  const get = (n: string) => (n === "White" && !all.find((s) => s.name === "White") ? "#ffffff" : all.find((s) => s.name === n)!.hex);
  const tiles = DATA[system].pairings.map(([fg, bg]) => {
    const r = contrast(get(fg), get(bg));
    const verdict = r >= 7 ? ["AAA", "bf-pass", "Passes for all text"] : r >= 4.5 ? ["AA", "bf-pass", "Passes for body text"] : r >= 3 ? ["Large only", "bf-warn", "Large text (24 px, or 19 px bold), field edges and icons only"] : ["Fails", "bf-fail", "Do not use for text"];
    return `<figure class="bf-pair"><div class="bf-pair-art" style="background:${get(bg)};color:${get(fg)}"><span class="bf-aa">Aa</span><span>${esc(fg)} on ${esc(bg)}</span></div><figcaption><b class="${verdict[1]}">${verdict[0]}</b> ${r.toFixed(1)}:1<br/><span class="muted">${verdict[2]}</span></figcaption></figure>`;
  }).join("");
  return `<div class="bf"><div class="bf-grid bf-grid-4">${tiles}</div></div>`;
}

function downloads(system: string) {
  return `<div class="bf"><ul class="bf-dl">${CONFIG[system].downloads.map((d) => `<li><a href="${d.file}" download><span class="bf-dl-thumb"><img src="${d.file}" alt="" height="32"/></span><span><b>${esc(d.label)}</b><br/><span class="muted">${d.kind}</span></span></a></li>`).join("")}</ul></div>`;
}

function inUse(system: string) {
  return `<div class="bf"><iframe class="frame bf-frame" src="/demo/${system}/${CONFIG[system].demo}" title="Buttons as they appear in the product" loading="lazy"></iframe></div>`;
}

const FIGURES: Record<string, (s: string) => string> = {
  palette, pairings, downloads, "in-use": inUse,
  "logo-backgrounds": logoBackgrounds, "logo-clearspace": clearSpace, "logo-sizes": logoSizes, "logo-misuse": logoMisuse, "partner-lockup": partnerLockup,
};

// Renders a brand guide: markdown with <!-- figure:name --> placeholders that become diagrams.
export function renderBrandDoc(md: string, system: string): string {
  const html = renderDoc(md);
  return html.replace(/<!--\s*figure:([\w-]+)\s*-->/g, (_m, name: string) => (FIGURES[name] ? FIGURES[name](system) : `<!-- unknown figure ${name} -->`));
}
