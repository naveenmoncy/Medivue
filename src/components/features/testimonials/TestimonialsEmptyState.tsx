import { MessageSquareQuote, Quote } from "lucide-react";
import { IconTile } from "@/components/ui/IconTile";

// Shown until Medivue approves real patient stories or connects Google Reviews. The faded cards
// preview the layout only: they carry no names, quotes or ratings.
export function TestimonialsEmptyState() {
  return (
    <div className="mv-card mv-card-soft flex h-full flex-col p-6 pt-8 sm:p-8 sm:pt-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <IconTile Icon={MessageSquareQuote} tone="primary" />
        <div>
          <p className="mv-eyebrow text-[0.62rem] text-brand-primary">Coming soon</p>
          <h3 className="mt-2 font-heading text-2xl font-bold leading-snug text-brand-primary">Patient experiences coming soon.</h3>
          <p className="mt-3 max-w-xl text-sm leading-6 text-brand-muted">
            We will share patients’ own words here once they have given permission, and once Medivue’s Google Reviews are connected. We never publish invented reviews or ratings.
          </p>
        </div>
      </div>
      <ul aria-hidden="true" className="mt-8 grid gap-4 sm:grid-cols-2">
        {[0, 1].map((index) => (
          <li key={index} className={`rounded-[var(--mv-radius)] border border-dashed border-brand-border bg-brand-white/70 p-5 ${index === 1 ? "max-sm:hidden" : ""}`}>
            <Quote size={22} className="text-brand-secondary/70" />
            <span className="mt-4 block h-2.5 w-full rounded-full bg-brand-border/70" />
            <span className="mt-2.5 block h-2.5 w-11/12 rounded-full bg-brand-border/70" />
            <span className="mt-2.5 block h-2.5 w-3/5 rounded-full bg-brand-border/70" />
            <span className="mt-6 block h-2.5 w-24 rounded-full bg-brand-primary/15" />
          </li>
        ))}
      </ul>
    </div>
  );
}
