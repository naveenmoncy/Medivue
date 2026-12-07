import Image from "next/image";

// Keep this single asset reference easy to replace when Medivue supplies its official SVG master.
export function MedivueLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/medivue-logo.png"
      alt="Medivue Physiotherapy"
      width={974}
      height={680}
      priority
      className={`h-auto w-20 object-contain sm:w-24 ${className}`}
    />
  );
}
