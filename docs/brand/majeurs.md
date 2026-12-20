# Majeurs brand guide (customer site)

**We build for scale.**

This guide covers the Majeurs customer website and shop: how the brand looks, sounds and behaves, with the rules you can check a design against. It is standalone. Tokens, components and install steps are in the Majeurs system document (`docs/majeurs.md`); this guide is about using them well.

> **How to read the rules.** Everything marked as a fact (hex values, sizes, fonts, radii, motion) is read from the shipped tokens and components. Rules marked ◇ are guidance written for this guide (clear space, colour proportions, copy examples) and are for the brand owner to confirm.

## 1. The brand at a glance

| | |
| --- | --- |
| Personality | Confident, restrained, built for volume and repeatability. |
| Look | Black, white and sand. Square corners. Gold used only as a reaction (hover, focus, link). |
| Sound | Short, factual, calm. Never loud, never cute. |
| Tagline | **We build for scale.** |
| Surfaces | Home, catalogue, product pages, cart, checkout, blog, content pages. |

Three ideas hold the brand together:

1. **Black carries action.** If something can be pressed, it is black (or brown for the trade programme). Everything else recedes into white and sand.
2. **Square means Majeurs.** There are no rounded corners on buttons, cards, inputs or dialogs.
3. **Gold is a reaction, not a fill.** It appears when the shopper hovers, focuses or reads a link. It is not a resting background.

## 2. Logo

- Use the `Logo` component: `variant="dark"` on light backgrounds, `variant="light"` on dark ones. Artwork ratio is 653 × 101.
- Size: about 104px wide on mobile, 130 to 151px on desktop. ◇ Never below 90px wide.
- ◇ Clear space: keep free space around the logo equal to the height of its capital letters.
- Favicons: black M on white, `majeurs-favicon-48.png`, `majeurs-icon-200.png`, `majeurs-apple-icon-180.png`.

| Do | Don't |
| --- | --- |
| Use the dark logo on white or sand, the light logo on black or night. | Place the logo on a busy photograph without a solid band behind it. |
| Keep the proportions fixed; scale it uniformly. | Stretch, rotate, outline, add shadows or effects. |
| Use the supplied favicon files. | Rebuild the M in a font or recolour it gold. |
| Leave clear space on every side. | Crowd it with navigation items or badges. |

## 3. Colour

### Palette

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Action | `black` | `#000000` | Buttons, headings, footer block. |
| Surface | `white` | `#ffffff` | Page background, text on black. |
| Text | `ink` | `#1f252c` | Body text. |
| Secondary text | `charcoal` | `#4d4d4d` | Captions, supporting copy. |
| Band and line | `sand` | `#e2dddb` | Section bands, borders, dividers, light text on dark. |
| Soft panel | `sand-50` | `#e2dddb` at 50% | Top bar, product image backdrop, soft panels. |
| Highlight | `cream` | `#f7e9c5` | Highlight panels, text selection. |
| Accent | `gold` | `#b2902f` | Hover fill, link hover, focus ring. |
| Label | `gold-muted` | `#7a6a3f` | Eyebrows, category labels. |
| Link | `bronze` | `#695006` | Text links ("Read blog"). |
| Trade | `brown` | `#53390b` | Trade programme band and brown buttons. |
| Footer | `night` | `#16181b` | Footer bottom bar. |
| Channel | `whatsapp` | `#25d366` | The Buy on WhatsApp button only. |
| Error | `destructive` | `#d9534f` | Errors, cart badge. |
| Muted | `grey` | `#aaaaaa` | Disabled fills, footer links on dark. Never body text on white. |

◇ Proportions on a typical page: white about 60%, sand about 25%, black about 12%, gold no more than 3%.

### Contrast (measured)

| Pair | Ratio | Verdict |
| --- | --- | --- |
| Black on white | 21.0 | Use freely. |
| Ink on white | 15.5 | Body text. |
| Charcoal on white | 8.5 | Secondary text. |
| Bronze on white | 7.6 | Links. |
| Gold-muted on white | 5.3 | Small labels (AA). |
| White on brown | 10.7 | Trade band and buttons. |
| Sand on night | 13.2 | Footer text. |
| Gold on black | 6.9 | Accent on dark. |
| **Gold on white** | **3.0** | **Fails for text. Focus rings and hover fills only.** |
| **Grey on white** | **2.3** | **Fails. Disabled and decorative only.** |
| **White on WhatsApp green** | **2.0** | **Fails for text (see below).** |
| White on destructive | 4.0 | Large or bold text only; prefer the error icon plus text. |

**As shipped, two pairings fall below AA for 14px text:** white text on the WhatsApp green button (2.0:1) and white text on the gold hover fill of the primary button (3.0:1). Recommendation for the brand owner: black text on the WhatsApp green (10.6:1), and keep gold hover only where the label stays legible (for example by darkening the hover to `bronze` `#695006`). Until decided, do not extend these pairings to new components.

| Do | Don't |
| --- | --- |
| Make every pressable thing black (or brown for trade). | Use gold as a resting fill, a heading colour or body text. |
| Use sand for bands, borders and the product image backdrop. | Use grey for text that has to be read. |
| Use `gold-muted` for eyebrows and `bronze` for links. | Introduce new accent colours (blue links, green sale tags). |
| Reserve WhatsApp green for the Buy on WhatsApp button. | Reuse WhatsApp green for success states or decoration. |
| Pair every error colour with text and an icon. | Rely on red alone to signal an error. |

## 4. Typography

| Family | Weights | Use |
| --- | --- | --- |
| **Nordique Pro** | 400 | Headings, hero and dialog titles. |
| **Helvetica Neue** | 300, 400 (700 in UI) | Everything else. |

Fallback: Helvetica, Arial, Noto Sans. The naira sign (₦) is not in either font, so prices fall back to Arial; this is expected.

Desktop scale: display 64/1.1, h1 56/1.15, h2 40/1.2, h3 32/1.25, h4 24/1.3 (weight 400); lead 18; body 16 (weight 300); small 14; legal 12; eyebrow 14 uppercase with 2px tracking. Headings step down to 32px on tablet and 24px on mobile.

| Do | Don't |
| --- | --- |
| Set headings in Nordique Pro at weight 400. | Bold Nordique Pro, or use it for body text. |
| Use eyebrows (uppercase, 2px tracking, `gold-muted`) above section titles. | Uppercase whole paragraphs or headings. |
| Keep body copy at 16px and weight 300 on white. | Set body copy below 14px, or in light grey. |
| Let the font fall back to Helvetica or Arial gracefully. | Substitute a different display face. |

Font licence: Nordique Pro web use is licensed up to 10,000 page views a month and the Helvetica Neue licence must be confirmed for web. The font files are not part of the public repository or registry.

## 5. Shape, layout and imagery

- **Radius: 0.** Buttons, cards, inputs and dialogs are square. Only pills, avatars and icon dots are round, and tables use a 10px radius.
- **Container:** boxed at 1440px, gutters 10px (mobile) and 20px (from 768px). Breakpoints: tablet 768px, desktop 1025px. Two-column layouts use a 48px gap.
- **Flat:** hierarchy comes from sand bands, 1px sand borders and whitespace. Shadow only on floating layers (dialog, drawer, dropdown).
- **Product imagery:** product photos sit on the `sand-50` backdrop. ◇ Show products whole, with consistent angles and lighting across a collection.

| Do | Don't |
| --- | --- |
| Separate sections with a sand band or a 1px sand border. | Add drop shadows to cards or buttons at rest. |
| Keep corners square. | Round buttons or inputs "to soften" them. |
| Show the product on the sand backdrop. | Put a product on a coloured or patterned backdrop. |
| Use whitespace before adding a divider. | Fill every gap with decoration. |

## 6. Buttons and calls to action

Square, 1px border, 10px × 26px padding, 14px bold uppercase with 1px tracking. Variants: primary (black, gold on hover), outline, secondary (sand), ghost, onDark, brown (trade), whatsapp. Focus is a 2px gold outline.

| Do | Don't |
| --- | --- |
| One primary (black) button per section. | Put two black buttons side by side competing for attention. |
| Write the label in normal case in source and let the style uppercase it. | Type labels in capitals by hand, or use sentence-case buttons. |
| Use the brown button only for the trade programme. | Use brown for ordinary calls to action. |
| Keep labels to a verb phrase: Add to cart, Request a quote. | Use vague labels: Click here, Submit, Learn more. |

## 7. Motion

One easing, `cubic-bezier(0.22, 1, 0.36, 1)`. Colour transitions 300 to 350ms; image zoom 700ms; overlays spring in and fade out within 300ms. Everything stops under `prefers-reduced-motion`.

| Do | Don't |
| --- | --- |
| Animate state change: hover, open, close. | Animate content on first paint or on scroll for effect. |
| Keep it under 350ms for UI, 700ms for image zoom. | Add bounce, spin or looping animation. |
| Respect reduced motion. | Block interaction while an animation plays. |

## 8. Voice and tone

**Confident, restrained, factual.** We state what a thing is, what it costs and what happens next. We build for scale, so the copy talks about volume, repeatability and reliability, not adjectives.

| Instead of | Write ◇ |
| --- | --- |
| "Amazing handcrafted pieces you'll love!" | "Built to order, in volume." |
| "Click here to get a quote" | "Request a quote" |
| "Oops, something went wrong :(" | "We could not place the order. Try again, or contact us." |
| "SALE!!! BUY NOW" | "From ₦611,178.93" |

Rules:

- **Prices** arrive preformatted in the shopper's currency, naira first: `From ₦611,178.93`. Never reformat or round them in the interface.
- **Eyebrows and buttons** are uppercase through styling; headings and body are normal case.
- **Errors** say what happened and what to do, in one or two sentences, with no blame and no exclamation marks.
- **Don't** call the brand "handcrafted African furniture" or use it as a tagline; the line is **We build for scale.**

| Do | Don't |
| --- | --- |
| Lead with the fact: what, how much, when. | Lead with superlatives (best, amazing, stunning). |
| Use plain verbs and short sentences. | Use slang, emoji or exclamation marks. |
| Write "₦" and keep thousands separators. | Write "NGN", "N" or drop the separators. |

## 9. Accessibility

- Body text must meet 4.5:1; large text 3:1. Use the contrast table above.
- Focus is always visible: 2px gold outline with 2px offset on a white or sand ground. ◇ On gold-adjacent backgrounds switch the ring to black.
- Every interactive element is a real `button` or `a`, with a label. Overlays trap focus, close on Escape and restore focus.
- Colour never carries meaning alone: errors, stock and selected states also carry text or an icon.
- Reduced motion is respected everywhere.

## 10. Quick checklist

Before a Majeurs screen ships, check that:

- [ ] Every pressable element is black (brown only for trade, green only for WhatsApp).
- [ ] No rounded corners except pills, avatars and icon dots.
- [ ] Gold appears only on hover, focus or link states.
- [ ] Headings are Nordique Pro 400; body is Helvetica Neue.
- [ ] Prices show ₦ first, preformatted, with separators.
- [ ] No text is grey on white; no white text on gold or WhatsApp green.
- [ ] One primary button per section; labels are verbs.
- [ ] The logo has clear space and the right variant for its background.
- [ ] The tagline reads **We build for scale.**

## 11. Assets

| Asset | File |
| --- | --- |
| Favicon 48px | `majeurs-favicon-48.png` |
| Icon 200px | `majeurs-icon-200.png` |
| Apple touch icon 180px | `majeurs-apple-icon-180.png` |
| Logo | `Logo` component (`@majeurs/majeurs`) |
| Tokens | `tokens/majeurs.css` (`npx majeurs-ds init majeurs`) |
