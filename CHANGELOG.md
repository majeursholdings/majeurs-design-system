# Changelog

## 1.0.0 (2026-12-19)

First release of the Majeurs Design System: three independent systems you can bootstrap or install one component at a time.

- **Majeurs** (customer site, `mjs-`): 38 components. **Mande** (customer platform, `mjm-`): 36. **Internal tool** (`mji-`, light and dark): 36.
- Tokens generated from one `tokens.json` into per-system CSS. Plain CSS and React, no runtime dependencies apart from `framer-motion` for animated components.
- `majeurs-ds` CLI (`list`, `init`, `add`) and a shadcn-style JSON registry served from the docs site at `/r`.
- Docs site (Next.js, static, no database) with a sidebar per system, live demos of the real components and per-system documents.
- Rebuilt Calendar in all three systems; framer-motion animations (reduced-motion aware) for Sheet, Dialog, Accordion, Popover, Tabs, Switch, menus and drawers.
- Playwright e2e suite (desktop and mobile). Public builds (Vercel) ship no licensed font files and fail if one slips in.
