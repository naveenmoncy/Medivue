# Medivue Brand Guidelines

## Logo

Use the complete supplied lockup at `public/images/medivue-logo.png` through `MedivueLogo`. Keep its proportions and original colours; do not crop, recreate, stretch, or recolour it. The supplied raster file has a white background and came from a crop of the brand guide. Replace this single source reference when Medivue supplies an official transparent SVG or high-resolution master.

## Colour palette

| Role | Colour |
| --- | --- |
| Medivue Blue (primary) | `#0E5285` |
| Citrus Green (secondary) | `#94C000` |
| White Smoke | `#F3F6F3` |
| White | `#FFFFFF` |
| Abyss Black (text only) | `#242424` |

Use central CSS variables and `brand-*` utilities. Abyss Black is permitted only for readable text, with the original logo wordmark as the logo exception. Do not use it for backgrounds, buttons, borders, shadows, decorative shapes, or decorative icons. Light tints should be derived from the approved blue, green, and white.

## Typography

The official Medivue fonts are **Moirest** (primary, for headings, eyebrows and buttons) and **Euphemia UCAS** (secondary, for body and interface text). Montserrat, Barlow and other typefaces are not approved replacements.

**Status (2026-12-08): the official font files are not in this project yet, so the official fonts are not installed.** Until Medivue supplies the licensed files, the site keeps its existing temporary stand-ins so the typography does not change twice: Montserrat for headings and Source Sans 3 for body text, loaded from Google Fonts in `src/app/layout.tsx`:

`https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap`

Do not download copies of Moirest or Euphemia UCAS from font-sharing sites. Use only the files Medivue supplies with a licence that covers web embedding.

### Font files still required from Medivue

| Font | Styles the site uses | Format |
| --- | --- | --- |
| Moirest | SemiBold (600) and Bold (700); Medium (500) if available | WOFF2 preferred (OTF or TTF accepted) |
| Euphemia UCAS | Regular (400), SemiBold (600) or Bold (700), and Italic (400) | WOFF2 preferred (OTF or TTF accepted) |

Also required: written confirmation that the licence allows embedding the fonts on the public website.

### Switching to the official fonts

The whole site reads its fonts from two variables in `src/app/globals.css` (`--font-heading-brand` and `--font-body-brand`), so the switch is one change in three files:

1. Put the supplied files in `src/app/fonts/` (for example `moirest-semibold.woff2`).
2. In `src/app/layout.tsx`, load them with `localFont` from `next/font/local`, giving each a CSS variable (`variable: "--font-moirest"` and `variable: "--font-euphemia"`, `display: "swap"`), and add both `.variable` class names to the `<html>` element. Then remove the Google Fonts `<link>` and its two `preconnect` tags.
3. In `src/app/globals.css`, set `--font-heading-brand: var(--font-moirest), "Century Gothic", sans-serif;` and `--font-body-brand: var(--font-euphemia), Arial, sans-serif;`.
4. Update the privacy policy's note about Google Fonts requests, which will no longer apply.

## Approved messaging

- Main tagline: “Your Partner in Recovery. Your Partner in Life.”
- Secondary tagline: “Every Step Back to Life.”
- Positioning: “Restoring Movement. Rebuilding Strength. Empowering Independence.”
- Introduction: “At Medivue, we go beyond treatment. Our personalised, multidisciplinary approach to physiotherapy and rehabilitation helps individuals regain their independence, rebuild their confidence and return to everyday life.”
- Promise: “We walk beside every patient until they are ready to walk confidently on their own.”

Use the four approach statements and approved service programme names in `src/data/brand.ts`.

## Images

The files in `public/images/brand` are illustrative visuals from the supplied brand materials. Do not identify pictured people as Medivue staff or patients, present them as real testimonials, clinic photos, or verified outcomes, or imply clinical results. Use descriptive visual alt text. The clinical-care image is not used because its supplied version has a visible visualization watermark. The asset notes also state that company approval and public usage rights should be confirmed before production use.
