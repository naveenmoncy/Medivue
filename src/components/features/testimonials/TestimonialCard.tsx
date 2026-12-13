import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/content/types";

// One patient testimonial. Ratings appear only for Google reviews, exactly as published there.
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { quote, authorName, context, rating, source, sourceUrl } = testimonial;
  return (
    <figure className="mv-card mv-card-soft flex h-full w-full flex-col p-6 pt-8 sm:p-7 sm:pt-9">
      <Quote aria-hidden="true" size={28} className="shrink-0 text-brand-secondary" />
      {source === "google" && rating ? (
        <p className="mt-4 flex items-center gap-1 text-brand-primary">
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} aria-hidden="true" size={16} className={index < rating ? "fill-current" : "opacity-30"} />
          ))}
          <span className="sr-only">Rated {rating} out of 5 on Google</span>
        </p>
      ) : null}
      <blockquote className="mt-4 flex-1 text-base leading-7 text-brand-text">“{quote}”</blockquote>
      <figcaption className="mt-6 border-t border-brand-border pt-4 text-sm">
        <span className="block font-heading font-bold text-brand-primary">{authorName}</span>
        {context ? <span className="mt-0.5 block text-brand-muted">{context}</span> : null}
        {source === "google" ? (
          sourceUrl ? (
            <a href={sourceUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs font-semibold text-brand-primary underline-offset-4 hover:underline">
              Review on Google
            </a>
          ) : (
            <span className="mt-1 block text-xs text-brand-muted">Review on Google</span>
          )
        ) : null}
      </figcaption>
    </figure>
  );
}
