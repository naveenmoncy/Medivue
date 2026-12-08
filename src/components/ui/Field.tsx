import type { InputHTMLAttributes, ReactNode } from "react";

// Shared text-field styling for inputs, selects and textareas across the preview forms.
export const fieldClassName =
  "min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none transition-colors placeholder:text-brand-muted/70 hover:border-brand-primary/40 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 aria-invalid:border-brand-error aria-invalid:ring-2 aria-invalid:ring-brand-error/15";

export const labelClassName = "mb-2 block text-sm font-semibold text-brand-text";

/** The id of the message a field should reference through aria-describedby, if any. */
export function fieldDescribedBy(id: string, { error, hint }: { error?: string; hint?: string }) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

interface FormFieldProps {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

export function FormField({ label, htmlFor, hint, error, optional = false, className = "", children }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelClassName}>
        {label}
        {optional ? <span className="ml-1 font-normal text-brand-muted">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-2 text-sm font-medium text-brand-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="mt-2 text-sm text-brand-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className"> {
  id: string;
  label: string;
}

export function CheckboxField({ id, label, ...props }: CheckboxFieldProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-brand-border bg-brand-white p-4 transition-colors has-checked:border-brand-primary has-checked:bg-brand-primary-soft">
      <input id={id} type="checkbox" className="size-4 shrink-0 accent-brand-primary" {...props} />
      <label htmlFor={id} className="text-sm font-medium text-brand-text">
        {label}
      </label>
    </div>
  );
}
