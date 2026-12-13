"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { Armchair, Building2, ChevronLeft, ChevronRight, DoorOpen, Dumbbell, HeartPulse, ImageIcon, X, type LucideIcon } from "lucide-react";
import type { ContentCategory, GalleryItem } from "@/lib/content/types";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const categoryIcons: Record<string, LucideIcon> = {
  "clinic-interior": Armchair,
  "treatment-rooms": DoorOpen,
  "physiotherapy-facilities": Dumbbell,
  "womens-health": HeartPulse,
  "clinic-environment": Building2,
};

const ALL = "all";
const SWIPE_DISTANCE = 48;

/** The labelled stand-in for a photo that has not been supplied yet. */
function PlaceholderMedia({ item, categoryName, large = false }: { item: GalleryItem; categoryName: string; large?: boolean }) {
  const Icon = categoryIcons[item.categorySlug] ?? ImageIcon;
  return (
    <span className="mv-tint absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-brand-primary/25 px-3 text-center">
      <span aria-hidden="true" className={`grid place-items-center rounded-full bg-brand-white/80 text-brand-primary ring-1 ring-brand-border ${large ? "size-20" : "size-12"}`}>
        <Icon size={large ? 34 : 22} strokeWidth={1.8} />
      </span>
      <span className={`font-heading font-bold uppercase tracking-[0.16em] text-brand-primary ${large ? "text-xs" : "text-[0.58rem]"}`}>Photo to be supplied</span>
      {large ? <span className="text-sm text-brand-muted">{categoryName}</span> : null}
    </span>
  );
}

interface ClinicGalleryProps {
  clinicName: string;
  categories: ContentCategory[];
  items: GalleryItem[];
}

// The clinic photo gallery: category filters, a responsive grid and a lightbox. The lightbox is a
// native modal <dialog> (focus stays inside, Escape closes it), with previous/next buttons, arrow,
// Home and End keys, swiping on touch screens, and focus returned to the photo that opened it.
export function ClinicGallery({ clinicName, categories, items }: ClinicGalleryProps) {
  const [category, setCategory] = useState(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tileRefs = useRef(new Map<string, HTMLButtonElement>());
  const returnTo = useRef<string | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const pressedBackdrop = useRef(false);
  const captionId = useId();

  const usedCategories = categories.filter((item) => items.some((entry) => entry.categorySlug === item.slug));
  const visible = category === ALL ? items : items.filter((item) => item.categorySlug === category);
  const current = openIndex === null ? null : visible[openIndex] ?? null;
  const categoryName = (slug: string) => categories.find((item) => item.slug === slug)?.name ?? "Clinic";

  const open = (index: number) => {
    returnTo.current = visible[index]?.id ?? null;
    setOpenIndex(index);
  };

  const step = useCallback(
    (delta: number) => setOpenIndex((index) => (index === null || visible.length === 0 ? index : (index + delta + visible.length) % visible.length)),
    [visible.length],
  );

  // Open the dialog as a modal once an item is chosen; the page behind becomes inert and stops scrolling.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (openIndex === null || !dialog || dialog.open) return;
    dialog.showModal();
    lockScroll();
  }, [openIndex]);

  // Never leave the page locked if the gallery unmounts while open (e.g. navigating away).
  useEffect(() => () => unlockScroll(), []);

  const handleClose = () => {
    unlockScroll();
    const id = returnTo.current;
    setOpenIndex(null);
    if (id) tileRefs.current.get(id)?.focus({ preventScroll: true });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      setOpenIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setOpenIndex(visible.length - 1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  const chipClassName = (selected: boolean) =>
    `inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary max-sm:min-h-10 max-sm:px-3.5 max-sm:text-[0.82rem] ${
      selected ? "border-brand-primary bg-brand-primary text-brand-white" : "border-brand-border bg-brand-white text-brand-text hover:border-brand-primary hover:text-brand-primary"
    }`;

  const navButtonClassName =
    "grid size-12 shrink-0 place-items-center rounded-full bg-brand-white text-brand-primary shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] ring-1 ring-brand-border transition-colors hover:bg-brand-secondary hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary disabled:opacity-40";

  return (
    <div>
      {usedCategories.length > 1 ? (
        <div role="group" aria-label="Filter photos by category" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={category === ALL} onClick={() => setCategory(ALL)} className={chipClassName(category === ALL)}>
            All
            <span className="text-xs opacity-75">{items.length}</span>
          </button>
          {usedCategories.map((item) => (
            <button key={item.slug} type="button" aria-pressed={category === item.slug} onClick={() => setCategory(item.slug)} className={chipClassName(category === item.slug)}>
              {item.name}
              <span className="text-xs opacity-75">{items.filter((entry) => entry.categorySlug === item.slug).length}</span>
            </button>
          ))}
        </div>
      ) : null}

      <p role="status" aria-live="polite" className="sr-only">
        {category === ALL ? `Showing all ${items.length} photos.` : `Showing ${visible.length} photos in ${categoryName(category)}.`}
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item, index) => (
          <li key={item.id}>
            <figure>
              <button
                ref={(node) => {
                  if (node) tileRefs.current.set(item.id, node);
                  else tileRefs.current.delete(item.id);
                }}
                type="button"
                onClick={() => open(index)}
                aria-label={`${item.image ? "Open photo" : "Open placeholder"}: ${item.caption}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--mv-radius)*1.5)] bg-brand-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
              >
                {item.image ? (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
                    style={item.image.objectPosition ? { objectPosition: item.image.objectPosition } : undefined}
                  />
                ) : (
                  <PlaceholderMedia item={item} categoryName={categoryName(item.categorySlug)} />
                )}
              </button>
              <figcaption className="mt-2.5 px-0.5">
                <span className="block text-sm font-semibold leading-snug text-brand-text">{item.caption}</span>
                <span className="mt-0.5 block text-xs text-brand-muted">{categoryName(item.categorySlug)}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={captionId}
        onClose={handleClose}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          pressedBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          if (pressedBackdrop.current && event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="mv-dialog no-print m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl overflow-hidden rounded-[1.5rem] bg-brand-primary-deep p-0 text-brand-white shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] max-sm:max-h-[calc(100dvh-1rem)] max-sm:w-[calc(100%-1rem)]"
      >
        {current && openIndex !== null ? (
          <div className="flex max-h-[inherit] flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-brand-white/80">
                {clinicName} · {openIndex + 1} of {visible.length}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close gallery"
                autoFocus
                className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
              >
                <X aria-hidden="true" size={22} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center gap-3 px-3 sm:gap-4 sm:px-6">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" disabled={visible.length < 2} className={`${navButtonClassName} max-sm:hidden`}>
                <ChevronLeft aria-hidden="true" size={24} />
              </button>
              <div
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (pointerStart.current = null)}
                className="relative aspect-[4/3] max-h-[calc(100dvh-14rem)] min-h-0 flex-1 touch-pan-y select-none overflow-hidden rounded-xl bg-black/20 sm:max-h-[calc(100dvh-13rem)]"
              >
                {current.image ? (
                  <Image key={current.id} src={current.image.src} alt={current.image.alt} fill sizes="(max-width: 1024px) 100vw, 64rem" className="object-contain" />
                ) : (
                  <PlaceholderMedia item={current} categoryName={categoryName(current.categorySlug)} large />
                )}
              </div>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" disabled={visible.length < 2} className={`${navButtonClassName} max-sm:hidden`}>
                <ChevronRight aria-hidden="true" size={24} />
              </button>
            </div>

            <div className="flex items-center gap-3 px-4 pb-5 pt-4 sm:px-6">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" disabled={visible.length < 2} className={`${navButtonClassName} sm:hidden`}>
                <ChevronLeft aria-hidden="true" size={24} />
              </button>
              <div aria-live="polite" className="min-w-0 flex-1 max-sm:text-center">
                <p id={captionId} className="font-heading text-base font-bold leading-snug text-brand-white sm:text-lg">
                  {current.caption}
                </p>
                <p className="mt-0.5 text-sm text-brand-white/75">
                  {categoryName(current.categorySlug)}
                  {current.image ? null : " · Photo to be supplied"}
                </p>
              </div>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" disabled={visible.length < 2} className={`${navButtonClassName} sm:hidden`}>
                <ChevronRight aria-hidden="true" size={24} />
              </button>
            </div>
            <p className="sr-only">Use the left and right arrow keys to move between photos, and Escape to close.</p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
