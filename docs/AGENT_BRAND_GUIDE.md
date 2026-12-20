# Majeurs Holdings brand guide: instructions for AI agents

**Tagline: We build for scale.** (with the full stop; the only company line.)

Give this file to your AI agent at the start of any task that makes something carrying a Majeurs Holdings brand: code, layouts and graphics, 3D renders, or video. It tells the agent what is fixed, how to behave, and when to stop and ask. The human-readable versions are the three brand guides (`docs/brand/majeurs.md`, `docs/brand/mande.md`, `docs/brand/internal.md`) and the PDF guide; this file is the short, strict version for agents. If this file and a brand guide disagree, the brand guide wins and you should say so.

## 1. How to use this file

1. **Identify the brand before anything else.** Ask if it is not obvious from the task. There are three, and they never mix:

   | Brand | Prefix | What it is | Look in one line |
   | --- | --- | --- | --- |
   | **Majeurs** | `mjs-` | Customer website and shop | Black, white and sand. Square corners. Gold only as a reaction. |
   | **Mande** | `mjm-` | Marketplace, shop and dashboards | White and cool grey, one green, a deep red for state. Soft rounded corners. |
   | **Quote automation tool** (Internal tool) | `mji-` | Staff-only quote and production tool | Warm off-white, one warm brown, dense, with a full dark theme. |

2. **Identify the role** (section 3): developer, designer, 3D artist or video editor. Follow that role's playbook plus the hard rules.
3. **Use exact values** from the brand's fact sheet (section 4). Never estimate a colour by eye or invent a value.
4. **Use the supplied files** for logos and favicons. Never redraw, retype, trace or recolour a logo.
5. **Run the pre-flight checklist** (section 5) and report the result.
6. **When something is not covered, stop and ask** (section 6). Do not improvise a rule.

Marks used in the guides: **Do** and **Don't** pairs are rules. A rule marked ◇ is a proposal awaiting confirmation by the marketing team lead: follow it, but say you did.

## 2. Hard rules (all brands, all roles)

1. **One brand per piece.** Never use another brand's colours, corners, fonts, buttons or logo.
2. **Logos:**
   - Use only the supplied files, at their proportions. Black or colour artwork on light grounds, white artwork on dark grounds.
   - Never stretch, rotate, outline, add shadows or effects, recolour, retype, crop or crowd the logo.
   - **Never put a border, ring, outline, frame, circle, box or badge around a logo.** Clear space is its only protection.
   - Never put the logo on a busy photo or pattern without a solid band behind it.
   - Keep the full clear space (section 4).
3. **Partner and co-branding logos:** only as approved lockup files supplied by the marketing team lead. Our logo first, a thin divider, then the partner; 2x each side of the divider (x = the clear-space unit); equal visual height; black on light and white on dark with the partner's one-colour version; never box the pair, swap the order or tint the partner logo in our colours. Never assemble a lockup yourself. ◇
4. **Colour:**
   - Use the HEX values for screens and video, RGB for editing software, **CMYK for print**. The CMYK values here are starting points converted from screen colours: always request a printed proof, approved by the marketing team lead, before a print run.
   - Stay inside the palette. Never add a new accent colour (no blue links, green sale tags, purple tags).
   - Meet the contrast standard: 4.5:1 for normal text, 3:1 for very large text and for the edges of form fields. Never rely on colour alone; add words or an icon.
5. **Borders:** thin (1 px). A focus ring is separate from the border. Never put a border or ring around a logo, avatar or photo. Brand-specific border rules are in section 4.
6. **Motion: all animation eases in and out.** Use `ease-in-out` (cubic-bezier 0.42, 0, 0.58, 1) in code, "Easy Ease" or "Ease In and Out" in video software. No bounce, spring, overshoot, spin or looping motion. Keep interface moves short (see each brand). Animate only changes the viewer caused (hover, open, close, select). Always honour `prefers-reduced-motion` and provide a still version.
7. **Buttons: label text is always dead centre**, both ways, in every button, tag and button-like box. In code use `display:inline-flex; align-items:center; justify-content:center`. Labels are verbs ("Save changes", "Request a quote"), never "OK", "Submit" or "Click here".
8. **Fonts are licensed and must not be distributed.** Nordique Pro, Helvetica Neue and Helvetica Now are supplied by the marketing team lead. Never copy font files into a public repository, a public build, a PDF you share outside the company, or any place they can be downloaded. If a font is missing, use Helvetica or Arial as the stand-in and say so. Inter (Mande) is open source and is fine.
9. **Words:** keep to the brand's voice (section 4). Prices show the naira sign first, with separators: ₦2,450,000. Never write NGN or N. No emoji, no exclamation marks in system messages.
10. **Accessibility:** visible keyboard focus, alt text on important images, captions on every video, text and background meet the contrast ratios.
11. **Do not publish.** Never push, deploy, post or send anything outward-facing without a human saying so.

## 3. Role playbooks

### 3.1 Developer

**Goal:** ship UI that matches the brand without re-deciding it.

- Use the brand's own component package and CSS prefix (`mjs-`, `mjm-`, `mji-`). The three systems are self-contained; never import across them.
- Take values from the design tokens (`packages/tokens/tokens.json`) and the fact sheet below. Never hard-code a colour or size that exists as a token.
- Install components with the CLI where possible: `npx majeurs-ds` (see `README.md`). Do not copy the `@majeurs/*` packages out of the repository.
- Motion: use `ease-in-out` or the shared motion helpers (`packages/*/src/lib/motion.ts`). Do not add spring or bounce transitions. Respect reduced motion.
- Never commit or serve font files in the public build. The public build mode (`VERCEL` or `PUBLIC_BUILD=1`) strips fonts; `scripts/check-no-fonts.mjs` must pass.
- Centre every button label with flex centring; keep one primary button per section or screen.
- Verify before reporting done: `npm run typecheck`, `PUBLIC_BUILD=1 npx playwright test`, `PUBLIC_BUILD=1 npm run build:public`. Report real results; if something fails, say so.
- Deliver: the code change, what you ran, and any rule you were unsure about.

### 3.2 Designer (brand, graphics, layout, social, print)

**Goal:** finished layouts that pass the pre-flight checklist on the first review.

- Start from the brand's logo, palette, type styles and shape rules. Build one practice layout from only those, then the real piece.
- Choose the logo version for the ground (black or colour on light, white on dark). Place it with full clear space; no border, ring or badge around it.
- Set text in the brand's type styles with the exact sizes, weights and case. Use the stand-in font only if the licensed one is not available, and flag it.
- Print work: CMYK values from the fact sheet, outlined or embedded fonts per the printer, bleed per the printer, and a printed proof approved by the marketing team lead.
- Co-branded work: only approved lockups (hard rule 3).
- Deliver: source file, exported files, the list of colours and fonts used, and the checklist result.

### 3.3 3D artist ◇

**Goal:** renders and models that read as the brand. (The brand guides do not yet define a 3D style; the rules below are proposals. Say that you applied them and ask for confirmation on any new look.)

- **Materials and colour:** take hero colours from the fact sheet and use exact HEX in the shader. Keep materials simple and matte; no neon or glossy effects that change a brand colour on screen.
- **Majeurs:** black, white and sand environment, square forms, flat even lighting, products on a sand (#F1EEED) backdrop, whole product in frame, consistent angles and lighting across a collection. No coloured or patterned backdrops, no circular crops of products.
- **Mande:** white and cool-grey environment, soft rounded forms, the green used once as the accent.
- **Quote automation tool:** usually not applicable. For training visuals use the brand's flat interface style.
- **Logo in 3D scenes:** the supplied artwork on a flat plane facing the camera, undistorted, with full clear space. No bevel, extrusion, reflection, glow, drop shadow, or perspective skew on the logo. No border or ring.
- **Turntables and camera moves:** ease in, ease out; about 0.3 s for quick moves; no bounce or whip pans.
- **Output:** an sRGB master, and a CMYK-checked frame if used in print. Provide the colour values used.

### 3.4 Video editor

**Goal:** on-brand cuts that survive review without colour or logo corrections.

- **End card:** brand ground (Majeurs black; Mande white or deep green; Quote automation tool page colour), supplied logo centred with full clear space, the tagline "We build for scale." beneath. ◇
- **Lower thirds and captions:** Majeurs square-cornered black bar with white text, or white bar with black text, no gold bars. Mande rounded 8 px bar, white with Ink text or deep green with white text, red for emphasis only. Quote automation tool: brown outline or numbered badge for callouts on screen recordings, never gold. ◇
- **Logo on footage:** put it on a solid band, or in a calm area at sufficient size. Never straight over busy detail.
- **Colour:** exact HEX or RGB values from the fact sheet. Do not eyeball.
- **Titles:** the brand's headline font (Majeurs: Nordique Pro Regular; Mande: Inter Semibold; Quote automation tool: Helvetica Now Display) and supporting font.
- **Motion:** ease in, ease out on every move ("Easy Ease"). About 0.3 s per move for Majeurs; under 0.3 s for Mande and the tool. Cuts and simple fades over decorative transitions. No bounce, spin or looping.
- **Training videos for the tool:** show the real tool in the light theme; use dark only when teaching it. Add captions.
- **Delivery:** captions on every video; a still frame of any animation; a note of any font stand-in.

## 4. Brand fact sheets

### 4.1 Majeurs (`mjs-`)

**Logo.** A single wordmark, no symbol. Files: `logo-black.svg` (light grounds), `logo-white.svg` (dark grounds). Icons: `favicon-48.png`, `icon-200.png`, `apple-icon-180.png` (black M on white). Approved grounds: black logo on white or sand; white logo on black, night or brown. Not approved: gold (a reaction colour, never a ground), charcoal (2.5:1), pale tints (1.1:1). Clear space: x = the height of the logo, on all four sides. Minimum 90 px wide on screen; typical 104 px mobile, 130 to 151 px desktop. Tagline: "We build for scale."

**Colour.**

**Brand colours**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Black | `#000000` | 0, 0, 0 | 0, 0, 0, 100 | Buttons, headings, footer block. The main brand colour. |
| White | `#FFFFFF` | 255, 255, 255 | 0, 0, 0, 0 | Page background; text on black. |
| Ink | `#1F252C` | 31, 37, 44 | 30, 16, 0, 83 | Body text. |
| Charcoal | `#4D4D4D` | 77, 77, 77 | 0, 0, 0, 70 | Secondary text and captions. |
| Sand | `#E2DDDB` | 226, 221, 219 | 0, 2, 3, 11 | Section bands, borders, dividers, product image backdrop (at 50%). |
| Linen | `#F4F1EA` | 244, 241, 234 | 0, 1, 4, 4 | Striped rows in long tables. |
| Cream | `#F7E9C5` | 247, 233, 197 | 0, 6, 20, 3 | Highlight panels and selected text. |
| Gold | `#B2902F` | 178, 144, 47 | 0, 19, 74, 30 | Accent: reacts on hover, focus and link hover. Never a resting fill. |
| Gold muted | `#7A6A3F` | 122, 106, 63 | 0, 13, 48, 52 | Small labels above headings (eyebrows). |
| Bronze | `#695006` | 105, 80, 6 | 0, 24, 94, 59 | Text links. |
| Brown | `#53390B` | 83, 57, 11 | 0, 31, 87, 67 | Trade programme band and brown buttons. |
| Night | `#16181B` | 22, 24, 27 | 19, 11, 0, 89 | Footer bottom bar. |

**Functional colours**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| WhatsApp green | `#25D366` | 37, 211, 102 | 82, 0, 52, 17 | The Buy on WhatsApp button only. |
| Alert red | `#D9534F` | 217, 83, 79 | 0, 62, 64, 15 | Errors and the cart badge. |
| Grey | `#AAAAAA` | 170, 170, 170 | 0, 0, 0, 33 | Disabled elements and footer links on dark. Never for text on white. |

Proportions: black and white lead, sand supports, gold and brown are rare. Known gaps: white text on WhatsApp green is 2.0:1 and white on gold is 3.0:1 (both fail): use black text on WhatsApp green (10.6:1) and do not put white text on gold in new work.

**Type.** Headings: Nordique Pro Regular only (never bold). Everything else: Helvetica Neue (Light for body on white, Bold in buttons). Stand-in: Helvetica or Arial. The naira sign is set in Arial.

| Style | Typeface | Size / line | Notes |
| --- | --- | --- | --- |
| Display | Nordique Pro Regular | 64 / 70 | Hero |
| Heading 1 / 2 / 3 / 4 | Nordique Pro Regular | 56/64, 40/48, 32/40, 24/31 | Tablet about 32, phone about 24 |
| Lead / Body / Small / Legal | Helvetica Neue | 18 / 16 Light / 14 / 12 | |
| Eyebrow | Helvetica Neue | 14, capitals, +2 px tracking | Muted gold, above a title |
| Button | Helvetica Neue Bold | 14, capitals, +1 px tracking | |

**Shape.** Corners square everywhere (only avatars and dots are round; tables 10 px). Flat: no shadows except on floating layers (menus, dialogs, drawers). Page: centred in a 1,440 px box with 20 px side margins (10 px mobile). Products on sand at 50% (#F1EEED), whole product, never a coloured or patterned backdrop, never cropped to circles.

**Borders.** 1 px sand line (`#E2DDDB`) between rows and sections. Secondary button: 1 px black outline, square. Gold outline only as the keyboard focus ring, offset from the element. No border or frame around product photos. Never heavy black or coloured frames around cards.

**Buttons.** Square, thin border, bold capitals, +1 px tracking, 14 px. One black main button per section; secondary is outline; sand; brown only for the trade programme; WhatsApp green only for the WhatsApp action. Hover turns the main button gold; focus is a gold outline. Disabled is grey and says why.

**Motion.** Ease in, ease out. Colour change 0.3 to 0.35 s; menus, drawers and dialogs about 0.3 s; image zoom 0.7 s.

**Voice.** Confident, restrained, factual. Lead with what, how much, when. "Request a quote", not "Click here". Prices "From ₦611,178.93". No superlatives, slang, emoji or exclamation marks. Errors: what happened and what to do, in one or two sentences.

### 4.2 Mande (`mjm-`)

**Logo.** A green and red mark plus MANDE lettering. Files: `logo-black.svg` (black lettering, light grounds), `logo-white.svg` (white lettering, dark grounds), `favicon.svg`, `favicon-84.png`, `shop-favicon-16.png`, `favicon.ico` (multi-size). The green and red marks never change colour. Approved grounds: White and Mist for the black lettering; Deep green (#0C4D2B), Mist dark and Ink for the white lettering. **Not** the bright Mande green (#08783E): the marks lose contrast. Clear space: x = half the height of the logo. Minimum 101 px wide (24 px tall); typical 120 px. In very tight spaces only (dashboard sidebar, phone top bar) a plain MANDE text wordmark in letter-spaced Inter ExtraBold is used; never in marketing.

**Colour.**

**Brand colours**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Mande green | `#08783E` | 8, 120, 62 | 93, 0, 48, 53 | Main action colour: primary buttons, links, selected date, focus. |
| Deep green | `#0C4D2B` | 12, 77, 43 | 84, 0, 44, 70 | Depth and dark green surfaces. |
| Mid green | `#34A96C` | 52, 169, 108 | 69, 0, 36, 34 | Illustration and charts. Not for text. |
| Green tint | `#EBF8F0` | 235, 248, 240 | 5, 0, 3, 3 | Soft background behind selected or active items. |
| Mande red | `#8C3232` | 140, 50, 50 | 0, 64, 64, 45 | State colour: secondary button, active tab, switch on, unread dot. |

**Neutrals**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Ink | `#171717` | 23, 23, 23 | 0, 0, 0, 91 | Body text. |
| Slate | `#64748B` | 100, 116, 139 | 28, 17, 0, 45 | Supporting text and placeholders. |
| White | `#FFFFFF` | 255, 255, 255 | 0, 0, 0, 0 | Page and cards. |
| Grey ground | `#F4F5F6` | 244, 245, 246 | 1, 0, 0, 4 | Table header, hover, loading placeholders. |
| Mist | `#F0F4F2` | 240, 244, 242 | 2, 0, 1, 4 | Cool grey ground behind dashboards. |
| Mist dark | `#1D2522` | 29, 37, 34 | 22, 0, 8, 85 | Deep ink on mist grounds. |
| Line | `#E2E8F0` | 226, 232, 240 | 6, 3, 0, 6 | 1px borders and dividers. |

**Status and logo**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Error red | `#DC2626` | 220, 38, 38 | 0, 83, 83, 14 | Errors and invalid fields. |
| Warning orange | `#D97706` | 217, 119, 6 | 0, 45, 97, 15 | Warning badges and icons. |
| Logo green | `#0EA255` | 14, 162, 85 | 91, 0, 48, 36 | The green mark in the logo and favicon only. |
| Logo red | `#C83B38` | 200, 59, 56 | 0, 70, 72, 22 | The red mark in the logo and favicon only. |
| Logo black | `#0A0B0A` | 10, 11, 10 | 9, 0, 9, 96 | Lettering in the black logo. |
| Logo off-white | `#F2F2F7` | 242, 242, 247 | 2, 2, 0, 3 | Lettering in the white logo. |

Proportions on a typical screen: white and grey about 80%, green about 12%, red about 3%, other about 5%. Green leads (the action), red answers (state: active tab, switch on, unread dot). Known gaps: the thin field border (1.2:1) fails; use Slate `#64748B` (4.8:1) for field edges. Slate text on the grey ground is 4.4:1; use Ink there.

**Type.** One typeface: Inter (open source). Weights: Regular, Medium, Semibold, Bold; ExtraBold only for the text wordmark. Sentence case everywhere; capitals only for table headers.

| Style | Weight | Size / line |
| --- | --- | --- |
| Heading | Semibold | 20 to 24 |
| Body | Regular | 14 / 21 |
| Button | Medium | 14, sentence case |
| Table header | Semibold | 12, capitals |
| Big number | Semibold | 24 |

**Shape.** Corners depend on the element: buttons and fields 8 px; tables, toolbars, popovers 10; dialogs 12; job and product cards 14; large overview cards 18; avatars and badges fully round. Spacing in steps of 4, 8, 12, 16, 24, 32. Dashboard: main area 32 px padding, sidebar 248 px, top bar 76 px, identical on every page. Depth from borders and cool-grey grounds first, very light shadows second.

**Borders.** 1 px Line (`#E2E8F0`) around cards and panels; field edge Slate (`#64748B`); focus is a soft green ring separate from the border; selected item is the green tint with a 1 px green border; table rows separated by 1 px dividers, not boxed cells; errors get a red border plus words. No coloured left stripes, no thick borders, no rings on photos, avatars or the logo.

**Buttons.** 32 px tall (28 small, 36 large), 8 px corners, Medium, sentence case. Main = green, one per screen. Secondary = red (state-related actions only), outline (white with border), or quiet text-only. Disabled at half strength and says why. Focus: soft green ring.

**Motion.** Ease in, ease out. Hover 0.15 to 0.2 s ◇; menus, popovers, panels, dialogs under 0.3 s; tab underline about 0.25 s ◇.

**Voice.** Plain, helpful, direct, sentence case. "Save changes", not "Submit". Empty states say what the area is for and the next action. Confirmations are brief ("Job created."). Money ₦2,450,000, right-aligned in tables.

### 4.3 Quote automation tool (`mji-`)

**Logo.** Two forms: the shield mark (charcoal shield, grey M) and the MAJEURS wordmark. Mark where space is tight (collapsed sidebar), wordmark where there is room; never both side by side. Files: `mark.svg`, `mark-black.png`, `mark-white.png`, `wordmark-black.svg`, `wordmark-white.svg`, `favicon-32.png`. Light grounds: colour or black artwork; dark grounds: white artwork (always white on very dark). Brand gold (#B5933E) and charcoal (#373435) belong to the logo artwork only, never to the interface. Clear space: wordmark x = its height; mark x = a quarter of its width. Minimum: mark 24 px, wordmark 80 px wide; typical 36 px mark, 104 px wordmark.

**Colour** (every colour has a light and a dark version designed together; never invert by hand).

**Light theme**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Brown | `#6E4022` | 110, 64, 34 | 0, 42, 69, 57 | The one primary button per screen; links and accent text. |
| Brown deep | `#502A10` | 80, 42, 16 | 0, 48, 80, 69 | Primary button on hover. |
| Page | `#FAF9F8` | 250, 249, 248 | 0, 0, 1, 2 | Warm off-white page background. |
| Card | `#FEFDFD` | 254, 253, 253 | 0, 0, 0, 0 | Cards, fields and table bodies. |
| Text | `#211D1A` | 33, 29, 26 | 0, 12, 21, 87 | Body text and headings. |
| Text secondary | `#514C47` | 81, 76, 71 | 0, 6, 12, 68 | Supporting text. |
| Text tertiary | `#69645D` | 105, 100, 93 | 0, 5, 11, 59 | Placeholders and captions. |
| Soft fill | `#F4F2F1` | 244, 242, 241 | 0, 1, 1, 4 | Table header band, quiet hover. |
| Line | `#E8E6E3` | 232, 230, 227 | 0, 1, 2, 9 | Hairline dividers. |
| Control edge | `#857F79` | 133, 127, 121 | 0, 5, 9, 48 | Edge of fields and secondary buttons. |
| Selected tint | `#FFEFE6` | 255, 239, 230 | 0, 6, 10, 0 | Background behind active items. |
| Focus | `#A97150` | 169, 113, 80 | 0, 33, 53, 34 | Focus outline. |

**Status colours (light)**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Success text | `#005E28` | 0, 94, 40 | 100, 0, 57, 63 | Delivered, paid, complete (on Success tint). |
| Success tint | `#E4F9E8` | 228, 249, 232 | 8, 0, 7, 2 | Success background. |
| Warning text | `#674600` | 103, 70, 0 | 0, 32, 100, 60 | In progress, awaiting (on Warning tint). |
| Warning tint | `#FFF1DB` | 255, 241, 219 | 0, 5, 14, 0 | Warning background. |
| Danger text | `#8F141B` | 143, 20, 27 | 0, 86, 81, 44 | Cancelled, failed, errors (on Danger tint). |
| Danger tint | `#FFEEED` | 255, 238, 237 | 0, 7, 7, 0 | Danger background. |
| Info text | `#004F8A` | 0, 79, 138 | 100, 43, 0, 46 | Shipped, notes (on Info tint). |
| Info tint | `#EAF4FF` | 234, 244, 255 | 8, 4, 0, 0 | Info background. |

**Dark theme**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Dark page | `#14110E` | 20, 17, 14 | 0, 15, 30, 92 | Near-black page background. |
| Dark card | `#211D1A` | 33, 29, 26 | 0, 12, 21, 87 | Cards, fields and table bodies. |
| Dark text | `#FAF9F8` | 250, 249, 248 | 0, 0, 1, 2 | Body text and headings. |
| Dark text secondary | `#D8D4D0` | 216, 212, 208 | 0, 2, 4, 15 | Supporting text. |
| Dark text tertiary | `#AEA8A2` | 174, 168, 162 | 0, 3, 7, 32 | Placeholders and captions. |
| Dark line | `#393530` | 57, 53, 48 | 0, 7, 16, 78 | Dividers and soft fills. |
| Light brown | `#D19C7D` | 209, 156, 125 | 0, 25, 40, 18 | Primary button and accents on dark. |
| Light brown hover | `#F1CCB7` | 241, 204, 183 | 0, 15, 24, 5 | Primary button on hover. |

**Logo artwork only**

| Name | HEX | RGB | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Charcoal | `#373435` | 55, 52, 53 | 0, 5, 4, 78 | Brand charcoal. Artwork only. |
| Gold | `#B5933E` | 181, 147, 62 | 0, 19, 66, 29 | Brand gold. Artwork only, never a fill or text colour. |

Every status has a word as well as a colour; keep each status text with its own tint. Control edge `#857F79` (3.9:1) on fields and quiet buttons; the thin Line colour (1.2:1) is not a field edge. Known set of status words (◇): Draft, Sent, In progress, Shipped, Delivered, Cancelled, each with one fixed colour.

**Type.** Helvetica Now Display (Medium, Bold) for page titles, section titles, totals and dialog titles; Helvetica Now Text (Regular, Medium, Bold) for everything else. Stand-in: Helvetica or Arial. Sentence case; no all-caps labels or buttons.

| Style | Typeface | Size / line |
| --- | --- | --- |
| Page title | Display Bold | 28 / 32, -0.01 em tracking (one per screen) |
| Big total | Display Bold | 24 / 29 |
| Section title | Display Bold | 20 / 25 |
| Small title | Text Bold | 16 / 21 |
| Body | Text Regular | 14 |
| Button | Text Bold | 14, sentence case, no tracking |

**Shape.** Buttons and fields 6 px corners; chips 4; cards, tables, dialogs, side panels and menus 10; pills and avatars round. Fields and buttons 40 px tall (small 32). 24 px between blocks, 20 px inside cards. Tables for records, cards for summaries. Main action top-right of the page or in the dialog footer. Light and dark are both designed for every screen.

**Borders.** Hairlines: 1 px Line (`#E8E6E3`; dark `#393530`) on cards, tables, dividers. Control edge on fields and secondary buttons. Focus is a 2 px ring offset from the element. Rows separated by horizontal dividers, not boxed cells. Never gold as a border or highlight; never light-theme borders in dark mode.

**Buttons.** 40 px tall (32 small), 6 px corners, bold sentence case. Primary = solid brown, exactly one per screen. Secondary = white with visible edge. Ghost for toolbars. Danger = red outline for delete; danger solid only for the final confirmation in a dialog that names the item. Disabled looks muted and says why.

**Motion.** Ease in, ease out. Menus and popovers 0.15 to 0.2 s ◇; side panels and dialogs under 0.3 s; sidebar collapse about 0.25 s ◇. Progress overlay for work over a couple of seconds; no blocking spinner for quick actions.

**Voice.** Terse, factual, specific: name the record, give the number, state the status. "Quote MJ-1042 not found." "Save quote." Reference numbers in one full format (MJ-1042). Dates unambiguous (19 Dec 2026). Money ₦ with separators. No jokes, marketing language, emoji or exclamation marks.

## 5. Pre-flight checklist (run before handing anything back)

**All work**
- [ ] The right brand, and nothing from another brand.
- [ ] Logo: supplied file, correct version for the ground, full clear space, no border, ring, circle or badge, not on busy imagery.
- [ ] Colours are exact values from the fact sheet; print uses CMYK and a proof is requested.
- [ ] Text contrast meets 4.5:1 (3:1 for very large text and field edges); colour is never the only signal.
- [ ] All motion eases in and out; nothing bounces, loops or blocks the viewer; reduced motion and a still version provided.
- [ ] Button and tag labels are dead centre; labels are verbs.
- [ ] Fonts: licensed fonts not distributed; any stand-in is noted.
- [ ] Copy follows the brand voice; ₦ amounts use separators; tagline written "We build for scale."
- [ ] Any partner logo is an approved lockup file.
- [ ] Captions on video; alt text on important images.

**Majeurs:** one black button per section; no rounded corners; no shadows on cards or buttons; gold only on hover, focus and links; headings Nordique Pro Regular; products on sand.
**Mande:** one green main action per screen; red only for state; corners follow the size table; everything Inter, sentence case; fields have a visible edge and focus ring.
**Quote automation tool:** exactly one brown primary button; every status has its word; the design works in light and dark with paired colours; gold and charcoal only in the logo; corners 6 and 10 px.

## 6. When to stop and ask

Stop and ask the marketing team lead (do not guess) when:

- the brand is unclear, or the task needs a look that is not in the guide (a new colour, a new logo version, a new typeface, a 3D or illustration style, a partner lockup);
- two rules conflict, or a rule marked ◇ would change the result;
- a licensed font, logo file or approved lockup file is not available;
- the work is going to print, outside the company, or public (confirm before release);
- you would have to weaken a rule (contrast, clear space, border, motion) to make a design fit.

Report what you did and did not verify. Do not claim a check passed if you did not run it.

## 7. Prompt template

Copy this to the start of a task and fill in the brackets.

```
Read docs/AGENT_BRAND_GUIDE.md first, and the brand guide for the brand below.

Brand: [Majeurs | Mande | Quote automation tool]
Role: [developer | designer | 3D artist | video editor]
Task: [what to make, where it will be used, size or format, deadline]
Inputs: [logo files, copy, footage, models, links]
Deliver: [files, formats, where to save]

Follow the hard rules in section 2 and the playbook for my role in section 3. Use exact values from the fact sheet. Run the pre-flight checklist and report the result. Stop and ask if anything is not covered. Do not publish, push, send or post anything without my say-so.
```
