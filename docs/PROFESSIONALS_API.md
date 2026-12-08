# Professionals API: contract for the Medivue backend

The website's Professionals directory (`/professionals`) and profile pages (`/professionals/{slug}`) are filled automatically from the Medivue backend. Add, edit or remove a professional in the backend and the website follows; no website code changes are needed as the team grows.

This document is what the backend has to provide. The website side lives in `src/lib/professionals/`.

## How the website uses the API

| What | When |
| --- | --- |
| `GET {MEDIVUE_API_URL}/professionals?page=1&pageSize=100` | Builds the directory. Further pages are requested while the response says there are more (up to 50 pages, 5,000 profiles). |
| `GET {MEDIVUE_API_URL}/professionals/{slug}` | Builds one profile page. Optional: if it is missing or returns 404, the website uses the record from the list. |
| `POST {website}/api/revalidate/professionals` | Called **by the backend** after any change, so the website shows it on the next visit. |

- Responses are cached by the website and refreshed **every hour**, or **at once** when the backend calls the refresh webhook.
- If the API is down, the website shows "Profiles unavailable" with the phone number and tries again after a few minutes. It never shows half-loaded data.
- All requests are made from the website's server, never from visitors' browsers, so the API does not need CORS and the key is never exposed.

## Configuration (website environment variables)

See `.env.example`.

| Variable | Purpose |
| --- | --- |
| `MEDIVUE_API_URL` | Base URL, e.g. `https://api.medivue.example/v1`. Empty means "not connected yet". |
| `MEDIVUE_API_KEY` | Optional. Sent as `Authorization: Bearer <key>`. Give it read-only access to published profiles. |
| `MEDIVUE_REVALIDATE_SECRET` | Shared secret for the refresh webhook. |
| `MEDIVUE_MEDIA_ORIGINS` | Optional extra photo hosts (e.g. a CDN), comma-separated. |

## `GET /professionals`

Return **only published** professionals, in the order they should appear. Either a plain JSON array or an envelope:

```json
{
  "data": [ { "...": "one professional, see below" } ],
  "pagination": { "page": 1, "pageSize": 100, "total": 134, "totalPages": 2 }
}
```

Also understood: `results` or `items` instead of `data`; `meta` instead of `pagination`; `total_pages` or `last_page`; `hasMore: true`; or a non-empty `next` link (Django REST Framework style).

## `GET /professionals/{slug}`

The same object as in the list, either bare or wrapped as `{ "data": { ... } }`. Return **404** for unknown or unpublished slugs.

## The professional object

Only `name` is required. Every other field is optional and simply left off the page when absent, so profiles can start small and grow. camelCase is preferred; snake_case versions of the same names (`experience_years`, `consultation_modes`, ...) also work.

```json
{
  "id": "a6f0c2",
  "slug": "dr-anu-thomas",
  "name": "Dr. Anu Thomas",
  "designation": "Senior Physiotherapist",
  "discipline": "Physiotherapy",
  "photo": {
    "url": "https://cdn.medivue.example/professionals/anu-thomas.jpg",
    "alt": "Dr. Anu Thomas, Senior Physiotherapist",
    "focalPoint": "center 30%"
  },
  "qualifications": ["BPT", "MPT (Orthopaedics)"],
  "experienceYears": 12,
  "specialisations": ["Back and neck pain", "Sports injuries", "Post-surgical rehabilitation"],
  "conditionsTreated": ["Low back pain", "Frozen shoulder", "Knee osteoarthritis"],
  "services": ["physiotherapy"],
  "clinics": ["pallikkal"],
  "consultationModes": ["clinic", "home", "online"],
  "languages": ["English", "Malayalam", "Hindi"],
  "availability": "Monday to Saturday, 9 am to 5 pm",
  "summary": "Helps people return to everyday movement after surgery, injury or long-standing joint pain.",
  "biography": "First paragraph of the profile.\n\nSecond paragraph.",
  "education": [
    { "degree": "Master of Physiotherapy (Orthopaedics)", "institution": "Example University", "year": 2014 }
  ],
  "registrations": [{ "body": "Example Physiotherapy Council", "number": "EX-12345" }],
  "memberships": ["Example professional association"],
  "awards": [],
  "acceptingAppointments": true,
  "sortOrder": 10,
  "published": true
}
```

| Field | Type | Shown as / notes |
| --- | --- | --- |
| `id` | string or number | Internal identifier. |
| `slug` | string | Page address: `/professionals/{slug}`. Lowercase letters, numbers and hyphens; **keep it stable**, since it is the public link. If missing, the website derives one from the name. |
| `name` | string | **Required.** Full display name with title, e.g. "Dr. Anu Thomas". Alternatively `title` + `firstName` + `lastName`. |
| `designation` | string | Job title, shown above the name on the profile and under it on the card. |
| `discipline` | string | Broad field; drives the directory's discipline filter. Use one consistent spelling per discipline, e.g. "Physiotherapy", "Occupational Therapy", "Speech and Language Therapy", "Nutrition and Dietetics", "Home Nursing". |
| `photo` | string URL, or `{ url, alt, focalPoint }` | Portrait shown in a **4:5** frame. Supply a head-and-shoulders photo, at least **800 × 1000 px**, face in the upper third. `focalPoint` is a CSS position such as `"center 30%"`. Relative paths (`/uploads/a.jpg`) are resolved against the API host. Without a photo, the professional's initials are shown. |
| `qualifications` | string[] | Short credentials line, e.g. "BPT, MPT (Orthopaedics)". |
| `experienceYears` | number | "12 years of experience". |
| `specialisations` | string[] | Chips on the card (first three) and the profile (all). Searchable. |
| `conditionsTreated` | string[] | Profile list. Searchable. |
| `services` | string[] | Website service slugs, linked to the service pages: `physiotherapy`, `occupational-therapy`, `speech-and-language-therapy`, `nutrition-and-dietetics`, `home-nursing`, `elder-care`. Service names also match. |
| `clinics` | string[] | Website clinic slugs, linked to the clinic pages. Today the only confirmed clinic is `pallikkal`; slugs for future clinics come from `src/data/clinics.ts` as each one is added. Other values are shown as plain text. Drives the clinic filter. |
| `consultationModes` | string[] | Any of `clinic`, `home`, `online`. Drives the "type of visit" filter. |
| `languages` | string[] | Card and profile. Searchable. |
| `availability` | string | Free text on the profile. |
| `summary` | string | One or two sentences: card text and the profile's introduction. |
| `biography` | string (paragraphs separated by a blank line) or string[] | The profile's "About" section. |
| `education` | `{ degree, institution, year }[]` or string[] | "Education and training". |
| `registrations` | `{ body, number }[]` | Professional council registration(s). Or top-level `registrationCouncil` + `registrationNumber`. |
| `memberships`, `awards` | string[] | "Memberships and awards". |
| `acceptingAppointments` | boolean | Default `true`. When `false`, the Book buttons are replaced by "Not taking new bookings". |
| `sortOrder` | number | Lower numbers first; ties are sorted by name. |
| `published` | boolean | Records with `published: false` (or `active: false`, or `status` of `draft`, `inactive`, `archived`, `hidden`) are ignored, as a safety net. The API should not return them at all. |

Text is shown exactly as sent: please send reviewed, patient-facing wording. Do not include private data (personal phone numbers, home addresses, ID numbers other than public registration numbers).

## Refresh webhook

After any create, update, unpublish or delete, the backend calls:

```http
POST https://<website>/api/revalidate/professionals
Authorization: Bearer <MEDIVUE_REVALIDATE_SECRET>
```

No body is needed. Responses:

| Status | Meaning |
| --- | --- |
| `200 { "revalidated": true }` | Done. The next visit loads fresh data from the API. |
| `401` | Missing or wrong secret. |
| `503` | `MEDIVUE_REVALIDATE_SECRET` is not set on the website. |

Example:

```bash
curl -X POST "https://<website>/api/revalidate/professionals" \
  -H "Authorization: Bearer $MEDIVUE_REVALIDATE_SECRET"
```

If the call fails, nothing breaks: the website picks up the change at the next hourly refresh.

## Trying it locally

1. Run the backend (or any server that returns the JSON above), then add to `.env.local`:
   `MEDIVUE_API_URL=http://localhost:8000/api/v1`
2. Restart `npm run dev` and open `/professionals`.

Without `MEDIVUE_API_URL`, the development server shows "Profiles coming soon" plus one clearly labelled **demo** card and profile page (`/professionals/demo-physiotherapist`) so the layout can be reviewed. Production builds never show the demo: they show only "Profiles coming soon" until the API returns real profiles, and then a card for each published professional and nothing else. Photos from `localhost` are shown without Next.js image optimisation, which refuses local addresses.
