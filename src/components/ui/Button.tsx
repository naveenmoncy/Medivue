import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "accent" | "light" | "white";

interface ButtonCommonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

type ButtonLinkProps = ButtonCommonProps & {
  href: string;
  "aria-label"?: string;
  "aria-haspopup"?: "dialog";
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

type ButtonElementProps = ButtonCommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

type ButtonProps = ButtonLinkProps | ButtonElementProps;

// Citrus Green carries Abyss Black text: white on green does not meet contrast requirements.
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border-2 border-brand-primary bg-brand-primary text-brand-white hover:border-brand-primary-deep hover:bg-brand-primary-deep hover:shadow-[0_14px_30px_-14px_color-mix(in_srgb,var(--color-primary)_70%,transparent)]",
  secondary:
    "border-2 border-brand-secondary bg-brand-secondary text-brand-text hover:brightness-105 hover:shadow-[0_14px_30px_-14px_color-mix(in_srgb,var(--color-secondary)_80%,transparent)]",
  outline:
    "border-2 border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary hover:text-brand-white",
  // Green outline with Medivue Blue text, after the "ALL ARE WELCOME" tag on the invitation.
  accent:
    "border-2 border-brand-secondary bg-transparent text-brand-primary hover:bg-brand-secondary-soft",
  white:
    "border-2 border-brand-white bg-brand-white text-brand-primary hover:bg-brand-white-smoke",
  light:
    "border-2 border-brand-white/70 bg-transparent text-brand-white hover:border-brand-white hover:bg-brand-white hover:text-brand-primary",
};

function getButtonClassName(variant: ButtonVariant, className = "") {
  return `inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 font-heading text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] transition-[color,background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:pointer-events-none disabled:opacity-50 ${variantStyles[variant]} ${className}`;
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const className = getButtonClassName(variant, props.className);

  if (props.href !== undefined) {
    return (
      <Link
        href={props.href}
        className={className}
        aria-label={props["aria-label"]}
        aria-haspopup={props["aria-haspopup"]}
        onClick={props.onClick}
      >
        {props.children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
      onClick={props.onClick}
      className={className}
    >
      {props.children}
    </button>
  );
}
