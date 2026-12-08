import type { LucideIcon } from "lucide-react";

type IconTileTone = "primary" | "soft" | "secondary" | "white";
type IconTileSize = "sm" | "md" | "lg";

// Tiles lean at the shared brand slant (see .mv-icon in globals.css); the icon stays upright.
const tones: Record<IconTileTone, string> = {
  primary: "mv-icon-primary",
  soft: "mv-icon-soft",
  secondary: "bg-brand-secondary text-brand-primary",
  white: "bg-brand-white text-brand-primary ring-1 ring-brand-border",
};

const sizes: Record<IconTileSize, { box: string; icon: number }> = {
  sm: { box: "h-10 w-11", icon: 18 },
  md: { box: "h-12 w-[3.25rem]", icon: 22 },
  lg: { box: "h-14 w-[3.75rem]", icon: 26 },
};

interface IconTileProps {
  Icon: LucideIcon;
  tone?: IconTileTone;
  size?: IconTileSize;
  className?: string;
}

export function IconTile({ Icon, tone = "soft", size = "md", className = "" }: IconTileProps) {
  return (
    <span className={`mv-icon ${sizes[size].box} ${tones[tone]} ${className}`}>
      <Icon aria-hidden="true" size={sizes[size].icon} strokeWidth={1.8} />
    </span>
  );
}
