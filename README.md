# Majeurs Design System v1.0

**We build for scale.**

Three design systems in one repo. Each is self-contained: its own tokens, fonts, favicons and components. Install only the pieces an app needs.

| System | Surface | Look | Document |
| --- | --- | --- | --- |
| `majeurs` | Customer site (majeurs-frontend) | Square, uppercase buttons. Black, white, sand, gold. Helvetica Neue + Nordique Pro | [docs/majeurs.md](docs/majeurs.md) |
| `mande` | Customer platform (mande-frontend, mande-shop) | 8px rounded buttons. Green primary, red secondary. Inter | [docs/mande.md](docs/mande.md) |
| `internal` | Internal tool (Sales-Production-Workflow-Tool) | 6px rounded, bold buttons. Warm brown, dark mode. Helvetica Now | [docs/internal.md](docs/internal.md) |

All three together, with the cross-system comparison and the drift list found in the source repos: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

## Layout

```
packages/
  tokens/     tokens.json is the source. `npm run tokens` generates css/<system>.css. Fonts and favicons live here.
  majeurs/    src/components/<Name>/{<Name>.tsx, <Name>.css, meta.json}, src/styles, src/index.ts
  mande/      same shape
  internal/   same shape
  cli/        majeurs-ds: zero-dependency installer (init / add / list)
apps/docs/    Next.js docs site (static content, no database). Also serves the registry at /r
docs/         one document per system, plus the combined document
scripts/      build-registry.mjs turns the packages into installable JSON
reference/    (not in the public repo) unmodified product source used as a fidelity check while porting
```

## Run the docs site

```bash
npm install
npm run dev          # builds tokens + registry, then starts http://localhost:3000
```

## Install into a Next.js app

From the app's folder, with the docs site running (or pass `--registry <path|url>`):

```bash
# once per system: tokens css, fonts, favicons
node /path/to/majeurs-design-system/packages/cli/bin/majeurs-ds.mjs init mande

# only the components you need; their dependencies come with them
node /path/to/majeurs-design-system/packages/cli/bin/majeurs-ds.mjs add mande Button Input Dialog

# what exists
node /path/to/majeurs-design-system/packages/cli/bin/majeurs-ds.mjs list mande
```

Files land in `src/design-system/<system>/` (or `design-system/` without a `src` dir; change with `--dir`). Then:

```tsx
// app/layout.tsx
import "@/design-system/mande/tokens/mande.css";
export default function Root({ children }) {
  return <html lang="en" data-theme="mande"><body>{children}</body></html>;
}

// anywhere
import { Button } from "@/design-system/mande/components/Button/Button";
```

Without the CLI you can also copy `packages/<system>/src/components/<Name>/` (plus `src/styles/base.css` when the component's `meta.json` lists it) by hand. Components import only React and their own CSS.

Inside this repo the same commands work as `npm run ds -- add mande Button` (uses the built registry directly).

## Tests

```bash
npx playwright install chromium   # once
npm run test:e2e                  # builds, serves the docs site on :3100, runs desktop + mobile
npm run test:install              # installs every component with the CLI into a scratch app and typechecks it
npm run typecheck
```

Playwright specs in `e2e/`:
- `components.spec.ts`: the real TSX components, rendered by `apps/docs/app/e2e/<system>` pages. Checks each system's tokens and button shape, input, checkbox, switch, tabs, accordion, and the dialog (modal, Escape, focus restore).
- `registry.spec.ts`: every component resolves, dependencies exist, no system references another.
- `cli.spec.ts`: `list`, `init`, `add` (dependencies, no overwrite, `--dir`, errors).
- `docs.spec.ts`: docs pages, install commands, 404, the reference preview route.

## Rules of the system

- **No cross-system imports.** A component never imports from another system. Installing Mande never pulls Majeurs.
- **Tokens, not literals.** Components read CSS variables from the tokens file for the theme set on `data-theme`. Hex values belong in `tokens.json`.
- **Plain CSS, React only.** No Tailwind, no CSS-in-JS, no runtime dependencies, so a component can be dropped into any Next.js or React app.
- **Class prefixes** keep systems apart: `mjs-` Majeurs, `mjm-` Mande, `mji-` Internal.
- **Fonts are licensed.** Nordique Pro, Helvetica Neue and Helvetica Now are in `packages/tokens/fonts` for internal use. Nordique Pro's web licence covers up to 10,000 page views a month. Keep this repo private. Mande uses Inter, which the app loads itself.

## Add or change a component

1. Edit `packages/<system>/src/components/<Name>/` (tsx, css, meta.json) and export it from `src/index.ts`.
2. `npm run typecheck`
3. `npm run dev` rebuilds the registry and the docs page for it.

To change a colour, edit `packages/tokens/tokens.json` and run `npm run tokens`.

## Status of v1.0

The components were ported from the hand-written reference renditions in the design-system artifact, with the unmodified product source as a fidelity check (kept private). They typecheck and have live demos and e2e coverage, but have not yet been dropped into the product apps and tested there. The docs site also keeps the original hand-written rendering of each component, folded under "Reference preview".

## Live docs and hosted registry

Docs: https://docs.majeursholdings.com. Install straight from the hosted registry, no clone needed:

```bash
node packages/cli/bin/majeurs-ds.mjs --registry https://docs.majeursholdings.com/r add mande Sheet
```

The hosted registry does not include the licensed font files, see "Hosting on Vercel" below.

## Licence

Code: MIT, see [LICENSE](LICENSE). Fonts and brand assets are not covered, see [NOTICE.md](NOTICE.md). Changes: [CHANGELOG.md](CHANGELOG.md). Contributing: [CONTRIBUTING.md](CONTRIBUTING.md).

## Hosting on Vercel (fonts are never served)

The Helvetica Neue, Helvetica Now and Nordique Pro files are licensed. On Vercel (`VERCEL=1`) or with `PUBLIC_BUILD=1` the build:

- does not copy any font file into `apps/docs/public/fonts` or the registry (`/r/<system>/_assets/fonts` returns 404),
- leaves `@font-face` out of the token css (the rules live in `tokens/<system>-fonts.css`, which installs with `init` but points at files the consumer supplies),
- fails the build (`scripts/check-no-fonts.mjs`) if a font file or `@font-face ... url()` ends up in the output,
- makes the CLI print which font files to copy from `packages/tokens/fonts` into the project.

Docs previews fall back to Helvetica/Arial. Private builds (`npm run build` locally) still include the fonts, for local work and the installer test. Keep the GitHub repo private: the fonts are in it.

```bash
npm run build:public   # what Vercel runs, locally
PUBLIC_BUILD=1 npx playwright test e2e/fonts.spec.ts
```

Vercel settings: framework Next.js, root directory = repo root, build command `npm run build`, output `apps/docs/.next` (already in `vercel.json`).
