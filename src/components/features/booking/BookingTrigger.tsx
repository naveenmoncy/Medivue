"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode, RefObject } from "react";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { useBooking } from "@/components/features/booking/BookingProvider";
import { siteConfig } from "@/config/site";

interface BookingTriggerProps {
  children: ReactNode;
  /** "button" uses the shared Button styles; "link" takes the className as given. */
  appearance?: "button" | "link";
  variant?: ButtonVariant;
  className?: string;
  "aria-label"?: string;
  /** Runs before the dialog opens, e.g. to close the mobile menu. */
  onOpen?: () => void;
  /** Where focus returns when the dialog closes, if the trigger itself will be gone by then. */
  returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Opens the booking dialog. It is a real link to /book-appointment, so a new-tab click, or a visit before
 * JavaScript has loaded, still reaches the same form.
 */
export function BookingTrigger({ children, appearance = "button", variant, className, onOpen, returnFocusRef, "aria-label": ariaLabel }: BookingTriggerProps) {
  const booking = useBooking();
  const href = siteConfig.navigation.appointment.href;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!booking || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const trigger = event.currentTarget;
    onOpen?.();
    booking.openBooking({ returnFocus: returnFocusRef?.current ?? trigger });
  }

  if (appearance === "link") {
    return (
      <Link href={href} onClick={handleClick} className={className} aria-label={ariaLabel} aria-haspopup="dialog">
        {children}
      </Link>
    );
  }

  return (
    <Button href={href} onClick={handleClick} variant={variant} className={className} aria-label={ariaLabel} aria-haspopup="dialog">
      {children}
    </Button>
  );
}
