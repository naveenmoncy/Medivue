import type { ArticleBlock } from "@/lib/content/types";

// Formatting shared by content pages. Dates are shown in India Standard Time, where Medivue's
// clinics are, with a fixed locale so the server and every browser print the same text.

const TIME_ZONE = "Asia/Kolkata";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: TIME_ZONE });
const shortDateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TIME_ZONE });
const weekdayFormatter = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: TIME_ZONE });
const dayFormatter = new Intl.DateTimeFormat("en-GB", { day: "2-digit", timeZone: TIME_ZONE });
const monthFormatter = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: TIME_ZONE });
const yearFormatter = new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: TIME_ZONE });
const timePartsFormatter = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: TIME_ZONE });

/** "8 March 2027" */
export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

/** "8 Mar 2027" */
export function formatShortDate(iso: string): string {
  return shortDateFormatter.format(new Date(iso));
}

/** "Monday" */
export function formatWeekday(iso: string): string {
  return weekdayFormatter.format(new Date(iso));
}

/** Day, month and year for a calendar badge: { day: "08", month: "Mar", year: "2027" }. */
export function calendarParts(iso: string): { day: string; month: string; year: string } {
  const date = new Date(iso);
  // en-GB writes September as "Sept"; a calendar tab keeps every month to three letters.
  return { day: dayFormatter.format(date), month: monthFormatter.format(date).slice(0, 3), year: yearFormatter.format(date) };
}

/** "10:00 am", built from parts so every engine prints the same lowercase form. */
export function formatTime(iso: string): string {
  const parts = timePartsFormatter.formatToParts(new Date(iso));
  const hour = parts.find((part) => part.type === "hour")?.value ?? "";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
  const period = (parts.find((part) => part.type === "dayPeriod")?.value ?? "").toLowerCase().replace(/\./g, "");
  return `${hour}:${minute} ${period}`.trim();
}

/** "10:00 am to 12:00 pm IST", or the start time alone. */
export function formatTimeRange(startsAt: string, endsAt?: string): string {
  return endsAt ? `${formatTime(startsAt)} to ${formatTime(endsAt)} IST` : `${formatTime(startsAt)} IST`;
}

const WORDS_PER_MINUTE = 200;

/** Reading time in whole minutes, at least one. */
export function estimateReadingMinutes(blocks: ArticleBlock[]): number {
  const text = blocks
    .map((block) => {
      if (block.type === "list") return block.items.join(" ");
      if (block.type === "callout") return `${block.title ?? ""} ${block.text}`;
      return block.text;
    })
    .join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
