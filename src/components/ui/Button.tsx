import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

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

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border border-brand-primary bg-brand-primary text-brand-white hover:brightness-95",
  secondary:
    "border border-brand-secondary bg-brand-secondary/25 text-brand-text hover:bg-brand-secondary/40",
  outline:
    "border border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary/5",
};

function getButtonClassName(variant: ButtonVariant, className = "") {
  return `inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:pointer-events-none disabled:opacity-50 ${variantStyles[variant]} ${className}`;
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
