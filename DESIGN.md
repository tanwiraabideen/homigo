# DESIGN.md — HomiGo

## Palette

| Token | Hex | Role |
|---|---|---|
| `--teal-900` | `#033D3D` | Midnight Teal. Base. Headlines, dark surfaces, primary button fill. |
| `--white-50` | `#F5F7F7` | Soft White. Page background and text on teal. |
| `--yellow-400` | `#FFE154` | Accent. Rating stars, the logo key, one highlight per viewport. |
| `--blue-500` | `#007F96` | Mandarin Blue. Secondary accent — links, icon strokes, subtle fills. |

Rules:

- **Midnight Teal and Soft White carry the page.** Yellow and Mandarin Blue are
  seasoning. If more than one yellow element is visible at once, cut it.
- **Never pure black, never pure grey, never pure white.** Every neutral is
  tinted toward the teal. Derive a ramp from `#033D3D` — e.g. `#0A4F4F`,
  `#2A6A6A`, `#5C8A8A`, `#A8C2C2`, `#E4EBEB` — and use those for borders,
  muted text, and dividers.
- Body text on Soft White is teal-tinted dark, not grey.
- Text on Midnight Teal is `--white-50` at full opacity, or the lightest ramp
  step. **No grey text on the teal.** No opacity-reduced white either — pick a
  real value.
- Yellow on teal is the only high-energy pairing available. Use it for exactly
  one thing per section, usually a rating star or an underline.
- No gradients. Flat colour, with photography providing the richness.

## WhatsApp button

The primary CTA is a WhatsApp action but must **not** use WhatsApp brand green
— it fights the palette and cheapens the page. Fill it Midnight Teal, white
label, WhatsApp glyph in white. Pill radius. The glyph carries the recognition;
the colour stays on-brand. Secondary "Call Now" is an outlined pill in teal on
the light background.

## Typography

The wordmark is a geometric sans with a friendly, slightly rounded feel.
Match the display face to it, and pair it with something quieter for body.

- **Display / headings:** a geometric grotesk with character. Candidates:
  Cabinet Grotesk, General Sans, Bricolage Grotesque, Hanken Grotesk.
  Pick one and commit. Tight tracking on large sizes (`-0.02em` to `-0.03em`).
- **Body:** Satoshi, Instrument Sans, or Public Sans. Normal tracking,
  `1.6` line-height, `65ch` max measure.
- **Banned:** Inter, Poppins, Montserrat, Roboto, Open Sans, Lato, system-ui,
  Arial. These are the tells.
- **Exception — the brand name itself:** every literal "HomiGo" mention
  (logo, headings, button copy, badges, footer, the Final CTA wordmark)
  renders in **Poppins Bold**, by explicit, repeated request. This overrides
  the ban above for that one word only; surrounding copy, headings, and the
  hero headline stay on Bricolage Grotesque / Instrument Sans. Implemented
  via the shared `.brand` class in `css/styles.css`.
- Self-host the fonts or use a single preloaded provider call. No font flash.

Scale — mobile first, fluid via `clamp()`:

| Role | Mobile | Desktop |
|---|---|---|
| Hero wordmark | `clamp(3rem, 14vw, 5rem)` | up to `7.5rem` |
| Section heading | `1.75rem` | `3rem` |
| Subhead | `1.125rem` | `1.5rem` |
| Body | `1rem` | `1.0625rem` |
| Caption / label | `0.875rem` | `0.875rem` |

The hero headline is set at wordmark scale — deliberately enormous, tight,
teal on Soft White. That single decision is most of the brand's confidence.
Do not shrink it to fit a template.

## Layout & space

- 4px base unit. Section vertical rhythm: `80px` mobile, `140px` desktop.
- Max content width `1200px`. Generous gutters — `20px` minimum on mobile.
- Asymmetry is welcome. The hero is a 55/45 split, not a 50/50. Resist
  centering everything.
- Radius: `999px` for buttons and avatar chips, `24px` for large media and
  photo frames, `16px` for cards. Never mix more than these three.
- Shadows: at most one soft, wide, low-opacity teal-tinted shadow on floating
  review chips. Everything else uses tinted borders, not shadows.

## Components

**Floating review chip** — small white pill card over the hero photo: circular
avatar, name, locality ("Kannur"), yellow stars, numeric rating. Two per hero,
offset diagonally, one top-right and one bottom-left. Keep them small; they are
garnish, not the subject.

**Trust badges** — inline row: check-in-circle icon (teal fill, white check) +
label. Three of them. Not cards, not boxes — just icon and text on the page
background.

**Service card** — photo or icon, service name, one line of plain description,
a text-link CTA. Bordered, not shadowed. Never nested inside another card.

**Avatar row** — four overlapping circular photos with a soft-white ring,
followed by the aggregate rating in two short lines.

**Review card** — avatar, name, locality, stars, quote. Vary the sizes so the
row is not three identical rectangles. Give the strongest quote more room.

## Motion

Restrained. Fade-and-rise on section entry, `250–350ms`, `cubic-bezier(0.22,
1, 0.36, 1)`. Buttons: `150ms` on background and a `1–2px` lift, nothing more.

**No** bounce, no elastic, no spring overshoot, no parallax, no scroll-jacking,
no counting-up number animations, no typewriter effects. Honour
`prefers-reduced-motion`.

## Imagery

Photography does the emotional work: real HomiGo staff in the branded teal
polo, inside real Kerala homes, natural light, warm neutral interiors. People
looking at the camera and smiling — approachability over polish.

Frame images at `24px` radius. No duotone, no teal overlay wash, no
grayscale-on-hover. Let the photos be photos.

Placeholders until assets arrive: solid tinted blocks at the exact aspect
ratio, labelled with what belongs there. Hero photo is roughly 4:5 portrait.

## Accessibility

- Teal `#033D3D` on Soft White `#F5F7F7` is a very strong contrast ratio — use
  it freely. Verify yellow-on-teal and blue-on-white before shipping; yellow
  text on white will fail, so yellow is for shapes and icons, not body copy.
- Touch targets `44px` minimum. The WhatsApp CTA gets `56px`.
- Visible focus rings in Mandarin Blue, `2px`, `2px` offset.
- Semantic headings in order. Real `<button>` and `<a>` elements.
- `alt` text written for every image, including the placeholders.

## Detector notes

Run `npx impeccable detect` before shipping. Expected clean: no overused fonts,
no purple gradients, no grey-on-colour, no nested cards, no bounce easing.
