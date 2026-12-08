import { Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

type NoticeTone = "preview" | "urgent";

interface NoticeProps {
  tone?: NoticeTone;
  title?: string;
  surface?: "soft" | "white";
  className?: string;
  children: ReactNode;
}

// The short green-edged note used for "website preview" and safety reminders.
export function Notice({ tone = "preview", title, surface = "soft", className = "", children }: NoticeProps) {
  const Icon = tone === "urgent" ? TriangleAlert : Info;
  const edge = tone === "urgent" ? "border-brand-primary" : "border-brand-secondary";
  const fill = surface === "white" ? "bg-brand-white ring-1 ring-brand-border" : "bg-brand-soft";

  return (
    <div className={`flex gap-3 rounded-r-md border-l-4 p-4 text-sm leading-6 text-brand-muted ${edge} ${fill} ${className}`}>
      <Icon aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-primary" />
      <div className="min-w-0">
        {title ? <p className="font-semibold text-brand-text">{title}</p> : null}
        <div className={title ? "mt-1" : ""}>{children}</div>
      </div>
    </div>
  );
}
