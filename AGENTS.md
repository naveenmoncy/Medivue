<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Medivue project guidance

- This repository is the customer-facing Medivue website, built with Next.js App Router, TypeScript, React, and Tailwind CSS 4.
- Use Server Components by default. Add Client Components only when browser-side interaction requires them.
- Keep components semantic, small, responsive, and accessible. Avoid `any` and unnecessary dependencies.
- The official Medivue palette and temporary type alternatives live centrally in `src/app/globals.css`. Use its Tailwind `brand-*` tokens rather than repeating brand values. Abyss Black (`#242424`) is for text only; never use it as a background, button, border, shadow, decorative shape, or decorative icon color.
- Use the supplied Medivue logo asset through `src/components/layout/MedivueLogo.tsx`; do not recreate or recolor it. Treat supplied brochure photographs as illustrative only.
- Official copy, programme names, and approach principles are centralized in `src/data/brand.ts`.
- Keep frontend work independent from backend, database, authentication, ERP, payment, and appointment integrations unless a later project phase explicitly authorizes them.
- Read the relevant installed Next.js documentation under `node_modules/next/dist/docs/` before using unfamiliar framework APIs.
