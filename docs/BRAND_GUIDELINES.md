# Medivue Brand Guidelines

## Logo

Show the logo only through `MedivueLogo`. The company supplied the Medivue International lockup (AV mark above MEDIVUE INTERNATIONAL, `public/images/medivue-logo.png`, since 2026-12-10, white background) and the AV mark alone as the site icon (`src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`). At header size the supplied lockup prints INTERNATIONAL about 3px tall, so since 2026-12-13 (approved: the AV mark alongside properly styled "Medivue International" text, as no horizontal logo exists) `MedivueLogo` composes the website lockup: the AV mark (`public/images/medivue-av-mark.png`, byte-for-byte the site icon, only its white margin cropped) above MEDIVUE and INTERNATIONAL as live text in the brand heading font, each word fitted to the same width. It is used in the header, mobile menu, footer and event posters. The supplied lockup remains the logo where it appears large: social cards, structured data and the booking PDF. Never redraw, stretch or recolour the AV mark, and keep both words in Abyss Black text. Replace both when Medivue supplies an official horizontal or vector logo. Naming (approved 2026-12-13): the website brand is **Medivue International**; the company is **Medivue International Rehab Centre Pvt. Ltd.** (copyright, legal pages and structured data); the clinics are **Medivue Physiotherapy**, and an individual clinic adds its place, e.g. **Medivue Physiotherapy – Pallickal**. The website represents the whole Medivue organisation and its healthcare services, not one clinic. The names come from `siteConfig.name`, `siteConfig.company` and `siteConfig.clinicBrand` in `src/config/site.ts`. The former name "Medivue Health and Wellness" must not appear on the website. The previous MEDIVUE PHYSIOTHERAPY lockup is kept, unused, at `public/images/medivue-physiotherapy-logo.png` in case the company wants it for clinic materials.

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

**Status (2026-12-08): the official font files are not in this project yet, so the official fonts are not installed.** Until Medivue supplies the licensed files, the site keeps its existing temporary stand-ins so the typography does not change twice: Montserrat for headings and Source Sans 3 for body text. Since 2026-12-09 they are self-hosted through `next/font/google` in `src/app/layout.tsx`: the font files are downloaded once at build time and served from medivue.life, so visitors' browsers make no request to Google and the text renders without layout shift.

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
2. In `src/app/layout.tsx`, load them with `localFont` from `next/font/local`, giving each a CSS variable (`variable: "--font-moirest"` and `variable: "--font-euphemia"`, `display: "swap"`), and add both `.variable` class names to the `<html>` element. Then remove the two `next/font/google` loaders (`Montserrat` and `Source_Sans_3`).
3. In `src/app/globals.css`, set `--font-heading-brand: var(--font-moirest), "Century Gothic", sans-serif;` and `--font-body-brand: var(--font-euphemia), Arial, sans-serif;`.
4. Check the privacy policy's note on fonts: it already says the fonts are served from the website itself, which stays true with local files.

## Approved messaging

- Main tagline: “Your Partner in Recovery. Your Partner in Life.”
- Secondary tagline: “Every Step Back to Life.”
- Positioning: “Restoring Movement. Rebuilding Strength. Empowering Independence.”
- Introduction: “At Medivue, we go beyond treatment. Our personalised, multidisciplinary approach to physiotherapy and rehabilitation helps individuals regain their independence, rebuild their confidence and return to everyday life.”
- Promise: “We walk beside every patient until they are ready to walk confidently on their own.”

Use the four approach statements and approved service programme names in `src/data/brand.ts`.

## Images

The files in `public/images/brand` are illustrative visuals from the supplied brand materials. Do not identify pictured people as Medivue staff or patients, present them as real testimonials, clinic photos, or verified outcomes, or imply clinical results. Use descriptive visual alt text. The clinical-care image is not used because its supplied version has a visible visualization watermark. The asset notes also state that company approval and public usage rights should be confirmed before production use.
