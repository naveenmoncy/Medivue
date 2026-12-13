import { ShieldAlert } from "lucide-react";

// The medical-information notice shown with every patient education article and on the blog.
export function MedicalDisclaimer({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="Medical information disclaimer" className={`flex gap-4 rounded-r-md border-l-4 border-brand-primary bg-brand-primary-soft p-5 text-sm leading-6 text-brand-text ${className}`}>
      <ShieldAlert aria-hidden="true" size={22} className="mt-0.5 shrink-0 text-brand-primary" />
      <div>
        <p className="font-heading font-bold text-brand-primary">General health information only</p>
        <p className="mt-1.5">
          This article is for general information and is not a substitute for professional medical advice, diagnosis or treatment. Everyone’s situation is different: speak to a doctor or another qualified healthcare professional about your own health. In an emergency, contact your local emergency services immediately.
        </p>
      </div>
    </aside>
  );
}
