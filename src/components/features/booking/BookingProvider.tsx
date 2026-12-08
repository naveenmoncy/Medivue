"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { AppointmentRequestForm } from "@/components/features/booking/AppointmentRequestForm";

interface BookingContextValue {
  openBooking: (options?: { returnFocus?: HTMLElement | null }) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

/** Null outside the provider, so booking buttons fall back to the /book-appointment page. */
export const useBooking = () => useContext(BookingContext);

function lockScroll() {
  const root = document.documentElement;
  const scrollbar = window.innerWidth - root.clientWidth;
  root.style.overflow = "hidden";
  // Keep the page from shifting sideways when its scrollbar disappears.
  if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
}

function unlockScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.paddingRight = "";
}

/**
 * One booking dialog for the whole site. Every booking button opens it through useBooking(); the
 * /book-appointment page shows the same form for visitors who arrive there directly or without JavaScript.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dirty = useRef(false);
  const pressedBackdrop = useRef(false);
  const clearTimer = useRef<number | undefined>(undefined);
  const [session, setSession] = useState<{ key: number } | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  const openBooking = useCallback<BookingContextValue["openBooking"]>((options) => {
    window.clearTimeout(clearTimer.current);
    returnFocus.current = options?.returnFocus ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    dirty.current = false;
    setSession((current) => ({ key: (current?.key ?? 0) + 1 }));
  }, []);

  const closeBooking = useCallback(() => dialogRef.current?.close(), []);
  const setDirty = useCallback((value: boolean) => {
    dirty.current = value;
  }, []);

  // Each new session opens the dialog as a modal: the rest of the page becomes inert and Escape closes it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!session || !dialog || dialog.open) return;
    dialog.showModal();
    lockScroll();
  }, [session]);

  // Browser back or forward while the dialog is open closes it rather than leaving it over another page.
  useEffect(() => {
    window.addEventListener("popstate", closeBooking);
    return () => window.removeEventListener("popstate", closeBooking);
  }, [closeBooking]);

  function handleClose() {
    unlockScroll();
    const target = returnFocus.current;
    if (target?.isConnected) target.focus({ preventScroll: true });
    returnFocus.current = null;
    // Clear what was typed once the closing transition has finished; nothing is kept between visits.
    clearTimer.current = window.setTimeout(() => setSession(null), 300);
  }

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={handleClose}
        onPointerDown={(event) => {
          pressedBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          // A click on the overlay closes the dialog, unless the visitor has started filling it in.
          if (pressedBackdrop.current && event.target === event.currentTarget && !dirty.current) closeBooking();
        }}
        className="mv-dialog no-print m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto overscroll-contain rounded-[1.75rem] bg-brand-white p-0 text-brand-text shadow-[0_40px_90px_-30px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] max-sm:mb-0 max-sm:max-h-[calc(100dvh-0.75rem)] max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none max-sm:pb-[env(safe-area-inset-bottom)]"
      >
        {session ? (
          <AppointmentRequestForm
            key={session.key}
            variant="modal"
            titleId={titleId}
            descriptionId={descriptionId}
            onClose={closeBooking}
            onDirtyChange={setDirty}
          />
        ) : null}
      </dialog>
    </BookingContext.Provider>
  );
}
