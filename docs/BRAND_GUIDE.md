# Majeurs brand guide (all three systems)

**We build for scale.**

Majeurs Holdings runs three design systems. Each has its own full guide; this document is the overview: what the three have in common, how they differ, which one to use, and the rules that apply to all of them.

| System | Guide | Used for |
| --- | --- | --- |
| **Majeurs** | `docs/brand/majeurs.md` | The customer website and shop. |
| **Mande** | `docs/brand/mande.md` | The marketplace, the shop and the manufacturer, admin and super-admin dashboards. |
| **Internal tool** | `docs/brand/internal.md` | The staff-only Sales and Production workflow tool. |

> **How to read the rules.** Hex values, sizes, fonts, radii and motion are read from the shipped tokens and components. Rules marked ◇ are guidance written for these guides (clear space, proportions, copy examples) and are for the brand owner to confirm.

## 1. One company, three personalities

The three systems are deliberately different, because they serve different people doing different jobs. They are held together by the tagline, the naira, the accessibility floor and a shared way of working with tokens.

| | Majeurs | Mande | Internal tool |
| --- | --- | --- | --- |
| Audience | Shoppers and trade customers | Customers, manufacturers, admins | Majeurs staff |
| Personality | Confident, restrained | Clear, capable, calm | Calm, dependable, efficient |
| Primary colour | Black `#000000` | Green `#08783e` | Brown `#6e4022` (dark: `#d19c7d`) |
| Accent | Gold `#b2902f`, reaction only | Red `#8c3232`, state only | Pale brown tint for selection |
| Surface | White and sand | White and cool grey | Warm off-white `#faf9f8`; full dark mode |
| Corners | Square (0) | Rounded: 8 / 10 / 12 / 14 / 18 | 6 (controls), 10 (cards) |
| Font | Nordique Pro and Helvetica Neue | Inter | Helvetica Now Text and Display |
| Buttons | Uppercase, bold, 1px tracking | Sentence case, 500 weight, 32px | Sentence case, bold, 40px |
| Density | Spacious | Medium | Dense |
| Voice | Confident, factual | Plain, helpful | Terse, factual |
| CSS prefix / theme | `mjs-` / `majeurs` | `mjm-` / `mande` | `mji-` / `internal`, `internal-dark` |

## 2. Choosing the right system

| If you are building… | Use |
| --- | --- |
| A page a shopper sees: home, catalogue, product, cart, checkout, blog | **Majeurs** |
| A marketplace, shop or dashboard for customers, manufacturers or admins | **Mande** |
| A screen staff use to run quotes, jobs, inventory, purchasing or pricing | **Internal tool** |
| Something new that fits none of these | Ask the brand owner before inventing a fourth look. |

## 3. Rules that apply to all three

1. **The tagline is "We build for scale."** Use it exactly, with the full stop. It is not "handcrafted African furniture" or any other line.
2. **Never mix systems on one screen.** A screen belongs to exactly one system, with one theme. Do not borrow a button, colour or radius from another. Each system's CSS is self-contained (own prefix, own tokens) so mixing is also a technical error.
3. **Tokens, not hex.** Take colours, sizes and radii from the tokens (`npx majeurs-ds init <system>`). Never hard-code a colour the tokens provide.
4. **Naira first.** Money is written with ₦ and thousands separators (₦2,450,000), preformatted, never rounded in the interface.
5. **Accessibility floor.** Text meets 4.5:1 (3:1 for large text). Focus is always visible. Controls are real buttons and links with labels. Colour never carries meaning alone. All motion respects `prefers-reduced-motion`.
6. **One primary action.** Each section (Majeurs) or view (Mande, Internal) has one primary action.
7. **Respect the licences.** Nordique Pro, Helvetica Neue and Helvetica Now are commercially licensed and are not distributed with the design system. Supply them from your own licence; without them the systems fall back to Helvetica or Arial. Inter (Mande) is open source.
8. **Logos and favicons are used as supplied.** No recolouring, stretching or effects, and the right variant for the background.

## 4. Shared do and don't

| Do | Don't |
| --- | --- |
| Say "We build for scale." | Invent new taglines, or describe the company as a furniture maker. |
| Pick one system per product surface and stay in it. | Use Majeurs black buttons inside a Mande dashboard, or Mande green in the staff tool. |
| Install only the components you need (`npx majeurs-ds add <system> <Name>`). | Copy components between systems or edit their generated CSS. |
| Check contrast with the measured tables in each guide. | Trust a colour because it "looks fine" on your screen. |
| Write ₦ with separators. | Write NGN, N or unformatted numbers. |
| Pair status colours with words. | Use colour alone to mean success, warning or error. |
| Respect reduced motion. | Add looping or on-load animation. |
| Keep the tokens the single source of truth. | Fork a hex value into a component. |

## 5. Known gaps to resolve

These are real findings from measuring the shipped components. The system guides explain each one; the brand owner decides.

| System | Finding | Suggested decision |
| --- | --- | --- |
| Majeurs | White text on the WhatsApp green button is 2.0:1, and white text on the gold hover fill of the primary button is 3.0:1. Both fail AA for 14px text. | Black text on the WhatsApp green (10.6:1); a darker hover fill (for example bronze `#695006`). |
| Mande | Field borders (`#e2e8f0`) are 1.2:1 against white, below the 3:1 that WCAG asks for control edges. Muted text on the grey ground is 4.4:1. | A field border of at least 3:1 (for example `#64748b`); foreground text on grey grounds. |
| All | Font web licences for Helvetica Neue and Helvetica Now are unconfirmed; Nordique Pro is licensed up to 10,000 page views a month. | Confirm licences before the fonts go on a public site. |

## 6. Governance

- The tokens live in `packages/tokens/tokens.json` and are generated into each system's CSS. Change a token there, rebuild, and every component follows.
- Components are versioned with the design system (v1.0). Breaking changes (a renamed prop, a removed variant) get a changelog entry.
- ◇ A brand owner approves new colours, new logo variants and new typefaces; everyone else uses what exists.
