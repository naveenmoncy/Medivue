# Medivue Website Project Roadmap

- Phase 1 – Project Setup: Complete.
- Phase 2 – Common Layout and Navigation: Complete.
- Phase 3 – Homepage Development: Complete.
- Phase 4 – Company and Services: Complete.
- Phase 5 – Clinics and Homecare Availability: Complete.
- Phase 6 – Appointment Booking: Complete.
- Current maintenance task: Official Medivue Brand Migration. Brand refresh v3 (December 2026) applies the printed collateral concept across every page: Montserrat headings as the Moirest stand-in, green rule and spaced-caps eyebrows, slanted photo panels with the green diagonal stroke, green-edged diagonal blue bands, Citrus Green list numerals and outlined pill tags. The site now speaks for Medivue International Rehab Centre; the inauguration notice was removed. On 2026-12-08 the company confirmed Medivue Physiotherapy – Pallickal as the only clinic, so Trivandrum and Varkala were removed (on 2026-12-13 the spelling was corrected from "Pallikkal" to Pallickal; the clinic page moved to `/clinics/pallickal` and `/clinics/pallikkal` redirects there permanently); clinic wording across the site now adapts to the number of clinics in `src/data/clinics.ts`, so a future clinic needs only a data entry. Also on 2026-12-08 the company decided that a clinic's location and phone number appear only on the Contact page and that clinic's own page (the header top bar is now a brand tagline bar, and the header, footer, homepage, clinic directory cards, About, Services, Professionals, booking and legal pages point to the Contact page instead); that the API-driven professionals directory on this branch is kept in preference to the static profiles on `main`; and that Moirest and Euphemia UCAS are the only approved fonts, with the current stand-ins kept until the licensed files arrive (see docs/BRAND_GUIDELINES.md). Still pending: licensed Moirest/Euphemia font files, an official monogram-only logo asset for the AV watermark pattern, the Pallickal clinic’s street address and opening hours, and connecting the appointment, consultation and enquiry forms to a backend.
- Phase 7 – Online Consultation: Frontend implementation and browser/static validation complete. Production build validation remains pending because of the unresolved Windows `.next` EPERM failure.
- Phase 8 – Customer Engagement and Supporting Features: Frontend implementation complete; company and legal review items remain before public launch.
- Phase 9 – Final Frontend Testing and Refinement: In progress. The route inventory, four-width responsive browser pass, appointment and consultation previews, clinic PIN checker, and supporting pages were reviewed. Final lint and TypeScript checks are pending. Production build remains blocked by the known Windows `.next/server/app/` EPERM issue and was not retried.
- Phase 10 – Content Features and ERP-Ready Architecture (December 2026): Frontend complete with demonstration content. Added `/events` and `/events/[slug]`, `/blogs` and `/blogs/[slug]` (search, categories, sharing, medical disclaimer), the homepage testimonials section with a Google Reviews panel and empty state, the homepage Instagram section (approved post embeds, list empty for now) with footer and Contact links, and the Pallickal clinic video and gallery placeholders with a keyboard-accessible lightbox. All content flows through the provider in `src/lib/content/`; demonstration content is labelled and kept out of search engines. No ERP code was written: `docs/ERP_CONTENT_INTEGRATION.md` lists what the ERP must supply. Pending: ERP documentation and access, real events, clinician-reviewed articles and named authors, consented testimonials, the Google Reviews link, approved Instagram post URLs, and genuine clinic photographs and video.
- Backend and ERP Integration: only after company permission.
- Phase 11: Future business expansions.

## Deferred

- Appointment confirmation print layout review – pending decision.
- Appointment confirmation print layout correction: PENDING DECISION – REVIEW LATER.

## Phase 9 QA record

- Actual customer-facing routes reviewed: `/`, `/about`, `/services`, `/services/physiotherapy`, `/services/occupational-therapy`, `/services/speech-and-language-therapy`, `/services/nutrition-and-dietetics`, `/services/home-nursing`, `/services/elder-care`, `/professionals`, `/clinics`, `/clinics/pallickal`, `/book-appointment`, `/online-consultation`, `/contact`, `/faqs`, `/resources`, `/privacy-policy`, and `/terms-and-conditions`.
- Responsive review covered 1440px, 768px, 390px, and 360px. Browser checks reported no horizontal overflow across the route set. Homepage hero text remained readable on mobile; service and detail-page cards/images, mobile navigation, booking forms, and footer were reviewed.
- Clinic appointment and home-visit demonstration flows were completed with fictional data, including invalid phone/email/PIN/date checks, booking for another person, review/back navigation, reference generation, and demonstration-only confirmation. The clinic PIN checker returned its preview-only availability message. No live request or availability check was made.
- Online Consultation's self and other-person request previews, validation, review/editing, reference, confirmation, and print option were verified in the existing Phase 7 QA. The page does not schedule a consultation, initiate video, take payment, or submit the request.
- Browser console review showed no application errors or hydration warning in the current extension-free browser session. Previously emitted Next.js LCP hints led to `priority` on the above-the-fold About and service-detail images. Responsive `sizes` values were added to shared pillar and clinic images that lacked them; the relevant service hero already had `sizes`.
- `docs/IMAGE_SOURCES.md` now identifies that the online-consultation photo is used both on the homepage and the `/online-consultation` page, and describes the implemented demonstration workflow accurately.
- Screenshots were viewed in the browser for visual review, but the connected browser screenshot surface did not provide a local file-saving path. No screenshot files are claimed saved under `docs/qa/`.
- Route metadata is present for the individual pages reviewed, with shared root title/description fallback. No `metadataBase`, canonical URL declarations, `src/app/robots.ts`, or `src/app/sitemap.ts` are configured.
- Known content approvals, official font files/licensing and vector logo, legal/clinical review, official contact channel setup, appointment print layout decision, and the Windows production-build investigation remain pending as listed in Deferred/Future updates and Phase 9 requirements.
- `npm run lint`: passed after the Phase 9 refinements.
- `npx tsc --noEmit`: passed after the Phase 9 refinements.
- No production build was run, in line with the existing Windows EPERM diagnostic restriction.

## Future updates

- Add clinics only after the company establishes and verifies them; do not advertise unestablished locations. The existing clinic data can be extended for future locations.
- Add services only after company approval; do not invent new service offerings.
- Phase 7 provides online consultation information, a four-step enquiry preview, review and demonstration confirmation. Browser QA covered booking for oneself and for another person, request validation, edit/review, confirmation reference, printing, and responsive layouts at 1440px, 768px, 390px, and 360px. Lint and TypeScript validation passed. Production build validation remains deferred because of the previously unresolved Windows `.next` EPERM build failure.
- Phase 7 does not submit requests, confirm eligibility or availability, schedule appointments, or provide video consultations. Entered details are held in temporary component state only and are not sent to an external service or stored persistently.
- Future consultation integration depends on confirmed online professional availability, actual consultation scheduling, an approved secure video consultation provider, payment integration if required, ERP/backend connection, and company-approved consultation policies. None of these integrations are complete.
- Phase 8 contact page and enquiry preview: Implemented. The preview validates fields and displays a not-submitted message; it does not transmit or persist form values.
- Phase 8 click-to-call: Implemented using the verified Medivue phone number in the contact page, footer, clinic information, and appointment enquiry context.
- Phase 8 WhatsApp and email: Not activated. Awaiting a verified WhatsApp contact and an official email address; both remain null in central site configuration and their links stay hidden.
- Phase 8 FAQs: Implemented with six grounded categories using keyboard-accessible native disclosures.
- Phase 8 testimonials: Empty state retained; approved patient stories and permissions are pending.
- Phase 8 resources: Category hub implemented with illustrative images and no clinical article content. Clinician-reviewed resources are pending.
- Phase 8 Privacy Policy and Terms and Conditions: Preliminary drafts only; both require company management and legal review before publication as final documents.
- Phase 8 homepage and footer links: Contact, FAQs, Resources, appointment, online consultation, clinic, services, and legal navigation are available. A floating contact button was not added because the shared header/footer and visible contact CTAs already provide access without covering form controls.
- Phase 8 ESLint (`npm run lint`) and TypeScript (`npx tsc --noEmit`) validation passed. Production build validation remains pending due to the previously unresolved Windows `.next` EPERM build failure. Phase 9 – Final Frontend Testing and Refinement has not started.
