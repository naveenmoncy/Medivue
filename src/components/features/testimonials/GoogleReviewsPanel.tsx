import { ExternalLink, MessageSquareText } from "lucide-react";
import { getButtonClassName } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { getGoogleReviewsUrl } from "@/lib/content/reviews-config";

// Where patients can read Medivue's Google reviews. Until Medivue confirms its Google Business
// Profile link (src/lib/content/reviews-config.ts) the button stays disabled with a short note.
// No rating, star count or review total is shown: those must come from Google itself.
export function GoogleReviewsPanel({ className = "" }: { className?: string }) {
  const reviewsUrl = getGoogleReviewsUrl();
  const noteId = "google-reviews-note";

  return (
    <aside aria-labelledby="google-reviews-title" className={`mv-panel flex flex-col p-7 pl-9 sm:p-8 sm:pl-10 ${className}`}>
      <IconTile Icon={MessageSquareText} tone="secondary" />
      <p className="mv-eyebrow mt-6 text-[0.64rem] text-brand-secondary">Google Reviews</p>
      <h3 id="google-reviews-title" className="mt-2 font-heading text-2xl font-bold leading-snug text-brand-white">
        Read patient reviews on Google
      </h3>
      <p className="mt-3 text-sm leading-6 text-brand-white/85">
        Patients can share their experience of Medivue publicly on Google. Reviews are written and published by Google users, not by Medivue.
      </p>
      <div className="mt-auto pt-7">
        {reviewsUrl ? (
          <a href={reviewsUrl} target="_blank" rel="noreferrer" className={getButtonClassName("secondary", "w-full sm:w-auto")}>
            View Google Reviews <ExternalLink aria-hidden="true" size={16} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <>
            <button type="button" disabled aria-describedby={noteId} className={getButtonClassName("secondary", "w-full sm:w-auto")}>
              View Google Reviews
            </button>
            <p id={noteId} className="mt-3 text-xs leading-5 text-brand-white/75">
              The link will be added once Medivue’s Google Business Profile is confirmed.
            </p>
          </>
        )}
      </div>
    </aside>
  );
}
