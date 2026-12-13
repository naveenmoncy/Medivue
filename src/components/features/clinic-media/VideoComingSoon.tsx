import { Clapperboard, Play } from "lucide-react";

// The designed stand-in shown until approved clinic footage is supplied. Nothing here plays.
export function VideoComingSoon({ title }: { title: string }) {
  return (
    <figure className="relative aspect-video w-full overflow-hidden rounded-[calc(var(--mv-radius)*2)] bg-brand-white/5 ring-1 ring-white/20">
      <div aria-hidden="true" className="mv-gradient-cta absolute inset-0 opacity-80" />
      <div aria-hidden="true" className="mv-watermark-light absolute inset-0" />
      <span aria-hidden="true" className="absolute right-[12%] top-0 h-full w-2.5 -skew-x-[18deg] bg-brand-secondary/70" />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
        <span aria-hidden="true" className="grid size-16 place-items-center rounded-full border-2 border-white/50 text-brand-white/80 sm:size-20">
          <Play size={28} className="translate-x-0.5" />
        </span>
        <figcaption>
          <span className="flex items-center justify-center gap-2 font-heading text-lg font-bold text-brand-white sm:text-xl">
            <Clapperboard aria-hidden="true" size={20} className="text-brand-secondary" />
            Clinic video coming soon
          </span>
          <span className="mt-1.5 block text-sm text-brand-white/80">
            <span className="sr-only">{title}. </span>Footage will be added once Medivue supplies it.
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
