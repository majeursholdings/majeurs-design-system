# Majeurs (customer site) design system

**We build for scale.**

Package `@majeurs/majeurs`, theme `data-theme="majeurs"`, class prefix `mjs-`. Version 1.0.

## Purpose and where it is used

The look of the Majeurs Holdings customer website and shop (the `majeurs-frontend` Next.js app): home, catalogue, product pages, cart, checkout, blog and WordPress-backed content pages. It is a standalone system. A reader needs nothing else to use it: tokens, fonts, favicons, logo and 38 React components are all described here.

## Principles

- **Black, white and sand.** Black carries actions and the footer. Sand is the band and border colour. Gold is the single accent: it appears on hover, focus and links, never as a fill at rest.
- **Square everywhere.** Radius is 0 on buttons, cards, inputs and dialogs. `radius-full` only for pills, avatars and icon dots. Tables and their toolbars use `radius-card` (10px).
- **Two fonts.** Nordique Pro for headings, Helvetica Neue for everything else.
- **Flat.** Hierarchy comes from sand bands, 1px sand borders and whitespace. Shadows appear only on floating layers (dialog, drawer, dropdowns).
- **Layout.** Boxed at `container-site` (1440px), 10px mobile and 20px desktop gutters. Breakpoints: tablet 768px, desktop 1025px.
- **Motion.** One easing, `cubic-bezier(0.22, 1, 0.36, 1)`; colour transitions 300 to 350ms, image zoom 700ms. All motion is disabled under `prefers-reduced-motion`.
- **Voice.** Confident, restrained, built for volume and repeatability. Buttons and eyebrows are UPPERCASE with letter-spacing. Prices arrive preformatted in the shopper's currency, naira first ("From ₦611,178.93").

## Theme tokens

Defined in `packages/tokens/css/majeurs.css` (generated from `packages/tokens/tokens.json`). Components read only these variables.

| Token | Value | Usage |
| --- | --- | --- |
| `black` | #000000 | Primary: buttons, headings, footer block. |
| `white` | #ffffff | Page background, text on black. |
| `ink` | #1f252c | Body text; hover fill for outline buttons. |
| `charcoal` | #4d4d4d | Secondary text. |
| `grey` | #aaaaaa | Muted text, footer links, disabled fills. Fails 4.5:1 on white: not for body text. |
| `sand` | #e2dddb | Section bands, borders, dividers, light text on dark. |
| `sand-50` | #e2dddb80 | Top bar, soft panels, product image backdrop. |
| `linen` | #f4f1ea | Striped table rows in long-form content. |
| `cream` | #f7e9c5 | Highlight panels and text selection. |
| `gold` | #b2902f | Accent: hover fill on black buttons, link hover, focus ring. |
| `gold-muted` | #7a6a3f | Eyebrows and category labels (5.3:1 on white, AA). |
| `bronze` | #695006 | Text links such as Read blog. |
| `brown` | #53390b | Trade programme band, brown buttons, top-bar links. |
| `night` | #16181b | Footer bottom bar. |
| `whatsapp` | #25d366 | Buy on WhatsApp button only. |
| `destructive` | #d9534f | Errors, cart badge. |
| `background` / `surface` | #ffffff | Page and card surface. |
| `foreground` | #1f252c | Default text. |
| `primary` / `primary-foreground` | #000000 / #ffffff | Primary action fill and its text. |
| `secondary`, `border` | #e2dddb | Secondary surface, hairlines and input outlines. |
| `muted` / `muted-foreground` | #e2dddb80 / #4d4d4d | Soft panels, table header band; secondary text. |
| `accent`, `ring`, `primary-hover` | #b2902f | Accent, focus outline, primary hover fill. |

Spacing and shape tokens: `gutter-mobile` 10px, `gutter-desktop` 20px, `button-pad-y` 10px, `button-pad-x` 26px, `section-gap` 48px, `container-site` 1440px, `header-height-desktop` 108px, `radius-none` 0, `radius-card` 10px, `radius-full` 9999px.

## Typography

| Family | Weights | Use | Files |
| --- | --- | --- | --- |
| Nordique Pro | 400 | Headings, dialog titles, hero titles | `packages/tokens/fonts/nordique-pro-regular.woff` |
| Helvetica Neue | 300, 400 (700 in UI) | Body and UI | `packages/tokens/fonts/helvetica-neue-light.woff2`, `-regular.woff2` |

Stacks: `--font-sans` = "Helvetica Neue", Helvetica, Arial, "Noto Sans", sans-serif; `--font-display` = "Nordique Pro", "Helvetica Neue", Helvetica, Arial, sans-serif.

Scale (desktop): display 64/1.1, h1 56/1.15, h2 40/1.2, h3 32/1.25, h4 24/1.3 (all weight 400); lead 18, body 16 (weight 300), small 14, legal 12, eyebrow 14 uppercase with 2px tracking. Headings step down on tablet (32px) and mobile (24px).

**Font licence caveats.** Nordique Pro is licensed for web use up to 10,000 page views a month. The Helvetica Neue files were converted from desktop fonts: confirm Majeurs holds web licences for both before launch. Neither covers the naira sign (₦), so prices fall back to Arial.

## Buttons

Square, 1px border, `button-pad-y` x `button-pad-x` (10 x 26) padding, 14px bold uppercase, 1px tracking. `Button` variants: `primary` (black, gold on hover), `outline` (ink border, fills ink on hover), `secondary` (sand border), `ghost`, `onDark` (sand outline for dark backgrounds), `brown`, `whatsapp`. Size `sm` is 12px with 8 x 16 padding. `arrow` adds a 4px hover slide. Focus is a 2px gold outline. `CtaLink` is the link-first equivalent with extra marketing variants (light, outlineLight, hero, dark, text).

## Logo and favicons

`Logo` renders the wordmark as inline SVG: `variant="dark"` on light backgrounds, `"light"` on dark ones. Artwork ratio 653 x 101; use about 104px wide on mobile and 130 to 151px on desktop. Never recolour or add effects.

Favicons are in `packages/tokens/assets/favicons`: `majeurs-favicon-48.png` (48px; the original `favicon.ico` also carries 16 and 32), `majeurs-icon-200.png` (200px) and `majeurs-apple-icon-180.png` (180px). Black M on white.

## Components (38)

### Core (8)

| Component | What it is |
| --- | --- |
| `Button` | Square uppercase Majeurs button in seven variants, renders a link when href is set. |
| `Footer` | Black footer with link columns and a night bottom bar. |
| `Form` | Config-driven form with required and email validation. |
| `Logo` | Majeurs wordmark as inline SVG, dark or light. |
| `ProductCard` | Product tile with hover image swap, wishlist button and Add to Cart bar. |
| `SectionHeading` | Nordique Pro section heading that scales across breakpoints. |
| `StatusBadge` | Status label with a dot or a sand pill. |
| `Table` | Searchable, filterable, paged data table with loading, error and empty states. |

### Controls (13)

| Component | What it is |
| --- | --- |
| `Accordion` | Expandable list, one panel open at a time, gold on hover. |
| `Calendar` | Compact month grid date picker with keyboard navigation and sliding month change. |
| `Checkbox` | Native checkbox with inline label and black accent. |
| `Dialog` | Modal dialog with title, description, footer actions, focus trap and Escape. |
| `Input` | Single-line text field with optional leading icon and invalid state. |
| `Popover` | Anchored panel opened from a trigger. |
| `Radio` | Radio group for exclusive choices. |
| `Select` | Native select styled like Input, with chevron. |
| `Sheet` | Side sheet (left, right, top or bottom) with spring slide-in, for filters, details and carts. |
| `Skeleton` | Loading placeholder, sand at 50% and square. |
| `Switch` | On/off toggle, black when on. |
| `Tabs` | Underline or pill tabs with keyboard navigation. |
| `Textarea` | Multi-line text field matching Input. |

### Site (17)

| Component | What it is |
| --- | --- |
| `BlogCard` | Blog grid card with zooming 4:3 image and Read blog link. |
| `CartSummary` | Cart page sidebar: totals, coupon, checkout, WhatsApp and order assurances. |
| `CtaLink` | Link styled as a Majeurs button, or a bronze text link with arrow. |
| `CurrencySwitcher` | Header currency dropdown with flag and code. |
| `CustomizeCta` | Photo band with overlay, eyebrow, display line and arrow button. |
| `FilterSidebar` | Shop archive sidebar with search and category, price and material accordions. |
| `InnerCircleSignup` | Newsletter block with four-field sign-up form. |
| `MiniCart` | Right-hand cart drawer with quantity stepper, subtotal and empty state. |
| `MobileMenu` | Full-screen mobile menu with expanding Shop and More from Majeurs tiles. |
| `OrderSummary` | Checkout item list with quantity badges, coupon and totals. |
| `PageHero` | Title banner with photo, 50% overlay and centred Nordique Pro title. |
| `Pagination` | Numbered 32px squares; current page filled gold. |
| `SearchForm` | Site search bar with optional live suggestions. |
| `ShopNowBand` | Closing band with wood strip, framed Shop Now sign and button. |
| `SiteHeader` | Top bar plus sticky header with logo, nav and account, search, cart, currency and menu icons. |
| `SplitFeature` | Two-column image and text block. |
| `TrustStrip` | Heading over four icon, title and one-line columns. |
## Calendar

`Calendar` is a fixed, compact month picker (19rem wide, never stretches in flex or grid parents). The seven columns share the width equally, day cells are square with centred numbers, and days from the previous and next month are shown muted so every month fills six whole weeks. The header has previous and next month buttons either side of the month and year title (`aria-live="polite"`).

- Look: square corners, white surface, black fill for the selected day, a 1px ring on today, sand hover.
- Keyboard: arrow keys move the focused day, PageUp and PageDown change month, Home and End jump to the start and end of the week, Enter and Space select.
- Props: `value` / `defaultValue` (Date), `onChange(date)`, `month` / `defaultMonth` / `onMonthChange`, `min`, `max`, `weekStartsOn` (default 1, Monday), `className`. Days outside `min` and `max` are disabled.

```tsx
<Calendar min={new Date()} onChange={(d) => setDeliveryDate(d)} />
```

## Motion

Animation uses `framer-motion` (a peer dependency: `npm install framer-motion`). Every animated component is wrapped in `MotionConfig reducedMotion="user"`, so movement is switched off for visitors who ask for reduced motion. Durations are 150 to 300ms; physical elements use a spring (stiffness 380, damping 32).

| Component | Motion |
| --- | --- |
| `Sheet` | Panel springs in from its `side`; scrim fades; exit reverses. |
| `Dialog` | Scrim fade, panel scales 0.96 to 1 and rises 8px. |
| `Accordion` | Panel height and opacity animate; chevron rotates. |
| `Popover` | Fade, scale 0.97 and a small offset from the trigger. |
| `Tabs` | Active indicator slides between tabs (shared layout); panels cross-fade. |
| `Switch` | Thumb springs between positions. |
| `Calendar` | Month change slides horizontally in the direction of travel. |
| `MobileMenu` | Fades in, links stagger in, Shop expands by height. |
| `MiniCart` | Drawer springs in from the right; lines fade and collapse on removal. |
| `CurrencySwitcher` | Dropdown fades and scales; chevron rotates. |
| `SiteHeader` | Uses the `MobileMenu` and `CurrencySwitcher` motion. |

Not animated: `Button` (CSS transitions only), `Select` (native), `Pagination`, and static content on first paint. `Dialog`, `Sheet` and `MobileMenu` keep their roles and aria attributes from the first frame; after closing, the element leaves the DOM once the exit animation ends (under 300ms). `MobileMenu` and `MiniCart` take an `open` prop so their exit can play.

## Install

Animated components need `framer-motion` (>=11): `npm install framer-motion`. The CLI lists it as a dependency of each component that uses it.

Bootstrap the whole system, or take only what you need:

```bash
npx majeurs-ds init majeurs
npx majeurs-ds add majeurs Button Input Dialog
```

`add` copies the component folder plus everything in its `registryDependencies` (for example `SiteHeader` also brings `Logo`, `CurrencySwitcher` and `MobileMenu`) and `styles/base.css` where listed. You can also copy a folder by hand from `packages/majeurs/src/components/<Name>`: each has `<Name>.tsx`, `<Name>.css` and `meta.json` (description, dependencies, usage snippet).

In the monorepo, import directly:

```tsx
import "@majeurs/tokens/css/majeurs.css"; // tokens + @font-face
import "@majeurs/majeurs/styles.css";     // all component CSS (or import only what you use)
import { Button, Input } from "@majeurs/majeurs";
```

Components are React 18/19 and Next.js App Router ready. Files that use state or handlers start with `"use client"`; the rest are server-safe. No Tailwind, no CSS-in-JS. The only dependency beyond React is `framer-motion`, used by the animated components (see Motion).

## Theming

Set `data-theme="majeurs"` on `<html>` (it is also the `:root` default of `majeurs.css`):

```tsx
<html lang="en" data-theme="majeurs">
```

Override a token on any element to retheme a subtree, for example `style={{ "--ring": "var(--bronze)" }}`. Never hardcode a colour a token provides.

## Accessibility

Real buttons, links and labels; visible 2px gold focus ring; `Dialog` and `Sheet` trap focus, close on Escape and restore focus; `Tabs` use roving focus with arrow, Home and End keys; `Accordion`, `Popover`, `CurrencySwitcher` and `SearchForm` expose `aria-expanded` and listbox/combobox roles; every animation respects `prefers-reduced-motion`.

## Known source inconsistencies

From the audit of `majeurs-frontend` (relevant to this system):

1. **Body weight.** `globals.css` sets body, headings and links to 700 but only Light (300) and Regular (400) are loaded, so browsers fake bold. The type styles here record the intended 300 / 400.
2. **Docs vs code.** The repo's own design doc gives `gold-muted` as #9B8854 and primary hover as `bg-ink`, and container width as 1300px. The code uses #7A6A3F (AA-safe), `hover:bg-gold` and 1440px; this system follows the code.
3. **Two button systems.** The shadcn `components/ui/button.tsx` (32px, 12px text, soft hover) and the `btn` utility (the brand look) coexist. `Button` here follows `btn`.
4. **Hard-coded colours.** #1ebe5a (WhatsApp hover), #f4f1ea, #f8f6f2, #f7f4ef, #e4dccf, #fbe9e8, #c0392b and #ff0000 appear in components. Here WhatsApp hover is derived from the token and the cart badge uses `destructive`.
5. **Status colours.** `StatusBadge` amber, blue and indigo are Tailwind colours outside the brand palette (kept as-is).
6. **Radius.** The source mixes 22 `rounded-full`, 15 `rounded` and a few `rounded-md/xl` against 53 `rounded-none`.
7. **Table radius.** `DataTable` and its toolbar use 10px corners and the search box `rounded-xs`, against the square-corner rule.
8. **Form error red.** `customForm` uses Tailwind `red-500` / `red-700` for invalid borders and `destructive` for messages; `Input` uses `destructive` for both.
9. **Token names differ across repos.** Majeurs uses `black`, `sand`, `gold`; this system also maps them to shared semantic names (`primary`, `foreground`, `border`, `ring`, `muted`).
10. **Renditions, not copies.** Components were rebuilt from the TSX as dependency-free React: no Next.js `Link`, cart or wishlist state, no server paging, a simpler form validator, gradient placeholders instead of product photos. Original source is kept in `reference/source/majeurs-frontend`.
