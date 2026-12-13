import { Plus } from "lucide-react";

export interface FaqListItem {
  question: string;
  answer: string;
}

interface FaqListProps {
  items: readonly FaqListItem[];
  numbered?: boolean;
  className?: string;
}

// Native disclosure list in the print style: numbered questions, green plus that turns into a cross.
export function FaqList({ items, numbered = true, className = "" }: FaqListProps) {
  return (
    <div className={`divide-y divide-brand-border border-y border-brand-border ${className}`}>
      {items.map((item, index) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-start gap-4 py-5 pr-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary [&::-webkit-details-marker]:hidden">
            {numbered ? (
              <span aria-hidden="true" className="mv-num w-8 shrink-0 pt-1 text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : null}
            <span className="min-w-0 flex-1 font-heading [overflow-wrap:anywhere] text-base font-bold leading-snug text-brand-primary sm:text-lg">{item.question}</span>
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-brand-border text-brand-primary transition-all group-hover:border-brand-bridge group-open:rotate-45 group-open:border-brand-secondary group-open:bg-brand-secondary group-open:text-brand-primary"
            >
              <Plus size={16} />
            </span>
          </summary>
          <p className={`pb-6 pr-12 text-sm leading-6 text-brand-muted sm:text-base ${numbered ? "pl-12" : ""}`}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
