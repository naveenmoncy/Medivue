"use client";

import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";

type Network = "whatsapp" | "facebook" | "linkedin" | "x";

const networks: { id: Network; label: string; mark: string }[] = [
  { id: "whatsapp", label: "WhatsApp", mark: "WA" },
  { id: "facebook", label: "Facebook", mark: "f" },
  { id: "linkedin", label: "LinkedIn", mark: "in" },
  { id: "x", label: "X", mark: "X" },
];

function shareUrl(network: Network, url: string, title: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  switch (network) {
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    case "x":
      return `https://x.com/intent/post?url=${u}&text=${t}`;
  }
}

const buttonClassName =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-border bg-brand-white px-4 text-sm font-semibold text-brand-text transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary";

// Plain share links: no third-party scripts or tracking. The page address is read when a button is
// pressed, so sharing works on any domain the site is served from.
export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  // Set when the browser refuses clipboard access: the address is then shown to copy by hand.
  const [manualUrl, setManualUrl] = useState<string | null>(null);

  const open = (network: Network) => {
    window.open(shareUrl(network, window.location.href.split("#")[0], title), "_blank", "noopener,noreferrer,width=640,height=560");
  };

  const email = () => {
    const url = window.location.href.split("#")[0];
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n\n${url}`)}`;
  };

  const copy = async () => {
    const url = window.location.href.split("#")[0];
    try {
      await navigator.clipboard.writeText(url);
      setManualUrl(null);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setManualUrl(url);
    }
  };

  return (
    <div>
      <ul className="flex flex-wrap gap-2" aria-label="Share this article">
        {networks.map(({ id, label, mark }) => (
          <li key={id}>
            <button type="button" onClick={() => open(id)} className={buttonClassName}>
              <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-brand-primary font-heading text-[0.6rem] font-bold text-brand-white">
                {mark}
              </span>
              {label}
              <span className="sr-only"> (opens in a new window)</span>
            </button>
          </li>
        ))}
        <li>
          <button type="button" onClick={email} className={buttonClassName}>
            <Mail aria-hidden="true" size={17} className="text-brand-primary" />
            Email
          </button>
        </li>
        <li>
          <button type="button" onClick={copy} className={buttonClassName}>
            {copied ? <Check aria-hidden="true" size={17} className="text-brand-primary" /> : <Link2 aria-hidden="true" size={17} className="text-brand-primary" />}
            {copied ? "Link copied" : "Copy link"}
          </button>
        </li>
      </ul>
      <p role="status" aria-live="polite" className="sr-only">
        {copied ? "Article link copied to the clipboard." : manualUrl ? "The link could not be copied automatically. It is shown below to copy." : ""}
      </p>
      {manualUrl ? (
        <label className="mt-3 block text-xs text-brand-muted">
          Copy this link:
          <input
            readOnly
            value={manualUrl}
            onFocus={(event) => event.currentTarget.select()}
            className="mt-1.5 block w-full rounded-md border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          />
        </label>
      ) : null}
    </div>
  );
}
