import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "light" | "white";

interface ButtonCommonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

type ButtonLinkProps = ButtonCommonProps & {
  href: string;
  "aria-label"?: string;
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
    "border-2 border-brand-primary bg-brand-primary text-brand-white hover:border-brand-primary-deep hover:bg-brand-primary-deep",
  secondary:
    "border-2 border-brand-secondary bg-brand-secondary text-brand-text hover:brightness-105",
  outline:
    "border-2 border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary hover:text-brand-white",
  white:
    "border-2 border-brand-white bg-brand-white text-brand-primary hover:bg-brand-white-smoke",
  light:
    "border-2 border-brand-white/70 bg-transparent text-brand-white hover:border-brand-white hover:bg-brand-white hover:text-brand-primary",
};

function getButtonClassName(variant: ButtonVariant, className = "") {
  return `inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 pb-2.5 pt-3 font-heading text-[0.8125rem] font-semibold uppercase leading-none tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:pointer-events-none disabled:opacity-50 ${variantStyles[variant]} ${className}`;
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
