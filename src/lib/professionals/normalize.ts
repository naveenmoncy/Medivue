import { clinics } from "@/data/clinics";
import { services } from "@/data/services";
import { getMediaOrigins } from "@/lib/professionals/media";
import type {
  ConsultationMode,
  Professional,
  ProfessionalEducation,
  ProfessionalLink,
  ProfessionalPhoto,
  ProfessionalRegistration,
} from "@/lib/professionals/types";

// Turns whatever the backend returns into the website's Professional shape. It accepts camelCase
// and snake_case keys and a few common alternative names, so the backend team has some freedom;
// docs/PROFESSIONALS_API.md lists the preferred names. Records without a name, or marked as
// unpublished, are dropped rather than shown half-filled.

type JsonRecord = Record<string, unknown>;

interface NormalizeOptions {
  /** Origin of the API, used to resolve relative photo paths such as "/uploads/a.jpg". */
  origin?: string;
  isSample?: boolean;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HIDDEN_STATUSES = new Set(["draft", "inactive", "archived", "hidden", "unpublished", "deleted"]);
const MODE_ORDER: ConsultationMode[] = ["clinic", "home", "online"];

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** The first of `keys` that holds a value. */
function field(record: JsonRecord, ...keys: string[]): unknown {
  for (const key of keys) {
    const value = record[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return undefined;
}

function text(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value !== "string") return undefined;
  const cleaned = value.replace(/\s+/g, " ").trim();
  return cleaned || undefined;
}

/** A string, or the name/label/title of an object such as { "name": "Physiotherapy" }. */
function label(value: unknown): string | undefined {
  return isRecord(value) ? text(field(value, "name", "label", "title", "value")) : text(value);
}

function unique(values: (string | undefined)[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    if (!value) continue;
    const key = value.toLocaleLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(value);
  }
  return result;
}

/** Arrays as they are; strings split on commas, semicolons or new lines that sit outside brackets. */
function rawList(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") return value.split(/[,;\n](?![^(]*\))/);
  return value === undefined ? [] : [value];
}

function list(value: unknown): string[] {
  return unique(rawList(value).map(label));
}

function bool(value: unknown): boolean | undefined {
  if (typeof value === "boolean") return value;
  if (value === 1 || value === "1" || value === "true" || value === "yes") return true;
  if (value === 0 || value === "0" || value === "false" || value === "no") return false;
  return undefined;
}

function wholeNumber(value: unknown, min: number, max: number): number | undefined {
  const parsed = typeof value === "number" ? value : typeof value === "string" ? Number.parseInt(value, 10) : Number.NaN;
  if (!Number.isFinite(parsed)) return undefined;
  const rounded = Math.floor(parsed);
  return rounded >= min && rounded <= max ? rounded : undefined;
}

export function isProfessionalSlug(value: string): boolean {
  return value.length <= 120 && SLUG_PATTERN.test(value);
}

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

/** "kollam-east" → "Kollam East", for clinic or service names that arrive as bare slugs. */
function humanize(value: string): string {
  if (!SLUG_PATTERN.test(value)) return value;
  return value.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

function readName(raw: JsonRecord): string | undefined {
  const direct = text(field(raw, "name", "fullName", "full_name", "displayName", "display_name"));
  if (direct) return direct;
  const parts = [
    text(field(raw, "title", "prefix", "salutation")),
    text(field(raw, "firstName", "first_name", "givenName", "given_name")),
    text(field(raw, "lastName", "last_name", "familyName", "family_name", "surname")),
  ].filter(Boolean);
  return parts.length > 1 ? parts.join(" ") : undefined;
}

function readPhoto(raw: JsonRecord, name: string, origin?: string): ProfessionalPhoto | undefined {
  const value = field(raw, "photo", "photoUrl", "photo_url", "image", "imageUrl", "image_url", "avatar", "profileImage", "profile_image");
  const record = isRecord(value) ? value : undefined;
  const source = record ? text(field(record, "url", "src", "href")) : text(value);
  if (!source) return undefined;

  let url: URL;
  try {
    url = origin ? new URL(source, origin) : new URL(source);
  } catch {
    // A site-relative path with no API origin to resolve it against, e.g. sample data.
    return source.startsWith("/") && !source.startsWith("//")
      ? { src: source, alt: `Photograph of ${name}`, optimized: true }
      : undefined;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;

  const position = text(field(record ?? {}, "objectPosition", "object_position", "focalPoint", "focal_point"));
  return {
    src: url.href,
    alt: text(field(record ?? {}, "alt", "altText", "alt_text")) ?? `Photograph of ${name}`,
    objectPosition: position && /^[a-z0-9.%\s-]+$/i.test(position) ? position : undefined,
    optimized: getMediaOrigins().includes(url.origin),
  };
}

function readServices(value: unknown): ProfessionalLink[] {
  const links = rawList(value).map((item): ProfessionalLink | undefined => {
    const name = isRecord(item) ? label(item) : text(item);
    const slug = isRecord(item) ? text(field(item, "slug")) : undefined;
    const key = (slug ?? name ?? "").toLocaleLowerCase();
    if (!key) return undefined;
    const match = services.find((service) => service.slug === key || service.name.toLocaleLowerCase() === key);
    return match ? { name: match.name, slug: match.slug } : { name: humanize(name ?? key) };
  });
  return dedupeLinks(links);
}

function readClinics(value: unknown): ProfessionalLink[] {
  const links = rawList(value).map((item): ProfessionalLink | undefined => {
    const name = isRecord(item) ? label(item) : text(item);
    const slug = isRecord(item) ? text(field(item, "slug")) : undefined;
    const key = (slug ?? name ?? "").toLocaleLowerCase();
    if (!key) return undefined;
    const match = clinics.find((clinic) =>
      [clinic.slug, ...(clinic.previousSlugs ?? []), clinic.name, clinic.city, clinic.city.split(",")[0]].some(
        (candidate) => candidate.trim().toLocaleLowerCase() === key,
      ),
    );
    return match ? { name: match.displayName, slug: match.slug } : { name: humanize(name ?? key) };
  });
  return dedupeLinks(links);
}

/** Drops repeats by slug where there is one, so two clinics sharing a display name both stay linked. */
function dedupeLinks(links: (ProfessionalLink | undefined)[]): ProfessionalLink[] {
  const keys = unique(links.map((link) => (link ? link.slug ?? link.name : undefined)));
  return keys.map((key) => links.find((link) => link && (link.slug ?? link.name) === key) as ProfessionalLink);
}

function readModes(value: unknown): ConsultationMode[] {
  const modes = new Set<ConsultationMode>();
  for (const item of list(value)) {
    const mode = item.toLocaleLowerCase();
    if (/online|video|tele|virtual|remote/.test(mode)) modes.add("online");
    else if (/home/.test(mode)) modes.add("home");
    else if (/clinic|in[\s-]?person|centre|center|opd/.test(mode)) modes.add("clinic");
  }
  return MODE_ORDER.filter((mode) => modes.has(mode));
}

function readParagraphs(value: unknown): string[] {
  const parts = Array.isArray(value) ? value : typeof value === "string" ? value.split(/\n\s*\n/) : [];
  return parts.map(text).filter((part): part is string => Boolean(part));
}

function readEducation(value: unknown): ProfessionalEducation[] {
  return rawList(value)
    .map((item): ProfessionalEducation | undefined => {
      if (!isRecord(item)) {
        const degree = text(item);
        return degree ? { degree } : undefined;
      }
      const degree = text(field(item, "degree", "qualification", "title", "name", "course"));
      if (!degree) return undefined;
      return {
        degree,
        institution: text(field(item, "institution", "college", "university", "school")),
        year: wholeNumber(field(item, "year", "yearOfCompletion", "year_of_completion", "graduationYear", "graduation_year"), 1950, 2100),
      };
    })
    .filter((item): item is ProfessionalEducation => Boolean(item));
}

function readRegistrations(raw: JsonRecord): ProfessionalRegistration[] {
  const registrations = rawList(field(raw, "registrations", "registration", "licences", "licenses"))
    .map((item): ProfessionalRegistration | undefined => {
      if (!isRecord(item)) {
        const body = text(item);
        return body ? { body } : undefined;
      }
      const body = text(field(item, "body", "council", "authority", "issuer", "name"));
      const number = text(field(item, "number", "registrationNumber", "registration_number", "id"));
      return body ? { body, number } : number ? { body: "Registration", number } : undefined;
    })
    .filter((item): item is ProfessionalRegistration => Boolean(item));

  const topLevelNumber = text(field(raw, "registrationNumber", "registration_number"));
  if (topLevelNumber && !registrations.some((item) => item.number === topLevelNumber)) {
    registrations.push({
      body: text(field(raw, "registrationCouncil", "registration_council", "registrationBody", "registration_body")) ?? "Registration",
      number: topLevelNumber,
    });
  }
  return registrations;
}

function isHidden(raw: JsonRecord): boolean {
  const flags = ["published", "isPublished", "is_published", "active", "isActive", "is_active", "visible", "isVisible", "is_visible"];
  if (flags.some((key) => bool(raw[key]) === false)) return true;
  const status = text(raw.status)?.toLocaleLowerCase();
  return status ? HIDDEN_STATUSES.has(status) : false;
}

/** One backend record → Professional, or null when it has no name or is not published. */
export function normalizeProfessional(input: unknown, options: NormalizeOptions = {}): Professional | null {
  if (!isRecord(input) || isHidden(input)) return null;

  const name = readName(input);
  if (!name) return null;

  const givenSlug = text(field(input, "slug", "handle"))?.toLowerCase();
  const id = text(field(input, "id", "uuid", "_id", "code")) ?? givenSlug ?? slugify(name);
  const slug = givenSlug && isProfessionalSlug(givenSlug) ? givenSlug : slugify(givenSlug ?? name) || slugify(id);
  if (!slug) return null;

  const experienceValue = field(input, "experienceYears", "experience_years", "yearsOfExperience", "years_of_experience", "experience");
  const availability = field(input, "availability", "schedule", "consultationHours", "consultation_hours", "timings");

  return {
    id,
    slug,
    name,
    designation: label(field(input, "designation", "jobTitle", "job_title", "role")),
    discipline: label(field(input, "discipline", "department", "profession", "category")),
    photo: readPhoto(input, name, options.origin),
    qualifications: list(field(input, "qualifications", "degrees", "credentials")),
    experienceYears: wholeNumber(experienceValue, 0, 70),
    specialisations: list(
      field(input, "specialisations", "specializations", "specialities", "specialties", "expertise", "areasOfFocus", "areas_of_focus", "focusAreas", "focus_areas", "speciality", "specialty"),
    ),
    conditionsTreated: list(field(input, "conditionsTreated", "conditions_treated", "conditions")),
    services: readServices(field(input, "services", "serviceSlugs", "service_slugs")),
    clinics: readClinics(field(input, "clinics", "locations", "clinicSlugs", "clinic_slugs", "branches")),
    consultationModes: readModes(field(input, "consultationModes", "consultation_modes", "modes", "careModes", "care_modes")),
    languages: list(field(input, "languages", "languagesSpoken", "languages_spoken")),
    availability: Array.isArray(availability) ? list(availability).join("; ") || undefined : text(availability),
    summary: text(field(input, "summary", "tagline", "headline", "shortBio", "short_bio")),
    biography: readParagraphs(field(input, "biography", "bio", "about", "description")),
    education: readEducation(field(input, "education", "educationHistory", "education_history")),
    registrations: readRegistrations(input),
    memberships: list(field(input, "memberships", "professionalMemberships", "professional_memberships", "associations")),
    awards: list(field(input, "awards", "achievements", "honours", "honors")),
    acceptingAppointments: bool(field(input, "acceptingAppointments", "accepting_appointments", "bookable", "isBookable", "is_bookable")) ?? true,
    ...(options.isSample ? { isSample: true } : {}),
  };
}

function sortOrder(input: unknown): number {
  if (!isRecord(input)) return Number.MAX_SAFE_INTEGER;
  return wholeNumber(field(input, "sortOrder", "sort_order", "displayOrder", "display_order", "order"), -1_000_000, 1_000_000) ?? Number.MAX_SAFE_INTEGER;
}

/** Many records → a clean list: unpublished and nameless records dropped, duplicate slugs merged, sorted. */
export function normalizeProfessionals(inputs: unknown[], options: NormalizeOptions = {}): Professional[] {
  const entries = inputs
    .map((input) => ({ order: sortOrder(input), professional: normalizeProfessional(input, options) }))
    .filter((entry): entry is { order: number; professional: Professional } => entry.professional !== null);

  const bySlug = new Map<string, { order: number; professional: Professional }>();
  for (const entry of entries) {
    if (!bySlug.has(entry.professional.slug)) bySlug.set(entry.professional.slug, entry);
  }

  return [...bySlug.values()]
    .sort((a, b) => a.order - b.order || a.professional.name.localeCompare(b.professional.name))
    .map((entry) => entry.professional);
}
