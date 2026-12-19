# Internal tool design system (`@majeurs/internal`, v1.0)

We build for scale.

## Purpose and where it is used

The Internal tool system styles the Majeurs staff-only **Sales and Production workflow tool**: quotes, clients, job cards, inventory, purchasing, pricing and team access. It is used by sales, production and administration staff on desktop and on phones. It is not customer-facing. This document is standalone: everything needed to build with the system is here.

Class prefix: `mji-`. Themes: `data-theme="internal"` (light) and `data-theme="internal-dark"` (dark). Stack: React 18/19 and Next.js App Router, no Tailwind, no CSS-in-JS, no runtime dependencies, no database.

## Principles

- **Calm and dense.** Warm off-white surfaces, hairline borders, 10px cards, 6px controls. Information first, decoration never.
- **One primary action per view.** The primary button is the solid brown one; everything else is secondary, ghost or danger.
- **Colour is never the only signal.** Status badges always carry text; required and error states carry text and an icon or message.
- **Accessible by default.** Visible 2px focus ring, real buttons, labels and headings, keyboard support for menus, tabs, dialogs, drawers and the date picker, `prefers-reduced-motion` respected.
- **Tokens, not hex.** Components read CSS variables from `@majeurs/tokens`; never hardcode a colour a token provides.
- Gold (`internal-gold`) and charcoal are brand colours for artwork only; never use gold as a fill.

## Theme tokens

Defined in `packages/tokens/css/internal.css` (generated from `packages/tokens/tokens.json`; do not edit). The light values are the `:root` / `data-theme="internal"` set, the dark values are `data-theme="internal-dark"`.

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `destructive` | #8f141b | #fb7f77 | Errors and destructive actions. |
| `background` | #faf9f8 | #14110e | Page surface (warm off-white, bg-page). |
| `foreground` | #211d1a | #faf9f8 | Default text. |
| `primary` | #6e4022 | #d19c7d | Primary action fill (warm brown). |
| `primary-foreground` | #fefdfd | #14110e | Text on primary. |
| `secondary` | #f4f2f1 | #393530 | Secondary surface or button. |
| `muted` | #f4f2f1 | #393530 | Soft panel, table header band. |
| `muted-foreground` | #514c47 | #d8d4d0 | Secondary text. |
| `accent` | #ffefe6 | #321503 | Pale tint behind selected or active items. |
| `border` | #e8e6e3 | #393530 | Hairlines and input outlines. |
| `ring` | #a97150 | #d19c7d | Focus outline. |
| `surface` | #fefdfd | #211d1a | Cards, inputs and table bodies. |
| `primary-hover` | #502a10 | #f1ccb7 | Hover fill for primary actions. |
| `hover` | #e8e6e3 | #514c47 | Hover fill on neutral rows and ghost buttons (Internal). |
| `foreground-tertiary` | #69645d | #aea8a2 | Placeholders and captions (Internal text-tertiary). |
| `border-strong` | #d8d4d0 | #514c47 | Stronger divider (Internal). |
| `border-control` | #857f79 | #857f79 | Border of secondary buttons and inputs (Internal), meets 3:1 on surface. |
| `accent-subtle` | #ffefe6 | #321503 | Tinted background for accent text (Internal). |
| `accent-text` | #6e4022 | #f1ccb7 | Accent-coloured text and links (Internal). |
| `success-subtle` | #e4f9e8 | #001705 | Success background (Internal). |
| `success-fg` | #005e28 | #b1e4ba | Success text (Internal). |
| `success-line` | #b1e4ba | #00421a | Success border (Internal). |
| `warning-subtle` | #fff1db | #1b0f00 | Warning background (Internal). |
| `warning-fg` | #674600 | #f4cf96 | Warning text (Internal). |
| `warning-line` | #f4cf96 | #483000 | Warning border (Internal). |
| `danger-subtle` | #ffeeed | #2a0002 | Danger background (Internal). |
| `danger-fg` | #8f141b | #ffc4be | Danger text (Internal). |
| `danger-line` | #ffc4be | #6a000c | Danger border (Internal). |
| `info-subtle` | #eaf4ff | #001227 | Info background (Internal). |
| `info-fg` | #004f8a | #b5d9ff | Info text (Internal). |
| `info-line` | #b5d9ff | #003763 | Info border (Internal). |
| `internal-charcoal` | #373435 | n/a | Internal tool brand charcoal, decorative only. |
| `internal-gold` | #b5933e | n/a | Internal tool brand gold, decorative only. |

## Typography

| Family | Weights | Used for |
| --- | --- | --- |
| Helvetica Now Text (`--font-internal-sans`) | 400, 500, 700 | Body, controls, labels, buttons |
| Helvetica Now Display (`--font-internal-display`) | 500, 700 | Page title (h1), h2, totals, modal titles |

Fallback stack: Helvetica, Arial, sans-serif. The font files are in `packages/tokens/fonts` and loaded by `@font-face` rules in the tokens CSS.

| Style | Size / line height | Weight |
| --- | --- | --- |
| h1 (page title) | 28px / 1.15, -0.01em | 700 Display |
| Total (overview figures) | 24px / 1.2 | 700 Display |
| h2 | 20px / 1.25 | 700 Display |
| h3 | 16px / 1.3 | 700 Text |
| Body | 14px / 1.5 | 400 |
| Small / captions | 13px / 1.45 | 400 |
| Overline (table headers, nav groups) | 11px / 1.3, 0.06em, uppercase | 700 |

Figures (money, counts, hours) use tabular numerals (`mji-tab`) and are right-aligned in tables. Amounts use the naira sign with `en-NG` grouping.

**Font licence caveat.** The Helvetica Now files come from the Sales repo and are desktop-licensed fonts converted for the web. Confirm that Majeurs holds a web licence for Helvetica Now before public hosting, and keep this package private (`"private": true`) until then. The naira sign falls back to Arial or Helvetica where the font lacks the glyph.

## Button style

6px radius, 14px **bold**, sentence case, no letter spacing. Height 40px (`md`) or 32px (`sm`); padding 16px / 12px; icon-only buttons are square (40 / 32). Variants:

| Variant | Look |
| --- | --- |
| `primary` | Solid `--primary`, `--primary-foreground` text; hover `--primary-hover`. One per view. |
| `secondary` | `--surface` fill, `--border-control` outline. |
| `ghost` | Transparent, `--muted` on hover. |
| `danger` | Outlined, `--danger-line` border, `--danger-fg` text. |
| `dangerSolid` | Filled `--destructive`; rare, for confirmations. |

Disabled shows a muted fill with tertiary text. Focus is a 2px `--ring` outline with 2px offset.

## Radius and spacing

Controls and buttons 6px; chips and small segments 4px; cards, tables, modals, drawers and menus 10px; pills and avatars fully round. Control height 40px (36px compact date field). Page stack gap 24px; card padding 20px (header 16px 20px); drawer padding 20px 24px; container gutters follow `--gutter-*`.

## Favicons and logo

Assets are in `packages/tokens/assets/favicons`: `internal-favicon-32.png` (32px favicon), `internal-logo-icon.svg` (source of the mark), `internal-logo-icon-black.png` and `internal-logo-icon-white.png`. The mark is a charcoal shield with a grey M. In the app, use the `Logo` component:

```tsx
<Logo variant="mark" size=36 />      {/* shield mark, e.g. collapsed sidebar */}
<Logo variant="wordmark" size=104 /> {/* MAJEURS lettering, follows currentColor */}
```

Never recolour or add effects to the mark. On very dark backgrounds use the white PNG.

## Components (36)

| Component | Group | What it is |
| --- | --- | --- |
| `Button` | Core | Primary, secondary, ghost, danger and dangerSolid buttons (6px radius, bold, 40px or 32px tall); renders a link when given href. |
| `Form` | Core | Field-driven form with required and email validation, paired rows and inline errors. |
| `Logo` | Core | Inline SVG brand logo: the square mark (internal favicon art) or the MAJEURS wordmark. |
| `StatusBadge` | Core | Status pill for table cells with neutral, info, success, warning and danger tones. |
| `Table` | Core | Data table card with toolbar search, filters, actions, row action icons, skeleton/error/empty states and pagination. |
| `Accordion` | Controls | Single-open accordion with accessible headings and regions. |
| `Calendar` | Controls | Compact 19rem month calendar with prev/next, keyboard support, min/max and a sliding month change. |
| `Checkbox` | Controls | Checkbox with label. |
| `Dialog` | Controls | Modal dialog with title, description, close button and footer actions; Escape closes, focus is trapped. |
| `Input` | Controls | Single-line text input, 40px tall, optional leading icon and invalid state. |
| `Popover` | Controls | Click-to-open floating panel anchored under its trigger; closes on outside click and Escape. |
| `Radio` | Controls | Radio group from an options list; controlled or uncontrolled. |
| `Select` | Controls | Styled native select with chevron and optional placeholder option. |
| `Sheet` | Controls | Side panel (left or right) with title and close button. |
| `Skeleton` | Controls | Pulsing loading placeholder block. |
| `Switch` | Controls | On/off switch button with role=switch. |
| `Tabs` | Controls | Tab list with underline or pill style and arrow-key navigation. |
| `Textarea` | Controls | Multi-line text input with invalid state. |
| `InternalBadge` | Internal tool | Status badge (dot + label) in five tones, or a neutral chip. |
| `InternalCard` | Internal tool | Surface card with optional title and header actions; flush variant for tables. |
| `InternalDatePicker` | Internal tool | Popover date field with day, month and year views, min/max, clear and a day-month mode. |
| `InternalDrawer` | Internal tool | 560px right drawer with header, scrolling body and pinned footer. |
| `InternalFollowUpMenu` | Internal tool | Follow up button with a keyboard-navigable menu: email, WhatsApp, call and an open action. |
| `InternalInput` | Internal tool | Labelled input, select, textarea or search box with hint and error text. |
| `InternalMobileNav` | Internal tool | Phone layout: header, role tabs and a More bottom sheet. |
| `InternalModal` | Internal tool | Destructive confirm modal (Cancel / alternative / Delete) or free-form dialog. |
| `InternalOverviewCard` | Internal tool | Strip of headline figures with optional trend note and warning/danger tint. |
| `InternalPageTitle` | Internal tool | Page heading with breadcrumbs, badge, description and actions. |
| `InternalPageWrapper` | Internal tool | 24px vertical stack that lays out a page. |
| `InternalPasswordChecklist` | Internal tool | Live checklist of password rules (length, case, number, symbol). |
| `InternalProgressOverlay` | Internal tool | Blocking progress dialog with percentage bar for bulk imports and exports. |
| `InternalQuoteLineItem` | Internal tool | Quote line item card: quantity stepper, price and cost breakdown, expandable parts table. |
| `InternalSegmentedControl` | Internal tool | Pill group of mutually exclusive options. |
| `InternalSidebar` | Internal tool | Collapsible role-aware navigation sidebar with notifications, dark-mode switch and user block. |
| `InternalStockIndicator` | Internal tool | Available stock with Low / Out badge and in-stock / reserved breakdown. |
| `InternalThemeToggle` | Internal tool | Light / Dark / System segmented control with a sliding thumb and an icon that swaps with the choice. |

Groups: **Core** (5), **Controls** (13), **Internal tool** (18, keep the `Internal` prefix). Plain `Input` is the control; `InternalInput` is the app's labelled field wrapper (label, hint, error, search box).

## Install

```bash
# one-time setup: writes shared styles, lib helpers and the tokens link into your Next.js app
npx majeurs-ds init internal

# add only what you need (dependencies are added automatically)
npx majeurs-ds add internal Button Table StatusBadge

# components that animate need framer-motion (a peer dependency)
npm install framer-motion
```

Or copy the folder `packages/internal/src/components/<Name>` (plus `src/lib` and `src/styles/base.css`, and any components listed in its `meta.json` `registryDependencies`) into your project. Each component's `meta.json` lists its files, dependencies, shared styles and lib helpers, and a usage snippet.

Using the whole system from this monorepo:

```tsx
// app/layout.tsx
import "@majeurs/tokens/css/internal.css";
import "@majeurs/internal/styles.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="internal">
      <body>{children}</body>
    </html>
  );
}
```

```tsx
import { Button, Table, StatusBadge } from "@majeurs/internal";
```

Components that use state or handlers start with `"use client"`; presentational ones (Badge, Card, PageTitle...) are server-component safe.

## Theming and `data-theme`

Set `data-theme="internal"` or `data-theme="internal-dark"` on `<html>` or any ancestor; every component reads the CSS variables, so a subtree can use a different theme. `InternalThemeToggle` (Light / Dark / System) and the sidebar's dark-mode switch only report the choice via `onChange` / `onThemeChange`; you set the attribute (and persist the choice) in your app. For "System", follow `prefers-color-scheme`.

## Behaviour notes

- Dialog, Sheet, InternalModal and InternalDrawer move focus in, trap Tab, close on Escape and restore focus. They cover the viewport; pass `contained` (or the default for the Internal ones) to confine them to a positioned container, e.g. in previews.
- `Table` is client-side: it filters, searches and paginates the rows it is given. Server paging, selection, sorting and CSV export in the original app are not included; use `toolbarActions` and `rowActions` to add your own.
- `InternalSidebar` and `InternalMobileNav` ship the Quote tool's navigation map and role rules (superadmin, sales, production) as defaults in `InternalSidebar/shell.tsx`; edit that file to change the app's menu.
- `InternalDatePicker` is the form field (popover, month and year views); `Calendar` is the always-visible month grid.

## Calendar

A fixed, compact month calendar (19rem, 6px-radius cells, dense) that never stretches in flex or grid parents. The seven columns share the width equally and cells are square; days from the neighbouring months are shown muted so each month fills whole weeks. Header: previous / next month icon buttons either side of the month and year title (`aria-live="polite"`). States: today (ring), selected (the brown primary), hover, `focus-visible`, and disabled (`min` / `max`). It follows the theme, including `internal-dark`.

Keyboard: arrow keys move the focused day (and change month when they cross it), PageUp / PageDown change month (Shift for a year), Home / End jump to the start / end of the week, Enter or Space selects.

Props: `value` / `defaultValue` (Date), `onChange(date)`, `month` / `defaultMonth` (any date in the month), `onMonthChange`, `min`, `max`, `weekStartsOn` (0 to 6, default 1 = Monday), `className`. Breaking change from v1.0: the old `year`, numeric `month`, `selected` and `onSelect` props are gone.

```tsx
<Calendar defaultValue={new Date()} min={new Date()} weekStartsOn={1} onChange={(d) => setDelivery(d)} />
```

## Motion

Animation uses `framer-motion` (v11 or later; it is a peer dependency, run `npm install framer-motion`). Reduced motion is respected: with `prefers-reduced-motion: reduce` the components appear and disappear instantly with no movement. Exits finish in under 300 ms and the element leaves the DOM afterwards; `role="dialog"` and `aria-modal` are present as soon as it mounts. `Button` keeps its plain CSS transitions.

| Component | Motion |
| --- | --- |
| `Sheet` | Slides in from its side on a spring; the scrim fades. |
| `Dialog`, `InternalModal` | Scrim fades; panel scales 0.96 to 1 and lifts 8px. |
| `InternalDrawer` | Slides in from the right on a spring; the scrim fades. |
| `InternalMobileNav` | The "More" sheet rises from the bottom; the scrim fades. |
| `Accordion` | Height and opacity animate; the chevron rotates. |
| `Popover`, `InternalFollowUpMenu` | Fade, scale 0.97 and a small offset from the trigger. |
| `Tabs` | The active indicator (underline or pill) slides between tabs; the panel fades in. |
| `InternalSegmentedControl` | A thumb slides between options. |
| `InternalThemeToggle` | The sun / moon / settings icon rotates and fades on change. |
| `Switch` | The thumb moves on a spring. |
| `Calendar` | Months slide horizontally in the direction of travel. |
| `InternalProgressOverlay` | Fades in and out (it now takes an `open` prop); the bar eases to the new value. |
| `InternalSidebar` | The width animates when collapsing to the 64px rail. |

Not animated: `Select` (it is the native `<select>`, so the browser draws its list), `InternalDatePicker` (its panel has no motion yet), `Table` and the static presentational components.

## Known source inconsistencies (relevant to this system)

- **Tokens differ by name across repos.** The Sales repo uses `bg-page`, `fg`, `line`, `accent`; this system maps them to shared semantic names (`background`, `foreground`, `border`, `primary`, `ring`, `muted`) plus status tokens.
- **Button class.** The internal tool's `buttonClasses()` is bold with a 6px radius and 40px height; this system keeps that.
- **Hardcoded scrims and shadows.** The source uses `rgb(33 29 26 / .35-.45)` for scrims and `rgb(33 29 26 / .08-.2)` for shadows instead of tokens; the CSS here keeps those values.
- **Danger-solid text** uses `--primary-foreground` in the source, which is kept.
- **Font licences.** See the caveat under Typography.
- **Dark mode attribute.** The code uses a `dark` class in places; this system standardises on `data-theme="internal-dark"`.
- **Components are re-implementations.** They match the original look but have no Next.js links, no Base UI primitives and no react-hook-form; where a source component was page-specific (inventory table cell, quote builder card) it is extracted into a reusable shape.
