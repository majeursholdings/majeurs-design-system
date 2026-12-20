# Mande brand guide (customer platform)

**We build for scale.**

This guide covers Mande: the marketplace, the shop and the manufacturer, admin and super-admin dashboards. It describes how the brand looks, sounds and behaves, with rules you can check a design against. It is standalone. Tokens, components and install steps are in the Mande system document (`docs/mande.md`); this guide is about using them well.

> **How to read the rules.** Everything stated as a fact (hex values, sizes, fonts, radii, motion) is read from the shipped tokens and components. Rules marked ◇ are guidance written for this guide (clear space, colour proportions, copy examples) and are for the brand owner to confirm.

## 1. The brand at a glance

| | |
| --- | --- |
| Personality | Clear, capable, calm. A tool people rely on to run their work. |
| Look | White and cool-grey surfaces, one confident green, a deep red for state. Rounded and light. |
| Sound | Plain, helpful and direct. Sentence case. |
| Tagline | **We build for scale.** |
| Surfaces | Public website, shop (header, footer, product cards), manufacturer, admin and super-admin dashboards. |

Three ideas hold the brand together:

1. **Green leads, red answers.** Green is the action: buttons, links, focus. Red marks state: the active tab, the selected row, an "on" switch, an unread dot.
2. **Rounded and calm.** Corners are soft (8 to 18px) and surfaces are quiet: 1px borders, cool-grey grounds, very light shadows.
3. **Sentence case.** Buttons, labels and headings are written the way you would say them.

## 2. Logo

- The logo comes in two single-colour versions: black for light backgrounds and white for dark green (the shop header). The favicon carries the green and red marks.
- The `Logo` component inlines the SVG (`<Logo variant="white" />`) or renders the letter-spaced text wordmark (`<Logo format="text" />`) in the sidebar, mobile top bar and shop header.
- Favicon mark colours: green `#0ea255` and red `#c83b38`. They belong to the favicon only; do not use them as UI colours.
- ◇ Clear space: keep free space around the logo equal to the height of the mark. ◇ Do not use it smaller than 24px tall.
- Favicons: `mande-favicon.svg`, `mande-favicon-84.png`, and `mande-shop-favicon-16.png` for the shop.

| Do | Don't |
| --- | --- |
| Use the black logo on white or mist, the white logo on dark green. | Put the black logo on dark green or the white logo on light grey. |
| Keep the logo single-colour and the favicon marks green and red exactly as supplied. | Recolour the logo or favicon, or add effects. |
| Use the text wordmark in tight spaces (sidebar, mobile). | Typeset the name yourself in another font. |
| Regenerate the `.ico` from the SVG. | Ship the old oversized `favicon.ico`. |

## 3. Colour

### Palette

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Primary | `primary` | `#08783e` | Primary buttons, selected date, focus ring, links. |
| Primary hover | `primary-hover` | `#08783e` at 80% | Hover fill. |
| Tint | `accent` / green 50 | `#ebf8f0` | Soft green behind selected or active items. |
| Green scale | 500 / 700 / 900 | `#34a96c` / `#08783e` / `#0c4d2b` | Illustration and depth; 700 is the brand green. |
| Secondary | `secondary` | `#8c3232` | Secondary button, "on" state, active tab underline, unread dot. |
| Error | `destructive` | `#dc2626` | Errors, invalid fields. |
| Warning | warning 600 | `#d97706` | Warning badges and icons. |
| Text | `foreground` | `#171717` | Body text. |
| Secondary text | `muted-foreground` | `#64748b` | Supporting text, placeholders. |
| Surface | `background` / `surface` | `#ffffff` | Page and cards. |
| Ground | `muted` | `#f4f5f6` | Table header, hover, skeleton. |
| Mist | mist 100 / 950 | `#f0f4f2` / `#1d2522` | Cool-grey ground and deep ink. |
| Line | `border` | `#e2e8f0` | 1px borders. |
| Favicon only | logo green / red | `#0ea255` / `#c83b38` | The favicon marks. |

◇ Proportions on a typical screen: white and grey about 80%, green about 12%, red about 3%, other 5%.

### Contrast (measured)

| Pair | Ratio | Verdict |
| --- | --- | --- |
| Text `#171717` on white | 17.9 | Use freely. |
| White on red `#8c3232` | 8.0 | Secondary buttons. |
| White on green `#08783e` | 5.6 | Primary buttons. |
| Green on tint `#ebf8f0` | 5.1 | Selected items. |
| Muted text on white | 4.8 | Supporting text (AA). |
| White on error red | 4.8 | Error buttons and badges. |
| **Muted text on `#f4f5f6`** | **4.4** | **Just under AA for body text; use the foreground colour on grey grounds.** |
| **Warning orange on white** | **3.2** | **Fails for text; use as an icon or badge fill with dark text.** |
| **Light green `#34a96c` on white** | **3.0** | **Fails for text; illustration only.** |
| **Border `#e2e8f0` on white** | **1.2** | **Decorative divider only; fields need a stronger edge (see below).** |

◇ Field edges: input borders carry meaning (this is a field), so WCAG asks for 3:1 against the surface. The shipped field border is 1.2:1. Recommendation for the brand owner: a field border of at least 3:1 (for example `#64748b`, 4.8:1), keeping the lighter border for cards and dividers.

| Do | Don't |
| --- | --- |
| Make the main action green; one primary per view. | Make the main action red, or use two green buttons side by side. |
| Use red only to mark state: active, on, unread. | Use red as decoration or for error (errors use the error red). |
| Use the green tint for selected rows and active items. | Fill large areas with saturated green. |
| Put text on the foreground, muted or white-on-green pairings above. | Put muted text on a grey ground, or orange text on white. |
| Use the favicon green and red only in the favicon. | Reuse the favicon green or red as button colours. |
| Stay inside the Mande palette. | Introduce new accent colours (blue links, purple tags). |

## 4. Typography

| Use | Family | Weights |
| --- | --- | --- |
| Everything | **Inter** | 400, 500, 600, 700 (800 for the wordmark) |

Body 14/1.5; buttons 14/500; table headers 12/600 uppercase; headings 20 to 24/600; stat numbers 24/600. Money is set in naira (`₦`); Inter covers the sign.

Inter is not shipped with the tokens. The host app loads it (for example with `next/font/google`) and maps it to `--font-mande-sans`; without it the stack falls back to the system UI font. Inter is licensed under the SIL Open Font License, so it can be self-hosted.

| Do | Don't |
| --- | --- |
| Use sentence case for buttons, labels and headings. | Uppercase buttons or headings (table headers are the one exception). |
| Use 600 for headings and 500 for buttons. | Use 800 outside the wordmark, or mix in a second font. |
| Keep body copy at 14px or larger. | Set body text below 12px. |
| Right-align money and numbers in tables. | Left-align figures, or drop the ₦. |

## 5. Shape, spacing and layout

- **Radii:** 8px buttons, fields and calendar days; 10px toolbars, tables, popovers; 12px dialogs; 14px job and product cards; 18px overview and error cards; full for avatars and badges.
- **Spacing steps:** 4, 8, 12, 16, 24, 32px. Dashboard main area pads 32px; sidebar is 248px; top bar is 76px.
- **Depth:** 1px borders and mist grounds first, very light shadows second.
- **Heights:** buttons are 32px (small 28px, large 36px).

| Do | Don't |
| --- | --- |
| Use the radius that matches the element (8 for controls, 10 for panels, 14 to 18 for cards). | Use one big radius everywhere, or square corners. |
| Space on the 4px scale. | Use arbitrary gaps such as 13px or 22px. |
| Group related content in a bordered card. | Stack heavy shadows to make things "pop". |
| Keep dashboard pages consistent: sidebar, top bar, 32px padding. | Change the dashboard frame between pages. |

## 6. Buttons and controls

32px tall, 8px radius, 14px/500, sentence case, 10px side padding, 6px icon gap. Variants: **primary** (green), **secondary** (red), **outline** (white with border), **ghost** (transparent). Disabled is 50% opacity. Focus is a 3px green ring at 50% (a 2px red-tinted ring on dashboard navigation).

| Do | Don't |
| --- | --- |
| Label buttons with a verb: Save changes, Add product. | Use "OK", "Submit" or "Click here". |
| Use outline or ghost for the less important action. | Style the cancel action as primary. |
| Keep the focus ring visible. | Remove outlines for looks. |
| Use red `secondary` for state, not the default action. | Use the secondary button as a general second CTA. |

## 7. Motion

Light and quick: fades and small slides, springs for sheets and dialogs, a sliding underline for tabs. Transitions and pulses switch off under `prefers-reduced-motion`.

| Do | Don't |
| --- | --- |
| Animate open, close and selection change. | Animate on load or loop decoratively. |
| Keep it short (under 300ms for UI). | Delay a close or block input during motion. |
| Respect reduced motion. | Ignore the user's setting. |

## 8. Voice and tone

**Plain, helpful, direct.** Mande is used to get work done, so say what is happening and what to do next. ◇ Address the person as "you"; refer to the platform as "Mande".

| Instead of | Write ◇ |
| --- | --- |
| "Submit" | "Save changes" |
| "ERROR 500: Operation failed" | "We could not save this job. Try again, or contact support." |
| "Are you sure you want to proceed?" | "Delete this job? This cannot be undone." |
| "No data" | "No jobs yet. Create your first job to get started." |
| "Congratulations!!!" | "Job created." |

Rules:

- **Sentence case** everywhere; no exclamation marks in system messages.
- **Empty states** say what the area is for and give the next action.
- **Errors** say what happened and how to fix it, without blame.
- **Money** uses ₦ with separators: ₦2,450,000.
- The tagline is **We build for scale.**

| Do | Don't |
| --- | --- |
| Name the object: "Delete this job". | Use vague pronouns: "Delete this?". |
| Confirm success briefly: "Job created." | Celebrate routine actions. |
| Say why something is disabled. | Leave a disabled control unexplained. |

## 9. Accessibility

- Text meets 4.5:1 (3:1 for large text); use the contrast table.
- Focus is always visible: 3px green ring at 50% on controls, 2px red-tinted ring on dashboard navigation.
- Real `button`, `a`, labelled fields; dialogs and sheets trap focus, close on Escape and restore focus; tabs, menus and the calendar are keyboard operable.
- Colour never carries meaning alone: status badges and errors also carry text or an icon.
- Motion respects `prefers-reduced-motion`.

## 10. Quick checklist

Before a Mande screen ships, check that:

- [ ] One green primary action per view; red is used only for state.
- [ ] Corners follow the radius scale (8 / 10 / 12 / 14 / 18).
- [ ] Everything is Inter, sentence case (table headers excepted).
- [ ] No muted text on grey, no orange or light-green text on white.
- [ ] Fields have a visible edge and a visible focus ring.
- [ ] Money shows ₦ with separators and is right-aligned in tables.
- [ ] Empty and error states say what to do next.
- [ ] The right logo variant is on the right background, unaltered.

## 11. Assets

| Asset | File |
| --- | --- |
| Logo, black | `mande-logo-black.svg` |
| Logo, white | `mande-logo-white.svg` |
| Favicon | `mande-favicon.svg`, `mande-favicon-84.png` |
| Shop favicon | `mande-shop-favicon-16.png` |
| Tokens | `tokens/mande.css` (`npx majeurs-ds init mande`) |
