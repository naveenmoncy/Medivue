# ERP content integration: frontend proposal

**Status: proposal, not a confirmed contract.** Medivue plans to manage website content through its ERP. On 13 December 2026 there is no ERP access, API documentation or credentials. Everything below describes what the website already expects and suggests what the ERP could provide. Every field name, endpoint and behaviour here is a frontend proposal, to be replaced by whatever the ERP team confirms. No ERP code exists in this repository, and none should be written until the ERP team supplies documentation and access.

## 1. What the website shows today

| Content | Where it appears | Current source | What visitors see now |
| --- | --- | --- | --- |
| Events | `/events`, `/events/[slug]` | Demonstration data, `src/data/demo-events.ts` | Five labelled demonstration events. None is scheduled and registration is not available. |
| Patient education articles | `/blogs`, `/blogs/[slug]`, counts on `/resources` | Demonstration data, `src/data/demo-blogs.ts` | Eight labelled demonstration articles, marked "awaiting review by a qualified Medivue professional". |
| Testimonials | Homepage, "Stories of Care and Recovery" | `src/data/demo-testimonials.ts` (empty on purpose) | "Patient experiences coming soon" and a Google Reviews panel. No names, quotes or ratings. |
| Clinic video | `/clinics/pallickal` | `src/data/demo-clinic-media.ts` (title and description only) | "Clinic video coming soon" placeholder. |
| Clinic gallery | `/clinics/pallickal` | `src/data/demo-clinic-media.ts` (captions only) | Eight labelled "Photo to be supplied" frames in five categories, with a working lightbox. |
| Instagram posts | Homepage, "Follow Medivue on Instagram" | `src/lib/content/instagram-config.ts` (empty list) | "Selected posts coming soon" and a Follow button. Not part of the ERP (see section 9). |

Pages that show demonstration content send `robots: noindex`, and demonstration content never appears in structured data or in search-engine metadata as real events or reviews.

## 2. Provider architecture

```
pages and components
        │  call
        ▼
src/lib/content/api.ts           caching ("use cache", cacheTag "content"), sorting, upcoming/past split,
        │  asks                  related articles, error handling → empty or "unavailable" states
        ▼
ContentProvider interface        src/lib/content/content-provider.ts
        │  implemented by
        ├── demoContentProvider  src/lib/content/demo-provider.ts → src/data/demo-*.ts
        ├── emptyContentProvider (MEDIVUE_CONTENT_SOURCE=none)
        └── erpContentProvider   (to be written once the ERP API is documented)
```

- **Shapes.** `src/lib/content/types.ts` defines `ContentEvent`, `BlogArticle`, `Testimonial`, `ClinicMedia`, `MediaImage` and `ContentCategory`. Components only ever receive these shapes.
- **One seam.** Pages never import data files or call APIs. They call `api.ts`, which calls `getContentProvider()`. Connecting the ERP means writing one provider that maps ERP responses to these shapes and selecting it in `getContentProvider()`. No page or component should need to change.
- **Selection.** `MEDIVUE_CONTENT_SOURCE` (server-only): `demo` (default) or `none`. An `erp` value is to be added with the ERP provider.
- **Caching.** Each `api.ts` function caches its result for hours (`cacheLife("hours")`) under the tag `content` plus a per-type tag (`content:events`, `content:articles`, `content:testimonials`, `content:clinic-media`). After an error the result is cached for minutes, so the site retries soon.
- **Demonstration labelling.** Each item carries `isDemo`, and each list reports a `source` (`demo`, `erp`, `none` or `error`). Pages use these to show demo badges, the "unavailable" notice and `noindex`.

## 3. Content types and fields

Types are TypeScript; `?` marks optional fields. Dates are ISO 8601. Times include an offset (the site formats them in IST, `Asia/Kolkata`).

### 3.1 Event (`ContentEvent`)

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Stable ERP identifier. |
| `slug` | string | URL segment, unique, lower-case with hyphens. Should not change after publication (or the ERP should supply old slugs for redirects). |
| `title` | string | |
| `summary` | string | One or two sentences, for cards and search. |
| `description` | string[] | One paragraph per entry. Plain text (see 3.5 on rich text). |
| `highlights?` | string[] | "What to expect" list. |
| `category` | `{ slug, name, description? }` | From a managed category list. |
| `startsAt` | string | e.g. `2027-03-08T10:00:00+05:30`. Decides upcoming or past. |
| `endsAt?` | string | |
| `venue` | `{ name, address?, city?, online? }` | |
| `image?` | `MediaImage` | Poster or photo. Without one, the site draws a branded poster. |
| `registration` | `{ status: "open" \| "closed" \| "not-available", url?, note? }` | The site links out only when `status` is `open`, `url` is present and the event is not a demonstration. |
| `isDemo` | boolean | Always `false` from the ERP. |

### 3.2 Article (`BlogArticle`)

| Field | Type | Notes |
| --- | --- | --- |
| `id`, `slug`, `title`, `excerpt` | string | As for events. |
| `category` | `ContentCategory` | Current categories: `womens-health`, `physiotherapy-rehabilitation`, `fitness-mobility`, `nutrition-healthy-living`, `healthy-ageing`. They match the `/resources` cards (`src/data/resources.ts`), so the ERP should use the same slugs or supply the list. |
| `publishedAt`, `updatedAt?` | string | |
| `readingMinutes` | number | The site can compute it from the body if the ERP does not supply it. |
| `author` | `{ name, role?, isPlaceholder? }` | A named, qualified author is expected for published articles. |
| `image` | `MediaImage` | Featured image, required. |
| `body` | `ArticleBlock[]` | Blocks: `paragraph`, `heading`, `list` (`items`, `ordered?`), `callout` (`title?`, `text`). See 3.5. |
| `tags?` | string[] | Included in search. |
| `featured?` | boolean | The newest article is featured when none is marked. |
| `review` | `{ status: "awaiting-review" \| "reviewed", reviewer?, reviewedAt? }` | Healthcare content must be reviewed by a qualified Medivue professional before publication. The ERP should only publish `reviewed` articles. |
| `isDemo` | boolean | Always `false` from the ERP. |

### 3.3 Testimonial (`Testimonial`)

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | |
| `quote` | string | Exactly as the patient approved it. |
| `authorName` | string | As the patient agreed to be named, e.g. initials. |
| `context?` | string | e.g. "Physiotherapy, Pallickal clinic". |
| `rating?` | 1–5 | Shown only for `source: "google"` and only as published on Google. Never for Medivue-collected stories. |
| `source` | `"google" \| "medivue"` | |
| `sourceUrl?`, `publishedAt?` | string | |

Each testimonial needs recorded written consent, held in the ERP, not on the website. Consent withdrawal should unpublish the testimonial.

### 3.4 Clinic media (`ClinicMedia`)

| Field | Type | Notes |
| --- | --- | --- |
| `clinicSlug` | string | Matches `src/data/clinics.ts` (today only `pallickal`). |
| `video?` | `{ title, description, source?, poster? }` | `source` is `{ kind: "youtube", url }` or `{ kind: "file", url, mimeType? }`. YouTube links play through `youtube-nocookie.com`. Files must be MP4 or WebM over https or a site path. Anything else shows the "coming soon" placeholder. |
| `gallery.categories` | `ContentCategory[]` | Current: `clinic-interior`, `treatment-rooms`, `physiotherapy-facilities`, `womens-health`, `clinic-environment`. |
| `gallery.items` | `{ id, categorySlug, caption, image? }[]` | Without `image` the item shows a labelled placeholder. Only genuine photographs of the clinic should be supplied. |
| `isDemo` | boolean | |

### 3.5 Images and rich text

- **`MediaImage`**: `{ src, alt, width?, height?, objectPosition?, credit? }`. `alt` is required for every published image and should describe what the photo shows. `credit` is shown as a caption, e.g. "Photo: Medivue".
- **Rich text.** Article bodies arrive as structured blocks, not HTML, so nothing from the ERP is injected into pages as markup. If the ERP stores HTML or Markdown, the ERP provider must convert it to blocks (or the block list must be extended) and sanitise it. Raw HTML should not be rendered.

## 4. Suggested API capabilities

A read-only HTTPS JSON API is enough. The website never writes to the ERP. These endpoints are illustrations of the capabilities needed, **not** proposed URLs.

| Capability | Example request (illustrative) | Returns |
| --- | --- | --- |
| List published events | `GET …/events?status=published` | Event list, newest changes first. |
| One event | `GET …/events/{slug}` | Event, or 404. |
| Event categories | `GET …/event-categories` | Category list. |
| List published articles | `GET …/articles?status=published` | Article list with or without bodies. |
| One article | `GET …/articles/{slug}` | Article with body, or 404. |
| Article categories | `GET …/article-categories` | Category list. |
| Approved testimonials | `GET …/testimonials?status=approved` | Testimonial list. |
| Clinic media | `GET …/clinics/{slug}/media` | Video and gallery for one clinic. |

Also needed:

- **Published only.** Drafts, unreviewed articles and testimonials without consent must never be returned to the website.
- **Pagination or limits** once lists grow (the site currently loads full lists and filters in the browser; at more than about 100 articles, server-side search and pagination would be needed).
- **Stable ids and slugs**, and old slugs when one changes.
- **Change notification (optional but recommended).** After an edit, the ERP calls a website endpoint that refreshes the cache, like the existing `POST /api/revalidate/professionals` (see `docs/PROFESSIONALS_API.md`). A `POST /api/revalidate/content` route calling `revalidateTag("content")` (or a per-type tag) would be added with the ERP provider. Without it, changes appear within the cache lifetime (hours).

## 5. Authentication still needed

Not yet known, and to be supplied by the ERP team:

- The authentication method (API key, OAuth client credentials or other) and how keys are issued and rotated.
- The base URL for each environment (test and production).
- Rate limits.
- Network rules, e.g. whether the ERP allows calls from the hosting provider's IP ranges.

Whatever is chosen, credentials stay server-side only, in hosting environment variables (never `NEXT_PUBLIC_*`), as the professionals integration already does with `MEDIVUE_API_URL` and `MEDIVUE_API_KEY`. The website does not need, and should not get, write access.

## 6. Image and video storage

- **Images.** The ERP (or a media store it controls) should serve images over https at stable URLs, ideally at least 1600 px wide. The site resizes them with `next/image`. Each image host must be allowed in `next.config.ts` (`images.remotePatterns`, filled from `MEDIVUE_API_URL` and `MEDIVUE_MEDIA_ORIGINS` today). Alternatively, approved images can be copied into `public/images/` at build time.
- **Video.** A YouTube link (public or unlisted) is the simplest option; the site loads nothing from YouTube until the visitor presses play. Self-hosted MP4/WebM files need a CDN with range-request support, and a poster image is recommended.
- **Rights.** Clinic photographs and videos must be genuine, approved by Medivue, and cleared for anyone recognisable in them (staff and patients). Stock photographs must never be supplied as clinic photographs.

## 7. Error handling, loading and empty states

| Situation | What the site does now |
| --- | --- |
| Provider throws (ERP down, timeout, bad data) | `api.ts` logs the error, returns an empty list with `source: "error"`, and caches that for minutes. Events and Blog show "temporarily unavailable" notices; other sections show their empty state. |
| Empty list | Events: "No events are listed at the moment". Blog: "Articles are being prepared". Testimonials: "Patient experiences coming soon". Gallery: section hidden when there are no items; placeholders when items have no images. Video: "Clinic video coming soon". |
| Unknown slug | The detail page shows the site's "Page not found" page. |
| Loading | Detail pages stream behind a Suspense skeleton. Lists render on the server, so there is no loading spinner in the browser. |
| Search and filters | Run in the browser over the loaded list. Blog filters are kept in the address (`?category=…&q=…`), so filtered views can be shared. |

The ERP provider should validate each response (required fields, date formats, URL schemes) and skip invalid items with a logged warning rather than failing the whole page.

## 8. Suggested mapping from ERP records

Fill in the right-hand column when the ERP schema is known.

| Website field | Suggested ERP source | ERP field (to confirm) |
| --- | --- | --- |
| `ContentEvent.id` / `slug` | Event record id / URL slug | |
| `ContentEvent.startsAt` / `endsAt` | Event start and end with time zone | |
| `ContentEvent.venue` | Venue or clinic record, or "online" flag | |
| `ContentEvent.registration` | Registration status and booking or enquiry link | |
| `ContentEvent.image` | Poster or event photo asset, with alt text | |
| `BlogArticle.body` | Article content (converted to blocks) | |
| `BlogArticle.author` | Staff record of the qualified author | |
| `BlogArticle.review` | Clinical review workflow status, reviewer and date | |
| `BlogArticle.category` | Managed category list | |
| `Testimonial.*` | Approved testimonial record with consent reference | |
| `ClinicMedia.video` | Clinic record: video link and poster | |
| `ClinicMedia.gallery` | Clinic photo assets with category, caption and alt text | |

## 9. Outside the ERP

- **Instagram.** Option A is implemented: an editor adds approved public post URLs to `approvedInstagramPostUrls` in `src/lib/content/instagram-config.ts`, and the homepage embeds up to three using Instagram's official embed script. There is no login, access token, API access, scraping or automatic feed. If the ERP later stores the list of approved post URLs, the provider could supply it, but no Instagram credentials should ever be stored in the website or the ERP for this.
- **Google Reviews.** The "View Google Reviews" button stays disabled until Medivue's Google Business Profile review link is set in `src/lib/content/reviews-config.ts`. Ratings and review counts are never copied onto the site.

## 10. Open questions for the ERP team

1. Which content types will the ERP manage first, and is there a staging environment?
2. API style, base URLs, authentication and rate limits (section 5).
3. How article bodies are stored (rich text, HTML, Markdown or blocks).
4. How the clinical review of articles and the consent for testimonials are recorded.
5. Where images and videos are stored, and their URLs.
6. Whether the ERP can call a website endpoint after edits (section 4).
7. Event registration: will the ERP provide a registration form or link, and who handles personal data collected through it?

## 11. Configuration reference

| Variable | Purpose |
| --- | --- |
| `MEDIVUE_CONTENT_SOURCE` | `demo` (default) shows demonstration content; `none` hides it and shows empty states. `erp` is to be added with the ERP provider. |
| `MEDIVUE_SITE_URL` | Public origin, e.g. `https://www.example.com`. Enables canonical URLs and absolute Open Graph URLs and images. Leave empty until the domain is confirmed. |
| `MEDIVUE_API_URL`, `MEDIVUE_API_KEY`, `MEDIVUE_MEDIA_ORIGINS`, `MEDIVUE_REVALIDATE_SECRET` | Existing professionals integration (`docs/PROFESSIONALS_API.md`). An ERP provider may reuse this pattern. |
