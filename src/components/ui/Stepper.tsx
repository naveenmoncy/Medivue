import { Check } from "lucide-react";

interface StepperProps {
  steps: readonly string[];
  /** One-based index of the current step. */
  current: number;
  label: string;
}

export function Stepper({ steps, current, label }: StepperProps) {
  return (
    <div>
      <ol className="flex items-start" aria-label={label}>
        {steps.map((step, index) => {
          const number = index + 1;
          const isCurrent = number === current;
          const isComplete = number < current;
          const circle = isComplete
            ? "bg-brand-bridge text-brand-white"
            : isCurrent
              ? "bg-brand-primary text-brand-white ring-4 ring-brand-secondary/35"
              : "bg-brand-white text-brand-muted ring-1 ring-brand-border";

          return (
            <li
              key={step}
              aria-current={isCurrent ? "step" : undefined}
              className={`relative flex-1 text-center before:absolute before:left-1/2 before:top-4 before:h-0.5 before:w-full last:before:hidden ${isComplete ? "before:bg-brand-bridge" : "before:bg-brand-border"}`}
            >
              <span className={`relative z-10 mx-auto grid size-8 place-items-center rounded-full font-heading text-xs font-bold ${circle}`}>
                {isComplete ? <Check aria-hidden="true" size={15} /> : number}
              </span>
              <span className={`mt-2 hidden px-1 text-xs sm:block ${isCurrent ? "font-semibold text-brand-primary" : "text-brand-muted"}`}>{step}</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-center text-sm text-brand-muted sm:hidden">
        Step {current} of {steps.length}: <span className="font-semibold text-brand-primary">{steps[current - 1]}</span>
      </p>
    </div>
  );
}
