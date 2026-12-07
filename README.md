# Medivue Customer-Facing Website

A customer-facing Medivue healthcare and physiotherapy website built with Next.js, React, TypeScript, and Tailwind CSS.

## Local development

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The production build has an unresolved Windows `EPERM` error during Next.js output generation under `.next/server/app/`. See [the project roadmap](docs/PROJECT_ROADMAP.md) for status. Do not treat production readiness as verified until this is investigated and the build succeeds.

## Website scope

The site includes company and service information, clinic details, a homecare availability preview, appointment request preview, online consultation information and request preview, FAQs, contact enquiry preview, and draft legal pages. The forms provide demonstration flows only: they do not submit to Medivue, schedule care, check live availability, or store information persistently. No backend or ERP connection is included.

## Project documentation

- [Project roadmap and deferred items](docs/PROJECT_ROADMAP.md)
- [Medivue brand guidelines](docs/BRAND_GUIDELINES.md)
- [Image sources and review notes](docs/IMAGE_SOURCES.md)
- [Brand asset notes](docs/BRAND_ASSET_NOTES.txt)
