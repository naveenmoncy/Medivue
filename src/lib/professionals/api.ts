import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { isProfessionalSlug, normalizeProfessional, normalizeProfessionals } from "@/lib/professionals/normalize";
import { sampleProfessionalRecords } from "@/lib/professionals/sample";
import type { Professional, ProfessionalsResult } from "@/lib/professionals/types";

// Reads the professionals directory from the Medivue backend.
//
//   MEDIVUE_API_URL   Base URL of the API, e.g. https://api.example.com/v1 (server-only).
//   MEDIVUE_API_KEY   Optional; sent as "Authorization: Bearer <key>".
//
// Results are cached with `use cache` and tagged "professionals": they refresh every hour, and at
// once when the backend calls POST /api/revalidate/professionals after an edit. If the API cannot
// be reached, the directory shows its "profiles unavailable" state for a few minutes and retries.
// The contract the backend implements is in docs/PROFESSIONALS_API.md.

export const PROFESSIONALS_TAG = "professionals";

const PAGE_SIZE = 100;
const MAX_PAGES = 50;
const REQUEST_TIMEOUT_MS = 10_000;

interface ApiConfig {
  baseUrl: string;
  origin: string;
  apiKey?: string;
}

function readApiConfig(): ApiConfig | null {
  const raw = process.env.MEDIVUE_API_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw.endsWith("/") ? raw : `${raw}/`);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return { baseUrl: url.href, origin: url.origin, apiKey: process.env.MEDIVUE_API_KEY?.trim() || undefined };
  } catch {
    console.error("[professionals] MEDIVUE_API_URL is not a valid URL; the directory is shown as unconfigured.");
    return null;
  }
}

/** The demo profile appears only on the development server, and can be switched off there too. */
function samplesEnabled(): boolean {
  return process.env.NODE_ENV === "development" && process.env.MEDIVUE_SAMPLE_PROFESSIONALS !== "false";
}

const NOT_FOUND = Symbol("not-found");

async function requestJson(api: ApiConfig, path: string): Promise<unknown | typeof NOT_FOUND> {
  const response = await fetch(new URL(path, api.baseUrl), {
    headers: {
      Accept: "application/json",
      ...(api.apiKey ? { Authorization: `Bearer ${api.apiKey}` } : {}),
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (response.status === 404) return NOT_FOUND;
  if (!response.ok) throw new Error(`Medivue API responded with ${response.status} for ${path}`);
  return response.json();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Accepts a bare array, or an envelope such as { data: [...], pagination: { totalPages } }. */
function readPage(body: unknown, page: number): { items: unknown[]; hasMore: boolean } {
  if (Array.isArray(body)) return { items: body, hasMore: false };
  if (!isRecord(body)) throw new Error("Medivue API returned an unexpected professionals payload");

  const items = [body.data, body.results, body.items, body.professionals].find(Array.isArray);
  if (!items) throw new Error("Medivue API professionals payload has no data array");

  const meta = [body.pagination, body.meta].find(isRecord) ?? {};
  const totalPages = Number(meta.totalPages ?? meta.total_pages ?? meta.last_page ?? meta.pageCount ?? 0);
  const hasMore =
    (Number.isFinite(totalPages) && totalPages > page) ||
    meta.hasMore === true ||
    meta.has_more === true ||
    body.hasMore === true ||
    (typeof body.next === "string" && body.next.length > 0);

  return { items, hasMore: hasMore && items.length > 0 };
}

async function fetchAllProfessionals(api: ApiConfig): Promise<Professional[]> {
  const records: unknown[] = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const body = await requestJson(api, `professionals?page=${page}&pageSize=${PAGE_SIZE}`);
    if (body === NOT_FOUND) throw new Error("Medivue API has no /professionals endpoint");
    const { items, hasMore } = readPage(body, page);
    records.push(...items);
    if (!hasMore) break;
  }
  return normalizeProfessionals(records, { origin: api.origin });
}

/** Every published professional, in the backend's display order. */
export async function getProfessionals(): Promise<ProfessionalsResult> {
  "use cache";
  cacheTag(PROFESSIONALS_TAG);

  const api = readApiConfig();
  if (!api) {
    cacheLife("hours");
    return samplesEnabled()
      ? { professionals: normalizeProfessionals(sampleProfessionalRecords, { isSample: true }), source: "sample" }
      : { professionals: [], source: "unconfigured" };
  }

  try {
    const professionals = await fetchAllProfessionals(api);
    cacheLife("hours");
    return { professionals, source: "api" };
  } catch (error) {
    console.error("[professionals] Could not load the directory from the Medivue API:", error);
    cacheLife("minutes");
    return { professionals: [], source: "error" };
  }
}

/** One professional by slug, or null when there is no published profile with that slug. */
export async function getProfessional(slug: string): Promise<Professional | null> {
  "use cache";
  cacheTag(PROFESSIONALS_TAG, `${PROFESSIONALS_TAG}:${slug}`);

  if (!isProfessionalSlug(slug)) {
    cacheLife("hours");
    return null;
  }

  const api = readApiConfig();
  if (!api) {
    cacheLife("hours");
    const { professionals } = await getProfessionals();
    return professionals.find((professional) => professional.slug === slug) ?? null;
  }

  let failed = false;
  try {
    const body = await requestJson(api, `professionals/${encodeURIComponent(slug)}`);
    if (body !== NOT_FOUND) {
      const record = isRecord(body) && isRecord(body.data) ? body.data : body;
      const professional = normalizeProfessional(record, { origin: api.origin });
      if (professional?.slug === slug) {
        cacheLife("hours");
        return professional;
      }
    }
  } catch (error) {
    failed = true;
    console.error(`[professionals] Could not load profile "${slug}" from the Medivue API:`, error);
  }

  // The detail endpoint is optional: when it is missing, fails, or the backend has no slugs of its
  // own (the website then derives them from names), the directory listing supplies the profile.
  if (failed) cacheLife("minutes");
  else cacheLife("hours");
  const { professionals } = await getProfessionals();
  return professionals.find((professional) => professional.slug === slug) ?? null;
}
