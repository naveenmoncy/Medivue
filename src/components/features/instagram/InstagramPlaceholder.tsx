import { InstagramIcon } from "@/components/features/instagram/InstagramIcon";

const tiles = [
  "bg-[linear-gradient(140deg,var(--color-primary),var(--color-bridge))] text-brand-white",
  "mv-tint text-brand-primary",
  "bg-[linear-gradient(140deg,var(--color-bridge),var(--color-secondary))] text-brand-white",
];

// Shown until Medivue approves individual posts for the website (src/lib/content/instagram-config.ts).
// The tiles are decorative: they stand in for posts without pretending to be any.
export function InstagramPlaceholder() {
  return (
    <div className="mv-card grid items-center gap-8 p-6 pt-8 sm:p-8 sm:pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
      <ul aria-hidden="true" className="grid grid-cols-3 gap-3 sm:gap-4">
        {tiles.map((tone, index) => (
          <li key={tone} className={`relative grid aspect-square place-items-center overflow-hidden rounded-[calc(var(--mv-radius)*1.5)] ${tone}`}>
            <InstagramIcon size={36} className={index === 1 ? "opacity-60" : "opacity-85"} />
            <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap font-heading text-[0.55rem] font-bold uppercase tracking-[0.16em] opacity-85 max-sm:hidden">
              Coming soon
            </span>
          </li>
        ))}
      </ul>
      <div>
        <p className="mv-eyebrow text-[0.62rem] text-brand-primary">Instagram posts</p>
        <h3 className="mt-2 font-heading text-2xl font-bold leading-snug text-brand-primary">Selected posts coming soon</h3>
        <p className="mt-3 text-sm leading-6 text-brand-muted">
          Medivue will choose posts to feature here. In the meantime, visit our official profile for the latest updates.
        </p>
      </div>
    </div>
  );
}
