import type { LucideIcon } from "lucide-react";

type IconTileTone = "primary" | "soft" | "secondary" | "white";
type IconTileSize = "sm" | "md" | "lg";

const tones: Record<IconTileTone, string> = {
  primary: "bg-brand-primary text-brand-white",
  soft: "bg-brand-primary-soft text-brand-primary",
  secondary: "bg-brand-secondary text-brand-text",
  white: "bg-brand-white text-brand-primary ring-1 ring-brand-border",
};

const sizes: Record<IconTileSize, { box: string; icon: number }> = {
  sm: { box: "size-10 rounded-xl", icon: 18 },
  md: { box: "size-12 rounded-2xl", icon: 22 },
  lg: { box: "size-14 rounded-2xl", icon: 26 },
};

interface IconTileProps {
  Icon: LucideIcon;
  tone?: IconTileTone;
  size?: IconTileSize;
  className?: string;
}

export function IconTile({ Icon, tone = "soft", size = "md", className = "" }: IconTileProps) {
  return (
    <span className={`grid shrink-0 place-items-center ${sizes[size].box} ${tones[tone]} ${className}`}>
      <Icon aria-hidden="true" size={sizes[size].icon} strokeWidth={1.8} />
    </span>
  );
}
