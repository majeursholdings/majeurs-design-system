# Majeurs

**We build for scale.**

Majeurs Holdings runs three product surfaces that share one family but not one skin. Each is a theme in this system (`data-theme` on any element):

| Theme | Product | Repo | Look |
| --- | --- | --- | --- |
| `majeurs` | Customer platform: Majeurs site and shop | `majeurs-frontend` | Black, white, sand, gold. Square, uppercase buttons. Helvetica Neue and Nordique Pro. |
| `mande` | Customer platform: Mande marketplace, shop and dashboards | `mande-frontend`, `mande-shop` | Green primary, red secondary, cool greys. Rounded 8px buttons, sentence case. Inter. |
| `internal`, `internal-dark` | Internal tool: Sales and Production workflow (staff only) | `Sales-Production-Workflow-Tool` | Warm brown accent on warm off-white, with a dark mode. Rounded 6px bold buttons. Helvetica Now. |

See the **Platforms** card for all three side by side, and the Button, Table and Form cards for a theme switcher.

## Content fundamentals

- Voice: confident, restrained, built for volume and repeatability. Lead with capability and scale, not craft or origin.
- Customer-site buttons and eyebrows are UPPERCASE with letter-spacing. Mande and the internal tool use sentence case.
- Prices are preformatted in the shopper's currency, naira first ("From ₦611,178.93").

## Visual foundations (Majeurs customer site)

- **Black, white and sand.** Black carries actions and the footer; sand (`sand`, `sand-50`) is the band and border colour. Gold is the single accent and appears on hover, focus and links, not as a fill at rest.
- **Square everywhere.** Radius is 0 on buttons, cards, inputs and tables (`radius-none`). Use `radius-full` only for pills, avatars and icon dots.
- **Two fonts.** Nordique Pro (`display`) for headings, Helvetica Neue (`sans`) for everything else. Both ship in `fonts/`.
- **Flat.** No shadows are defined in the system. Hierarchy comes from sand bands, 1px sand borders and whitespace.
- **Layout.** Boxed at `container-site` (1440px) with 10px mobile and 20px desktop gutters. Breakpoints follow Elementor: tablet 768px, desktop 1025px.
- **Motion.** One easing, `cubic-bezier(0.22, 1, 0.36, 1)`; colour transitions 300 to 350ms, image zoom 700ms.

## Component inventory

All components are hand-written live renditions in `components/bundle.js` (namespace `Majeurs`). Unmodified source for every component in the four repos is in `components/src/all/` (see its `INDEX.md`).

### Controls (13)

| Component | What it is | Source |
| --- | --- | --- |
| `Input` | Text, icon and invalid states. Single-line control with a 44px height on Majeurs forms; Mande and Internal share the same field with themed radius. | `ui/input.tsx, customForm inputClass (Majeurs); mande-frontend ui/input.tsx; Sales forms/input.tsx` |
| `Textarea` | Multi-line text field; same border, focus and invalid treatment as Input. | `ui/textarea.tsx in each repo` |
| `Checkbox` | Checkbox with inline label, black accent on Majeurs, green on Mande, brown on Internal. | `ui/checkbox.tsx` |
| `Radio` | Radio group for exclusive choices such as delivery method. | `ui/radio-group.tsx` |
| `Switch` | On/off toggle. In Mande the on-state is red (secondary-700), not green: this follows the source. | `mande-frontend ui/switch.tsx, mande-shop ui/switch.tsx` |
| `Select` | Native-style select with chevron; the real components use Base UI Select/Combobox popups. | `ui/select.tsx, ui/combobox.tsx` |
| `Skeleton` | Loading placeholder. Majeurs: sand-50 and square; Mande: grey-300 rounded; Internal: muted. | `ui/skeleton.tsx` |
| `Dialog` | Modal dialog with title, description and footer actions. Corner radius differs per platform. | `mande-frontend ui/dialog.tsx; Sales common/modal.tsx` |
| `Sheet` | Side sheet for filters, details and carts; slides from the right by default. | `ui/sheet.tsx` |
| `Accordion` | Expandable FAQ list. Trigger hovers to the accent (gold, red or brown). | `mande-frontend ui/accordion.tsx` |
| `Popover` | Anchored panel opened from a trigger. | `ui/popover.tsx` |
| `Calendar` | Month grid date picker (react-day-picker in code). | `ui/calendar.tsx` |
| `Tabs` | Underlined tabs (default) or pill tabs; active accent follows the platform. | `mande-frontend ui/responsiveTabs.tsx` |

### Majeurs site (17)

| Component | What it is | Source |
| --- | --- | --- |
| `PageHero` | Title banner used at the top of WordPress-backed pages: full-width photo, 50% black overlay, centred Nordique Pro title in sand. | `majeurs-frontend/components/common/pageHero.tsx` |
| `TrustStrip` | Centred heading over four icon, title and one-line columns (customers, shipping, quality, support). | `majeurs-frontend/components/landing/trustStrip.tsx` |
| `SplitFeature` | Two-column block with an image on one side and eyebrow, heading, copy and buttons on the other. | `majeurs-frontend/components/landing/splitFeature.tsx` |
| `ShopNowBand` | Closing band: wood-grain strip with the showroom photo set into it, a framed Shop Now sign, then brand text and a button. | `majeurs-frontend/components/landing/shopNowBand.tsx` |
| `CtaLink` | Link rendered as a Majeurs button (primary, outline, light, outlineLight, small, hero) or a bronze text link with an arrow. | `majeurs-frontend/components/landing/ctaLink.tsx` |
| `BlogCard` | Blog grid card: 4:3 image that slowly zooms on hover, category line, two-line title and a Read blog link. | `majeurs-frontend/components/common/blogCard.tsx` |
| `SiteHeader` | Site header: beige top bar, then a sticky white bar with logo, centred nav and account, search, cart, currency and menu icons. | `majeurs-frontend/components/layout/header.tsx, layout/headerActions.tsx` |
| `MobileMenu` | Full-screen menu for tablet and mobile: stacked rows with dividers, Shop expands inline, plus a beige More from Majeurs block of tiles. | `majeurs-frontend/components/layout/mobileMenu.tsx` |
| `SearchForm` | Site search bar with optional live suggestions: a bordered field with square icon button, or a borderless header panel with an arrow button. | `majeurs-frontend/components/common/searchForm.tsx` |
| `CurrencySwitcher` | Header currency dropdown: flag, code and chevron; options list in a small bordered panel with the current currency in gold. | `majeurs-frontend/components/layout/currencySwitcher.tsx` |
| `InnerCircleSignup` | Centred newsletter block: kicker, display heading, intro, and a four-field sign-up form with a black Sign up button. | `majeurs-frontend/components/marketing/innerCircleSignup.tsx` |
| `CustomizeCta` | Photo band with 55% black overlay, eyebrow, display line and a black button with arrow. | `majeurs-frontend/components/marketing/customizeCta.tsx` |
| `Pagination` | Numbered 32px squares; the current page is filled gold, others have a sand border that turns gold on hover. | `majeurs-frontend/components/shop/pagination.tsx` |
| `MiniCart` | Right-hand cart drawer: item lines with quantity stepper and remove, subtotal, Checkout and View cart buttons, plus an empty state. | `majeurs-frontend/components/shop/miniCart.tsx` |
| `CartSummary` | Cart page sidebar: beige order summary box (totals, coupon, checkout, WhatsApp), then the order assurances list. | `majeurs-frontend/components/shop/cartSummary.tsx` |
| `FilterSidebar` | Shop archive sidebar: search field, accordions for category, price and material, and a black Reset filter button. | `majeurs-frontend/components/shop/filterSidebar.tsx` |
| `OrderSummary` | Checkout item list with quantity badges, coupon field and a totals list ending in a bold total with currency code. | `majeurs-frontend/components/checkout/orderSummary.tsx` |

### Mande platform (17)

| Component | What it is | Source |
| --- | --- | --- |
| `MandeUserAvatar` | A circular avatar showing a user's photo or, failing that, their initials. | `mande-frontend/components/ui/userAvatar.tsx` |
| `MandeDashboardSidebar` | The fixed-width left navigation of every Mande dashboard: logo, sections with optional sub-pages, Logout and the platform name. | `mande-frontend/components/ui/dashboardSidebar.tsx` |
| `MandeTopbarControls` | The controls at the right of the dashboard top bar: a notification bell with an unread dot and the profile card that opens the user menu. | `mande-frontend/components/ui/topbarControls.tsx` |
| `MandeDashboardFrame` | The shell of every Mande dashboard: sidebar on the left, a column with the top bar above, and the page on a light grey ground. | `mande-frontend/components/ui/dashboardFrame.tsx` |
| `MandeJobCard` | A job listed as a card: photo, title, meta line, two-line description, pay and duration, with a status or action beside the pay. | `mande-frontend/components/ui/jobCard.tsx` |
| `MandeJobCardSkeleton` | A job card's loading state: same frame as MandeJobCard with grey blocks for the photo, title, meta, description, pay, duration and action. | `mande-frontend/components/ui/jobCardSkeleton.tsx` |
| `MandeListPrice` | The struck-through usual price shown beside a plan's current price while an offer applies. | `mande-frontend/components/ui/listPrice.tsx` |
| `MandeNotificationsList` | The notifications list shown in the bell's dropdown on desktop and full screen on phones, the same on both platforms. | `mande-frontend/components/ui/notificationsList.tsx` |
| `MandeOverviewCard` | A statistic card: an icon tile beside a label and a large number, an optional line with a coloured dot and a second figure, and a "See in details" link. | `mande-frontend/components/common/overviewCard.tsx` |
| `MandePlatformErrorView` | The error boundary screen for a dashboard page: it says what failed, shows the error, and offers retry, reload and a way home. | `mande-frontend/components/common/platformErrorView.tsx` |
| `MandeResponsiveTabs` | Page sections as a row of tabs on wide screens and a dropdown on narrow ones. | `mande-frontend/components/ui/responsiveTabs.tsx` |
| `MandeBreadcrumbs` | Shows where a page sits in the shop; the last crumb is the page itself and is not a link. | `mande-shop/components/layout/breadcrumbs.tsx` |
| `MandeCartLink` | The header's cart icon link with a count badge for items in this browser's cart. | `mande-shop/components/layout/cartLink.tsx` |
| `MandeAccountMenu` | The header's account link: the signed-in customer's initials in a circle, or a user icon labelled "Sign in". | `mande-shop/components/layout/accountMenu.tsx` |
| `MandeShopHeader` | The shop's top bar on dark green: logo with a "Shop" pill, a Sellers link, and icon links for search, wishlist, cart and account. | `mande-shop/components/layout/header.tsx` |
| `MandeShopFooter` | The shop footer: a one-line description and four links on dark green. | `mande-shop/components/layout/footer.tsx` |
| `MandeShopProductCard` | A product tile for shop listings: square image with wishlist heart, title, seller, rating, price and an add-to-cart button. | `mande-shop/components/products/productCard.tsx` |

### Internal tool (18)

| Component | What it is | Source |
| --- | --- | --- |
| `InternalBadge` | Status pill with a leading dot, plus a dotless Chip for categories and materials. | `Sales-Production-Workflow-Tool/components/common/badge.tsx` |
| `InternalCard` | Panel with a hairline border, 10px radius and 20px padding; `flush` removes padding for content that fills the card, such as a table. | `Sales-Production-Workflow-Tool/components/common/card.tsx` |
| `InternalOverviewCard` | One bordered strip of headline figures separated by hairline dividers, with optional notes, trend lines and warning or danger tints. | `Sales-Production-Workflow-Tool/components/common/overViewCard.tsx` |
| `InternalModal` | Centered dialog in two forms: a destructive confirm dialog (warning icon, Cancel, optional alternative, filled danger button) and a plain dialog for a short form. | `Sales-Production-Workflow-Tool/components/common/modal.tsx` |
| `InternalDrawer` | Right-hand panel, 560px wide, with a title block, scrolling body and a pinned footer, used for add, edit and view flows. | `Sales-Production-Workflow-Tool/components/common/drawer.tsx` |
| `InternalSegmentedControl` | Small toggle group: muted track, active segment shown as a bordered surface with bold text. | `Sales-Production-Workflow-Tool/components/common/segmented-control.tsx` |
| `InternalThemeToggle` | Light / Dark / System choice built from the segmented control. | `Sales-Production-Workflow-Tool/components/common/theme-toggle.tsx` |
| `InternalFollowUpMenu` | Secondary "Follow up" button that opens a menu of Email, WhatsApp (marked Preferred) and Call, with an optional link to the thing being followed up. | `Sales-Production-Workflow-Tool/components/common/followUpMenu.tsx` |
| `InternalProgressOverlay` | Blocking progress panel with title, percentage, a progress bar and a count line, for imports and bulk updates that must not be interrupted. | `Sales-Production-Workflow-Tool/components/common/progressOverlay.tsx` |
| `InternalSidebar` | Desktop navigation: logo and Quote tool label, notifications bell, collapse toggle, grouped role-based links with waiting counts, and a footer with Settings, Dark mode switch and the signed-in user. | `Sales-Production-Workflow-Tool/components/layout/sidebar.tsx` |
| `InternalMobileNav` | Phone layout: 56px top bar with wordmark and bell, a bottom tab bar of four role tabs plus More, and a bottom sheet holding the remaining links and the sidebar footer. | `Sales-Production-Workflow-Tool/components/layout/mobileNav.tsx` |
| `InternalPageTitle` | Page header: optional breadcrumb trail, 28px display title with an optional status badge, a grey description line and right-aligned action buttons. | `Sales-Production-Workflow-Tool/components/layout/pageTitle.tsx` |
| `InternalPageWrapper` | Vertical stack with a 24px gap that holds a page's title, cards and sections. | `Sales-Production-Workflow-Tool/components/layout/pageWrapper.tsx` |
| `InternalDatePicker` | Date field that shows the month in words ("12 Apr 2026") and opens a calendar with day, month and year views. | `Sales-Production-Workflow-Tool/components/forms/datePicker.tsx` |
| `InternalPasswordChecklist` | Live list of password rules that turn green with a tick as each is met. | `Sales-Production-Workflow-Tool/components/forms/passwordChecklist.tsx` |
| `InternalInput` | Labelled text field, select, textarea and search box with a hint or error line underneath. | `Sales-Production-Workflow-Tool/components/forms/input.tsx` |
| `InternalStockIndicator` | Available quantity with an Out or Low badge and an "N in stock, M reserved" line underneath. | `Sales-Production-Workflow-Tool/components/inventory/inventoryTable.tsx (Available column)` |
| `InternalQuoteLineItem` | Quote item card: expand toggle, name and description line, quantity stepper, price with its cost and markup breakdown, and a remove button; expands to a parts table. | `Sales-Production-Workflow-Tool/components/quotes/builder/itemsStep.tsx` |


## Platforms: what differs

| | Majeurs (customer) | Mande (customer) | Internal tool |
| --- | --- | --- | --- |
| Primary | `black` #000000, gold on hover | green #08783e, 80% on hover | brown #6e4022, hover #502a10 (dark: #d19c7d) |
| Secondary | sand #e2dddb | red #8c3232 | surface with `border-control` outline |
| Background | white | white, mist greys | warm off-white #faf9f8 (dark #14110e) |
| Button shape | square, 14px bold uppercase, 1px tracking, 10x26 padding | 8px radius, 14px/500, 32px tall | 6px radius, 14px bold, 40px tall (32px small) |
| Focus | 2px gold outline | 3px green ring at 50% | 2px brown outline, 2px offset |
| Corners elsewhere | square (tables 10px) | 10px cards | 10px cards, 4px chips |
| Type | Helvetica Neue 300/400, Nordique Pro for headings | Inter | Helvetica Now Text 400/500/700, Display 500/700 |
| Dark mode | none | `.dark` token set exists in code | yes (`data-theme="dark"` in code) |
| Favicon | black M on white | green and red marks | charcoal shield, grey M |

Rules of thumb: customer-facing surfaces never use the internal brown; the internal tool never uses gold as a fill (it is decorative only); Mande green is not a Majeurs colour.

## Favicons

All are in the **Favicons** asset group.

- **Majeurs:** `favicon.ico` (16/32/48), `icon.png` 200px, `apple-icon.png` 180px. Black M on white.
- **Mande:** SVG source (`#0ea255` green, `#c83b38` red), 84px PNG, and the shop's 16px `favicon.ico`. The `mande-frontend` `favicon.ico` is 258 KB, which is far too heavy for a favicon; regenerate it from the SVG.
- **Internal tool:** 32px `favicon.ico`, plus `logo-icon.svg` and black/white PNG marks.

## Fonts

| Family | Used by | Files here |
| --- | --- | --- |
| Nordique Pro Regular | Majeurs headings, internal wordmark | `fonts/nordique-pro-regular.woff` |
| Helvetica Neue Light, Regular | Majeurs body and UI | `fonts/helvetica-neue-*.woff2` |
| Helvetica Now Text Regular, Medium, Bold | Internal tool body and UI | `fonts/HelveticaNowText-*.woff2` |
| Helvetica Now Display Medium, Bold | Internal tool h1, h2, totals | `fonts/HelveticaNowDisplay-*.woff2` |
| Inter | Mande (loaded from Google Fonts in code) | none: hosted |

The Sales repo carries 38 Helvetica Now files; only the five weights the app loads are included.

## Buttons (the `btn` utility, Majeurs theme)

Square, 1px border, `button-pad-y` x `button-pad-x` padding, 14px uppercase, 1px tracking. Colours are added by the consumer:

| Variant | Classes in code |
| --- | --- |
| Primary | `border-black bg-black text-white hover:border-gold hover:bg-gold` |
| Outline | `border-ink text-ink hover:bg-ink hover:text-sand` |
| On dark | `border-sand text-sand hover:bg-sand hover:text-ink` |
| WhatsApp | `border-whatsapp bg-whatsapp text-white hover:bg-[#1ebe5a]` |

Link buttons (`PrimaryLink`) add a `MoveRight` icon that slides 4px on hover.

## Components

Button, Logo, SectionHeading, StatusBadge, ProductCard, Footer, Table and Form. The complete original table and form code (about 4,700 lines of TSX: `customTable`, `customForm` and the shadcn `ui` pieces they use) is kept under `components/src/` for reference; it needs Next.js, Base UI and react-hook-form to run. Load `bundle.css` after the tokens, then use `window.Majeurs.<Name>`. See each component's README for usage.

## Assets

`assets/Logos/`: Majeurs wordmark in black (light backgrounds) and white (dark backgrounds or hero). Source artwork 653 x 101; render 104px wide on mobile, about 130px on desktop. Never recolour or add effects. Mande wordmarks (black, white) are in the same group.

## Not synced / needs a decision

Found while reading the code. These are real inconsistencies, listed rather than silently fixed:

1. **Body weight.** `globals.css` sets body, headings and links to `font-weight: 700`, but only Light (300) and Regular (400) files are loaded, so the browser fakes bold. The comment says the live site uses Light. The type styles here record the intended 300 / 400.
2. **Docs vs code.** `docs/DESIGN_SYSTEM.md` still gives `gold-muted` as #9B8854 and primary hover as `bg-ink`; the code uses #7A6A3F (AA-safe) and `hover:bg-gold`. Container width is documented as 1300px; the code is 1440px.
3. **Two button systems.** `components/ui/button.tsx` (shadcn: 32px high, 12px text, soft hover) and the `btn` utility (brand look) coexist. Pages mostly use `btn`.
4. **Hard-coded colours.** #1ebe5a (WhatsApp hover), #f4f1ea, #f8f6f2, #f7f4ef, #e4dccf, #fbe9e8, #c0392b, #ff0000 appear in components instead of tokens.
5. **Status colours.** `StatusBadge` uses Tailwind amber, blue and indigo, which are outside the brand palette.
6. **Radius.** 22 `rounded-full`, 15 `rounded` and a few `rounded-md/xl` against 53 `rounded-none`.
7. **Fonts and licences.** Nordique Pro is licensed for web use up to 10,000 page views a month. The Helvetica Neue files were converted from desktop fonts and the Helvetica Now files come from the Sales repo: confirm Majeurs holds web licences for both before launch. Keep this artifact private. Neither Nordique nor Helvetica covers the naira sign, so prices fall back to Arial.
8. **Components are hand-written renditions.** Button, Logo, SectionHeading, StatusBadge, ProductCard, Footer, Table and Form were rewritten from the TSX (not built from it), so they match the look but not the code: no Next.js links, cart or wishlist state, no server-side table paging, a simpler form validator, colour blocks for product photos. About 90 other components are not included.
9. **Table radius.** `DataTable` and its toolbar use `rounded-[10px]` and the search box `rounded-xs`, against the square-corner rule.
10. **Form error red.** `customForm` uses Tailwind `red-500` / `red-700` for invalid borders and `destructive` for messages.
11. **Tokens differ by name across repos.** Majeurs uses `black`, `sand`, `gold`; Mande uses shadcn names (`primary`, `muted`) over a Tailwind-style scale; the internal tool uses `bg-page`, `fg`, `line`. This system maps them onto shared semantic names (`primary`, `foreground`, `border`, `ring`, `muted`).
12. **Mande vs internal button class.** Mande uses the shadcn `rounded-button` with `font-medium`; the internal tool a custom `buttonClasses()` with `font-bold`. Neither matches the Majeurs `btn`.
13. **Not examined in depth:** `mande-backend`, `mande-cms-sanity`, `email-templates` (no UI tokens found).

Sources (read 19 Dec 2026, default branches): `majeursholdings/majeurs-frontend`, `mande-frontend`, `mande-shop`, `Sales-Production-Workflow-Tool`.
