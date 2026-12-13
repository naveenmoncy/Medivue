# Servio booking integration: requirements and open questions

**Status (13 December 2026): not connected, by decision.** The website's appointment form runs in preview mode: nothing a visitor enters leaves the browser, and the form says so. It stays that way until Medivue confirms every item in section 5. This document records what is known, what is only historical, and how the website is prepared to connect. **None of the endpoint details below is a confirmed contract.** Do not call any of these hosts from code, tests or tools, and never send a test booking to a live company system.

## 1. Where the website is today

| Piece | File | Behaviour |
| --- | --- | --- |
| Form fields and validation | `src/lib/booking/request.ts` | Patient name (required, up to 100 characters), phone (required, 7 to 15 digits, international formats), notes (optional, up to 500 characters). |
| Payload | `AppointmentRequestPayload` in the same file | `{ patientName, phone, notes?, submittedAt }`, built by `buildRequestPayload`. |
| Submission switch | `getSubmissionMode()` | Hard-coded to `"preview"`. There is no environment variable that can switch it on, on purpose. |
| Submission | `submitAppointmentRequest()` | In preview mode it waits briefly and returns `{ status: "preview" }`. The `"live"` branch throws "not connected yet". |
| Visitor copy | `src/data/booking.ts` (`previewNotice`, `previewShort`) | Tells visitors the request was not sent and asks them to call. |
| Printable summary | `src/lib/booking/pdf.ts` | Generated in the browser only. |

Contact and careers enquiries are not connected either; their former API host is unconfirmed (section 2).

## 2. What the company's code history shows (historical, unconfirmed)

Found in the company repository (`azzaar/Medivue`, old branch `feat/revamp`, commit 433ce93). This was earlier code, not documentation, and it was never part of this redesign.

- An earlier site posted bookings from the browser to `https://homecare.medivue.life/api/v1/online-bookings/public`.
- On 12–13 December 2026 that host serves the Servio ERP web application (HTML), not an API.
- `https://homecare-api.medivue.life/api/v1` answers as an API: a plain GET on the booking path returned HTTP 401 with a JSON body shaped `{ "success": false, "error": { "code", "message" }, "meta" }`. Only that read-only check was made; no POST or test booking was ever sent.
- Its CORS configuration allowed only `http://localhost:3000` (plus a wildcard added by the proxy), so a browser on www.medivue.life could not call it as configured.
- `api.medivue.life`, used by older contact and careers forms, resolves but did not respond.
- Fields the historical booking code sent, all required, with unknown fields rejected:

| Historical field | Rule in the old code | This website today |
| --- | --- | --- |
| `patientName` | text, up to 120 characters | `patientName`, up to 100: compatible |
| `phone` | 6 to 32 characters, pattern `^[+\d][\d\s\-()]{5,31}$` | `phone`, 7 to 15 digits: mostly compatible; the form also accepts dots ("77365.00313"), which the old pattern did not, so an adapter would normalise them |
| `consultingField` | text, up to 120 characters | **not collected** (the form no longer asks for a service) |
| `location` | text, up to 240 characters | **not collected** |
| `status` | optional | not applicable |
| (none) | unknown fields rejected | `notes` and `submittedAt` would be **rejected** by the old rules |

The 401 response means the current API expects some form of authentication that the old public form did not use, or that the route has changed. Either way, the historical contract cannot be relied on.

## 3. How the website will connect (prepared design)

When the company confirms the details, the connection is a small change confined to the booking module:

1. **Server-side only.** The browser posts to the website's own server (a Route Handler such as `src/app/api/appointments/route.ts`, or a Server Action). The server calls Servio. Credentials stay in server-only environment variables (never `NEXT_PUBLIC_`), and CORS on the Servio side no longer matters.
2. **One adapter.** A new `src/lib/booking/servio.ts` maps `AppointmentRequestPayload` to whatever Servio confirms, sends it with a timeout, and translates the response (including the `{ success, error: { code, message } }` envelope, if that is confirmed) into `AppointmentRequestResult`.
3. **Switch on deliberately.** `getSubmissionMode()` changes to `"live"` in the same change as the adapter, after testing against the company's test environment. The preview copy in `src/data/booking.ts` is then replaced with the confirmed confirmation wording.
4. **Form changes only if required.** If Servio still requires `consultingField` and `location`, the form gains those two fields (the booking dialog already has the services list in `bookingServices`). Nothing is added before the company confirms it.
5. **Safeguards.** Server-side validation repeating the client rules, rate limiting and spam protection at the website's endpoint, no request content written to logs, and a clear failure message that asks the visitor to call.

No endpoint, field name or authentication scheme is written into the code until section 5 is answered.

## 4. Privacy and consent

A booking request carries health-related personal data (name, phone and, in notes, possibly symptoms). Before going live the company must confirm:

- The consent wording shown next to the submit button, and whether explicit consent (a checkbox) is required.
- How long Servio keeps requests, who can see them, and where the data is hosted.
- The privacy policy text covering appointment requests (`src/app/privacy-policy/page.tsx` is still a preliminary draft for legal review).

## 5. Confirmation checklist for Medivue

- [ ] **Endpoint:** the production URL for public booking requests, and whether it is the same host for contact and careers enquiries.
- [ ] **Required fields:** names, types, lengths and allowed values; whether `consultingField` and `location` are still required; whether `notes` (and a timestamp) can be accepted.
- [ ] **Authentication:** how the website's server authenticates (API key, token, signed request), how credentials are issued and rotated, and the IP allow-listing, if any.
- [ ] **Test environment:** a non-production URL and test credentials, so the integration can be tested without creating real bookings.
- [ ] **Responses:** the success response (does it return a reference number?), error codes, rate limits and expected response time.
- [ ] **Privacy and consent:** the items in section 4.
- [ ] **Contact and careers:** whether those forms should go to Servio too, and their endpoints once available.

Until every box is ticked, the form stays in preview mode.
