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

The official fonts are Moirest (primary) and Euphemia UCAS (secondary). Their free commercial web embedding was not verified, so this prototype uses temporary alternatives: Montserrat for headings (a geometric sans whose wide, bold capitals match Moirest in the printed collateral) and Source Sans 3 for body and interface text. Both are loaded through this stylesheet link, with local sans-serif fallbacks:

`https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap`

The root layout preconnects to `fonts.googleapis.com` and `fonts.gstatic.com`. Replace the alternatives centrally in `src/app/globals.css` when licensed brand font files are approved.

## Approved messaging

- Main tagline: “Your Partner in Recovery. Your Partner in Life.”
- Secondary tagline: “Every Step Back to Life.”
- Positioning: “Restoring Movement. Rebuilding Strength. Empowering Independence.”
- Introduction: “At Medivue, we go beyond treatment. Our personalised, multidisciplinary approach to physiotherapy and rehabilitation helps individuals regain their independence, rebuild their confidence and return to everyday life.”
- Promise: “We walk beside every patient until they are ready to walk confidently on their own.”

Use the four approach statements and approved service programme names in `src/data/brand.ts`.

## Images

The files in `public/images/brand` are illustrative visuals from the supplied brand materials. Do not identify pictured people as Medivue staff or patients, present them as real testimonials, clinic photos, or verified outcomes, or imply clinical results. Use descriptive visual alt text. The clinical-care image is not used because its supplied version has a visible visualization watermark. The asset notes also state that company approval and public usage rights should be confirmed before production use.
