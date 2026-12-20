# Mande design system (v1.0)

**We build for scale.**

Mande is the marketplace, shop and dashboard family of Majeurs Holdings: the customer website, the shop (`mande-shop`) and the manufacturer, admin and super-admin dashboards (`mande-frontend`). This document is standalone: it describes the Mande theme, its tokens, and the 36 React components in `packages/mande` (`@majeurs/mande`).

## Where it is used

| Surface | Repo | Components you will use |
| --- | --- | --- |
| Dashboards (manufacturer, admin, super admin) | `mande-frontend` | Dashboard frame, sidebar, topbar, overview cards, job cards, tables, forms, notifications |
| Shop | `mande-shop` | Shop header and footer, product card, breadcrumbs, cart and account links |
| Public website | `mande-frontend` | Core and Controls, job cards |

## Principles

- **Green leads, red answers.** Primary actions are green (`#08783e`). Red (`#8c3232`) is the secondary colour and marks selection and state: active sidebar row, active tab underline, an "on" Switch, unread dots.
- **Rounded and calm.** 8px on buttons and fields, 10px on toolbars, tables and popovers, 12px on dialogs, 14 to 18px on dashboard cards. Hierarchy comes from 1px borders and cool grey ("mist") grounds, with very light shadows.
- **Sentence case.** Labels and buttons are never uppercase (platform name and table headers are the exceptions).
- **Visible focus.** A 3px green ring at 50% on buttons and fields; a 2px red-tinted ring on dashboard navigation.
- **Reduced motion respected.** Transitions and pulses switch off under `prefers-reduced-motion`.
- Do not introduce accent colours outside the Mande palette.

## Theme tokens

Set `data-theme="mande"` on any ancestor. Values come from `packages/tokens/tokens.json` (CSS in `packages/tokens/css/mande.css`).

| Token | Value | Usage |
| --- | --- | --- |
| `--primary` | #08783e | Primary buttons, selected date, ring |
| `--primary-hover` | #08783e at 80% | Primary hover |
| `--primary-foreground` | #ffffff | Text on primary |
| `--secondary` | #8c3232 | Secondary button, "on" state, active accents |
| `--destructive` | #dc2626 | Errors, invalid fields |
| `--background` / `--surface` | #ffffff | Page and cards |
| `--foreground` | #171717 | Body text |
| `--muted` | #f4f5f6 | Table header, hover, skeleton ground |
| `--muted-foreground` | #64748b | Secondary text, placeholders |
| `--accent` | #ebf8f0 | Soft green tint |
| `--border` | #e2e8f0 | 1px borders |
| `--ring` | #08783e | Focus |
| `--mande-green-50 / 500 / 700 / 900` | #ebf8f0 / #34a96c / #08783e / #0c4d2b | Green scale |
| `--mande-red-600` | #8c3232 | Red |
| `--mande-mist-100 / 950` | #f0f4f2 / #1d2522 | Cool grey ground and ink |
| `--mande-logo-green` / `--mande-logo-red` | #0ea255 / #c83b38 | Logo marks only |
| `--mande-warning-600` | #d97706 | Warning |

The components also carry the full Tailwind-style scales from the product source (primary 50 to 950, secondary, error, mist 50 to 950) as `--mjm-*` variables, declared in `src/styles/base.css` on `[data-theme="mande"]` and `.mjm`. The shared token set does not include them.

## Typography

| Use | Family | Weights | Size |
| --- | --- | --- | --- |
| Everything | Inter (`--font-mande-sans`) | 400, 500, 600, 700, 800 (wordmark) | Body 14/1.5; buttons 14/500; table header 12/600 uppercase; headings 20 to 24/600; stat numbers 24/600 |

Inter is **not shipped** with the tokens CSS. The host app must load it, for example with `next/font/google` (`Inter`) and map its variable to `--font-mande-sans`; without it the stack falls back to the system UI font. Inter is licensed under the SIL Open Font License, which allows self-hosting and embedding. Money is set in naira (`₦`); Inter covers the sign.

## Buttons

32px tall, 8px radius, 14px/500, sentence case, 10px side padding, 6px icon gap. Small is 28px. Variants: **primary** (green), **secondary** (red), **outline** (white with border), **ghost** (transparent). Disabled is 50% opacity. Focus is a 3px green ring.

## Radius and spacing

Radii: 8 (buttons, fields, calendar days), 10 (toolbars, tables, popovers, user card), 12 (dialog), 14 (job and product cards), 18 (overview and error cards), full (avatars, badges). Spacing steps are 4, 8, 12, 16, 24, 32px; the dashboard main area pads 32px, the sidebar is 248px, the topbar 76px.

## Favicons and logo

Assets are in `packages/tokens/assets/favicons`: `mande-logo-black.svg`, `mande-logo-white.svg`, `mande-favicon.svg` (green `#0ea255` and red `#c83b38` marks), `mande-favicon-84.png` and the shop's `mande-shop-favicon-16.png`.

- Use the black logo on light backgrounds and the white logo on dark green (the shop header).
- The `Logo` component inlines the SVG (`<Logo variant="white" />`) or renders the letter-spaced text wordmark (`<Logo format="text" />`, used by the sidebar, mobile topbar and shop header).
- Do not recolour the green and red marks or add effects.
- `mande-favicon.ico` (from `mande-frontend`) is the multi-size icon; it is large (258 KB) because it carries a 256 px image.

## Components (36)

### Core (6)

| Component | What it is |
| --- | --- |
| `Button` | Mande button with primary, secondary, outline and ghost variants; renders a link when given `href`. |
| `Table` | Data table with search, select filter, loading, error and empty states, numbered pagination. |
| `Form` | Schema-driven form with validation and side-by-side field pairs. |
| `StatusBadge` | Dot or pill status in six tones. |
| `SectionHeading` | Inter 600 section title that scales down on mobile. |
| `Logo` | Inline SVG logo (black or white) or text wordmark. |

### Controls (13)

| Component | What it is |
| --- | --- |
| `Input` | 32px text field with optional icon and invalid state. |
| `Textarea` | Multi-line field. |
| `Checkbox` | Inline-label checkbox, green accent. |
| `Radio` | Radio group, controlled or uncontrolled. |
| `Switch` | Toggle; on is red (`secondary-700`), following the source. |
| `Select` | Native select with chevron. |
| `Skeleton` | Loading block. |
| `Dialog` | Modal with focus trap, Escape and overlay close; fades and scales in. |
| `Sheet` | Side sheet that springs in from the left, right, top or bottom edge. |
| `Accordion` | Single-open expandable list. |
| `Popover` | Anchored panel, closes on Escape and outside click. |
| `Calendar` | Compact month calendar with keyboard navigation, min/max and a sliding month change. |
| `Tabs` | Underline or pill tabs with arrow keys. |

### Platform (17)

| Component | What it is |
| --- | --- |
| `MandeUserAvatar` | Photo or initials in a circle. |
| `MandeDashboardSidebar` | Left navigation: logo, sections and sub-pages, badges, Logout, platform name. |
| `MandeTopbarControls` | Bell with unread dot and profile card; desktop and mobile layouts. |
| `MandeDashboardFrame` | Sidebar, topbar and page on a light grey ground. |
| `MandeJobCard` | Job as a card: photo, title, meta, description, pay, duration, trailing action. |
| `MandeJobCardSkeleton` | Loading state of the job card. |
| `MandeListPrice` | Struck-through usual price while an offer applies. |
| `MandeNotificationsList` | Notifications with unread dots, mark-all-read, loading, error and empty states. |
| `MandeOverviewCard` | Stat card with icon tile, figure, detail line and link. |
| `MandePlatformErrorView` | Error boundary screen with copy details, stack toggle, retry and reload. |
| `MandeResponsiveTabs` | Tabs on wide screens, dropdown below 768px. |
| `MandeBreadcrumbs` | Shop breadcrumb trail. |
| `MandeAccountMenu` | Header account link: initials or Sign in icon. |
| `MandeCartLink` | Header cart icon with count badge. |
| `MandeShopHeader` | Dark green shop top bar. |
| `MandeShopFooter` | Dark green shop footer. |
| `MandeShopProductCard` | Product tile with wishlist heart, rating, price and add to cart. |

Core and Controls names are unprefixed; platform composites keep the `Mande` prefix. Components are server-safe unless they hold state (`"use client"` is set only on those).

## Calendar

`Calendar` is a fixed, compact month calendar: about 19rem (304px) wide with `width: fit-content`, so it never stretches inside a flex or grid parent. Previous and next buttons sit either side of the month and year title (`aria-live="polite"`); the weekday row and seven day columns share the width equally and the day cells are square. Six whole weeks are always shown, with days of the neighbouring months muted, so the box keeps its height from month to month.

| Prop | Type | Notes |
| --- | --- | --- |
| `value` / `defaultValue` | `Date \| null` | Selected day (controlled / uncontrolled) |
| `onChange` | `(date: Date) => void` | Called when a day is picked |
| `month` / `defaultMonth` / `onMonthChange` | `Date` | Visible month |
| `min` / `max` | `Date` | Days outside the range are disabled and the month buttons stop at the range |
| `weekStartsOn` | `0..6` | Default `1` (Monday) |
| `className` | `string` | Root |

States: today (green ring), selected (green fill), hover, visible focus ring, disabled. Keyboard: arrow keys move the focused day, `PageUp`/`PageDown` change month, `Home`/`End` go to the start/end of the week, `Enter`/`Space` select. Radius is 8px on days and 10px on the box.

```tsx
<Calendar value={date} onChange={setDate} min={new Date()} />
```

## Motion

Overlays and a few controls animate with `framer-motion` (a peer dependency: `npm install framer-motion`). Every animated component reads `useReducedMotion()`: with `prefers-reduced-motion: reduce` movement is dropped and fades are instant. Durations are 150 to 300ms; physical elements use the spring `{ stiffness: 380, damping: 32 }`.

| Component | Motion |
| --- | --- |
| `Sheet` | Panel springs in from its `side`, overlay fades; exit reverses |
| `Dialog` | Overlay fade, panel scales 0.96 to 1 and rises 8px |
| `Accordion` | Panel height and opacity animate, chevron rotates |
| `Popover` | Fade, scale 0.97 and a small offset from the trigger |
| `Tabs`, `MandeResponsiveTabs` | Active indicator slides between tabs (`layoutId`, unique per instance); panels cross-fade |
| `Switch` | Spring thumb |
| `Calendar` | Month change slides in the direction of travel |
| `MandeNotificationsList` | Rows fade and slide in with a short stagger |

Not animated: `Button` (CSS transitions only), `Select` (native), `MandeAccountMenu` (a link, no dropdown here) and `MandeDashboardSidebar` (no mobile drawer in this package). After Escape or a close click the dialog or sheet leaves the DOM once its exit animation finishes (under 300ms); `role="dialog"` and `aria-modal="true"` are present from the first frame.

## Install

From the repo root, bootstrap the Mande foundation (tokens, `base.css`, shared helpers) and add only what you need:

```bash
npx majeurs-ds init mande
npx majeurs-ds add mande Button Input Dialog
npx majeurs-ds add mande MandeDashboardFrame MandeDashboardSidebar
```

`add` also copies the component's registry dependencies (for example `Form` brings `Button`). You can instead copy the folder `packages/mande/src/components/<Name>` by hand, plus `src/styles/base.css` and the helpers listed in the component's `meta.json` under `lib` (`src/lib/cx.ts`, `icons.tsx`, `format.ts`, `useModal.ts`, `motion.ts`).

Animated components need `npm install framer-motion` (listed under `dependencies` in their `meta.json`, with the `motion.ts` helper under `lib`). Inside the monorepo you can also import everything:

```tsx
import "@majeurs/mande/styles.css"; // all CSS in one file
import { Button, MandeJobCard } from "@majeurs/mande";
```

Each component also imports its own CSS, so with a bundler that supports CSS imports (Next.js App Router does) the `styles.css` import is optional.

## Theming

```tsx
<html data-theme="mande">
  <body>...</body>
</html>
```

or scope it to a subtree: `<div data-theme="mande">...</div>`. Components read `--primary`, `--border`, `--muted` and the other tokens from `packages/tokens/css/mande.css`, so change a brand colour there, not in the component CSS. Platform components also add the class `mjm`, which gives them the Inter font stack and the `--mjm-*` scales even outside a `data-theme` element.

## Known source inconsistencies (relevant to Mande)

1. **Tokens differ by name across repos.** Mande uses shadcn names (`primary`, `muted`) over a Tailwind-style scale; this system maps them to shared semantic names and keeps the scales as `--mjm-*`.
2. **Button style.** Mande uses the shadcn `rounded-button` (8px) with `font-medium`; keep that on every Mande button.
3. **Input height.** The legacy preview rendered Mande inputs at 44px; the product source (`ui/input.tsx`) is 32px. This system follows the source.
4. **Switch colour.** On is red (`secondary-700`), not green. Kept from the source.
5. **Status colours.** `StatusBadge` uses Tailwind amber, blue and indigo for those tones, outside the brand palette.
6. **Large favicon.** `mande-favicon.ico` is 258 KB because it carries a 256 px image; the SVG is the lighter choice for browsers.
7. **Hard-coded palette in earlier previews.** The Tailwind scales were hard-coded; they are now variables in `base.css`.
8. **Fonts.** Inter is loaded from Google Fonts in the products; this package does not ship it.
