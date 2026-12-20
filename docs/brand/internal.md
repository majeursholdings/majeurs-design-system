# Internal tool brand guide (Sales and Production workflow)

**We build for scale.**

This guide covers the Majeurs staff-only Sales and Production workflow tool: quotes, clients, job cards, inventory, purchasing, pricing and team access, used on desktop and on phones by sales, production and administration staff. It describes how the tool looks, sounds and behaves, with rules you can check a design against. It is standalone. Tokens, components and install steps are in the Internal tool system document (`docs/internal.md`); this guide is about using them well.

> **How to read the rules.** Everything stated as a fact (hex values, sizes, fonts, radii, motion) is read from the shipped tokens and components. Rules marked ◇ are guidance written for this guide (clear space, copy examples, proportions) and are for the brand owner to confirm.

## 1. The brand at a glance

| | |
| --- | --- |
| Personality | Calm, dependable, efficient. The tool disappears so the work stays in front. |
| Look | Warm off-white surfaces, hairline borders, one warm brown for action. Dense, with a full dark mode. |
| Sound | Terse and factual. Labels, numbers and statuses, not sentences. |
| Tagline | **We build for scale.** |
| Audience | Staff only. Never customer-facing. |

Four ideas hold the tool together:

1. **Calm and dense.** Show a lot of information without noise: hairline borders, 10px cards, 6px controls, no decoration.
2. **One primary action per view.** The solid brown button is the one thing to do here. Everything else is secondary, ghost or danger.
3. **Colour is never the only signal.** Every status has a word; every error has a message.
4. **Tokens, not hex.** Components read CSS variables, so the light and dark themes stay in step.

## 2. Logo

- The mark is a **charcoal shield with a grey M**. Use the `Logo` component: `variant="mark"` (for example in the collapsed sidebar) or `variant="wordmark"` (MAJEURS lettering that follows `currentColor`).
- Sizes: mark about 36px; wordmark about 104px wide. ◇ Keep at least 24px for the mark and 80px for the wordmark.
- ◇ Clear space: leave space around the mark equal to half its height.
- Assets: `internal-favicon-32.png`, `internal-logo-icon.svg` (source), `internal-logo-icon-black.png`, `internal-logo-icon-white.png`. On very dark backgrounds use the white PNG.
- The brand gold `#b5933e` and charcoal `#373435` are for artwork (the mark) only.

| Do | Don't |
| --- | --- |
| Use the mark when space is tight, the wordmark when there is room. | Use both next to each other in the same header. |
| Let the wordmark follow the text colour so it works in dark mode. | Hard-code the wordmark to black or white. |
| Use the white PNG on very dark backgrounds. | Place the grey-and-charcoal mark on a dark brown fill. |
| Use the supplied files. | Recolour the mark, add gold fills or effects. |

## 3. Colour

### Palette (light and dark)

| Role | Token | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| Action | `primary` | `#6e4022` | `#d19c7d` | The one primary button per view. |
| Action hover | `primary-hover` | `#502a10` | `#f1ccb7` | Hover fill. |
| Text on action | `primary-foreground` | `#fefdfd` | `#14110e` | Label on the primary button. |
| Page | `background` | `#faf9f8` | `#14110e` | Warm off-white page / near-black page. |
| Card | `surface` | `#fefdfd` | `#211d1a` | Cards, inputs, table bodies. |
| Text | `foreground` | `#211d1a` | `#faf9f8` | Body and headings. |
| Secondary text | `muted-foreground` | `#514c47` | `#d8d4d0` | Supporting text. |
| Tertiary text | `foreground-tertiary` | `#69645d` | `#aea8a2` | Placeholders, captions. |
| Soft fill | `muted` / `secondary` | `#f4f2f1` | `#393530` | Table header band, ghost hover base. |
| Line | `border` | `#e8e6e3` | `#393530` | Hairlines and dividers. |
| Strong line | `border-strong` | `#d8d4d0` | `#514c47` | Stronger dividers. |
| Control edge | `border-control` | `#857f79` | `#857f79` | Secondary buttons and inputs (3:1). |
| Selected | `accent` / `accent-subtle` | `#ffefe6` | `#321503` | Tint behind active items. |
| Accent text | `accent-text` | `#6e4022` | `#f1ccb7` | Links and accent-coloured text. |
| Focus | `ring` | `#a97150` | `#d19c7d` | 2px focus outline. |
| Error | `destructive` | `#8f141b` | `#fb7f77` | Danger-solid buttons, error text. |

### Status colours

`StatusBadge` has five tones: neutral, info, success, warning and danger. Each coloured tone has three tokens: a subtle background, a foreground and a line. ◇ The "Use" column maps typical workflow statuses to tones and is a proposal.

| Status | Subtle (light) | Foreground (light) | Line (light) | Use |
| --- | --- | --- | --- | --- |
| Success | `#e4f9e8` | `#005e28` | `#b1e4ba` | Delivered, paid, complete. |
| Warning | `#fff1db` | `#674600` | `#f4cf96` | In progress, awaiting, low stock. |
| Danger | `#ffeeed` | `#8f141b` | `#ffc4be` | Cancelled, failed, overdue. |
| Info | `#eaf4ff` | `#004f8a` | `#b5d9ff` | Shipped, notes, information. |
| Neutral | `#f4f2f1` | `#211d1a` | `#e8e6e3` | Draft, not started. |

Dark mode has its own value for every token (for example success foreground `#b1e4ba` on `#001705`). Always use the token; never reuse a light hex in dark mode.

◇ Proportions: neutrals about 90%, brown about 6%, status colours about 4%.

### Contrast (measured)

| Pair | Ratio | Verdict |
| --- | --- | --- |
| Text on page (light) | 15.9 | Use freely. |
| Text on page (dark) | 17.9 | Use freely. |
| Primary label on brown | 8.6 | Primary button. |
| Secondary text on page | 8.1 | Supporting text. |
| Accent text on accent tint | 7.8 | Selected items. |
| Brown on dark page (dark mode primary) | 7.9 | Dark primary button. |
| Success / warning / danger / info text on its tint | 7.2 to 8.2 | All four meet AA. |
| Tertiary text on surface | 5.8 | Placeholders and captions (AA). |
| Control edge on surface | 3.9 | Meets 3:1 for field and button edges. |
| Focus ring on page | 3.9 | Meets 3:1. |
| **Hairline border on surface** | **1.2** | **Decorative divider only, never the edge of a control.** |
| **Brand gold on white** | **2.9** | **Fails. Artwork only; never a fill or text colour.** |

| Do | Don't |
| --- | --- |
| Use the brown primary button once per view. | Make several buttons brown, or tint secondary actions brown. |
| Use status tokens (subtle + foreground + line) together. | Mix a status foreground with a different status background. |
| Pair every status colour with its word. | Show status by colour or dot alone. |
| Use `border-control` for inputs and secondary buttons. | Use the hairline `border` for a field edge. |
| Read colours from tokens so dark mode follows. | Hard-code hex values or invert colours for dark mode. |
| Keep gold and charcoal in the logo artwork. | Use gold as a fill, a highlight or a link colour. |

## 4. Typography

| Family | Weights | Use |
| --- | --- | --- |
| **Helvetica Now Text** | 400, 500, 700 | Body, controls, labels, buttons. |
| **Helvetica Now Display** | 500, 700 | Page title, h2, totals, modal titles. |

Fallback: Helvetica, Arial, sans-serif.

| Style | Size / line height | Weight |
| --- | --- | --- |
| h1 (page title) | 28px / 1.15, -0.01em | 700 Display |
| Total (overview figures) | 24px / 1.2 | 700 Display |
| h2 | 20px / 1.25 | 700 Display |
| h3 | 16px / 1.3 | 700 Text |
| Body | 14px | 400 Text |

Font licence: the Helvetica Now licence must be confirmed for web use. The font files are not part of the public repository or registry; the tool falls back to Helvetica or Arial.

| Do | Don't |
| --- | --- |
| Use Display for page titles, totals and modal titles. | Use Display for table text or buttons. |
| Show totals large and bold so they scan quickly. | Bury key figures in body-size text. |
| Keep body at 14px; captions in the tertiary colour. | Go below 12px, or use grey on grey for captions. |
| Use sentence case. | Use ALL CAPS for labels or buttons. |

## 5. Shape, spacing and layout

- **Radius:** controls and buttons 6px; chips and small segments 4px; cards, tables, modals, drawers and menus 10px; pills and avatars fully round.
- **Height:** controls 40px (36px for the compact date field); small buttons 32px.
- **Spacing:** page stack gap 24px; card padding 20px (header 16px 20px); drawer padding 20px 24px.
- **Density:** prefer tables and lists over cards for lists of records; keep row height compact and consistent.
- **Mobile:** the same system works on phones; navigation moves to a sheet and tables scroll or collapse to rows.

| Do | Don't |
| --- | --- |
| Use the 6px / 10px radius pair consistently. | Mix square and heavily rounded corners. |
| Use tables for records and cards for summaries. | Turn every list into large cards. |
| Keep one consistent page frame: header, content stack, 24px gaps. | Reflow the frame between pages. |
| Put the primary action top-right of the page or the dialog footer. | Scatter primary actions through the page. |

## 6. Buttons and controls

6px radius, 14px bold, sentence case, no letter spacing; 40px (md) or 32px (sm); icon-only buttons are square.

| Variant | Look | When |
| --- | --- | --- |
| `primary` | Solid brown | The one main action in the view. |
| `secondary` | Surface fill, control edge | Supporting actions. |
| `ghost` | Transparent, soft hover | Toolbars, low-emphasis actions. |
| `danger` | Outlined in danger line, danger text | Destructive actions. |
| `dangerSolid` | Filled `destructive` | Rare, for final confirmations. |

Disabled shows a muted fill with tertiary text. Focus is a 2px ring with a 2px offset.

| Do | Don't |
| --- | --- |
| Use `danger` for delete, then `dangerSolid` only in the confirmation. | Use brown for delete or red for save. |
| Say what the button does: Save quote, Mark as shipped. | Use "OK" or "Submit". |
| Disable and explain: "Add a client to continue". | Leave a disabled button without a reason. |
| Confirm destructive actions in a dialog that names the item. | Delete on a single click. |

## 7. Motion

Fast and quiet: fades and small slides for menus and popovers, a spring for drawers, sheets and modals, a sliding thumb for segmented controls, a smooth collapse for the sidebar. Everything stops under `prefers-reduced-motion`.

| Do | Don't |
| --- | --- |
| Animate open, close and selection change. | Animate tables loading in, or loop animations. |
| Keep it under 300ms. | Make staff wait for an animation to finish. |
| Use the progress overlay for work over a couple of seconds. | Show a blocking spinner for quick actions. |

## 8. Voice and tone

**Terse, factual, specific.** Staff are mid-task. Name the thing, give the number, state the status. ◇ No exclamation marks, no jokes, no marketing language.

| Instead of | Write ◇ |
| --- | --- |
| "Oops! We couldn't find that." | "Quote MJ-1042 not found." |
| "Are you sure?" | "Cancel quote MJ-1042? The client will not be notified." |
| "Something went wrong." | "Could not save. Check the required fields and try again." |
| "Submit" | "Save quote" |
| "Nothing here yet 🎉" | "No quotes yet. Create a quote." |

Rules:

- **Identifiers** are shown in full and in a consistent format (MJ-1042).
- **Money** uses ₦ with thousands separators (₦2,450,000); dates are unambiguous (19 Dec 2026).
- **Statuses** ◇ use one fixed set of words, for example Draft, Sent, In progress, Shipped, Delivered, Cancelled, each always with the same tone. Do not invent synonyms.
- **Errors** name the field or record and the fix. **Empty states** give the next action.
- The tagline is **We build for scale.**

| Do | Don't |
| --- | --- |
| Use the same status words everywhere. | Say "Done" on one screen and "Delivered" on another. |
| State consequences before destructive actions. | Hide consequences behind "Are you sure?". |
| Write labels as nouns or short verb phrases. | Write full sentences in labels and column headers. |

## 9. Accessibility

- Text meets 4.5:1 (3:1 for large text) in both themes; control edges and focus rings meet 3:1.
- Focus is always visible: 2px ring with 2px offset.
- Real buttons, labels and headings; menus, tabs, dialogs, drawers and the date picker work by keyboard; overlays trap focus, close on Escape and restore focus.
- Colour is never the only signal: status badges carry text; required and error states carry text and an icon or message.
- Reduced motion is respected.
- The tool is used on phones: touch targets stay at least 32px tall, 40px for primary controls.

## 10. Quick checklist

Before an Internal tool screen ships, check that:

- [ ] There is exactly one brown primary button in the view.
- [ ] Every status shows its word as well as its colour.
- [ ] Field and secondary-button edges use `border-control`.
- [ ] No hard-coded hex values; the screen works in light and dark.
- [ ] Gold and charcoal appear only in the logo.
- [ ] Records are in a table, summaries in cards, radius 6 / 10.
- [ ] Destructive actions use `danger` and confirm with the record named.
- [ ] Copy is terse, uses the fixed status words and ₦ with separators.
- [ ] The tagline reads **We build for scale.**

## 11. Assets

| Asset | File |
| --- | --- |
| Favicon 32px | `internal-favicon-32.png` |
| Mark (source) | `internal-logo-icon.svg` |
| Mark, black / white | `internal-logo-icon-black.png`, `internal-logo-icon-white.png` |
| Logo | `Logo` component (`@majeurs/internal`) |
| Tokens | `tokens/internal.css` (`npx majeurs-ds init internal`) |
