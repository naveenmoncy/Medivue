import { preload } from "react-dom";
import { siteConfig } from "@/config/site";

// The approved Medivue International AV mark with the name set beneath it in the brand heading font.
//
// The supplied lockup (public/images/medivue-logo.png: AV mark above MEDIVUE INTERNATIONAL) prints
// INTERNATIONAL about 3px tall at header size, which nobody can read. No horizontal or vector
// version has been supplied, so the website composes the same arrangement from approved parts: the
// AV mark, byte-for-byte the company's site icon (src/app/icon.png, copied to MARK_SRC), above
// MEDIVUE and INTERNATIONAL as live text. Both words are fitted to the mark's width, so the lockup
// keeps one shape at every size. The mark is never redrawn, stretched or recoloured.
//
// The supplied lockup is still used where it appears large: social cards (src/lib/seo/og.tsx),
// structured data (src/config/seo.ts) and the booking PDF (src/lib/booking/pdf.ts). Replace both
// when Medivue supplies an official vector logo.

const MARK_SRC = "/images/medivue-av-mark.png";

// The mark's artwork inside the 512px icon, with a pixel of room on every side for its anti-aliased
// edges: x 42 to 470, y 169 to 343.
const MARK_CROP = { x: 42, y: 169, width: 428, height: 174 } as const;

// Lockup geometry in viewBox units, 100 wide. Each word is spaced out to the full width with
// textLength, so the lines align whatever font has loaded; the mark is centred above them, a little
// narrower, so the lockup fits the 76px header row with room above and below.
const WIDTH = 100;
const MARK_WIDTH = 86;
const MARK_HEIGHT = (MARK_WIDTH * MARK_CROP.height) / MARK_CROP.width;
const NAME = { size: 16, baseline: MARK_HEIGHT + 8 + 11.2 } as const;
const DESCRIPTOR = { size: 10.6, baseline: NAME.baseline + 5 + 7.42 } as const;
const HEIGHT = DESCRIPTOR.baseline + 0.3;

export function MedivueLogo({ className = "" }: { className?: string }) {
  // The logo sits in the header of every page, so the mark starts loading with the document.
  preload(MARK_SRC, { as: "image" });

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT.toFixed(2)}`}
      role="img"
      aria-label={siteConfig.name}
      className={`block h-auto select-none font-heading text-brand-text ${className || "w-24"}`}
      fill="currentColor"
    >
      {/* Multiply keeps the icon's white ground from showing as a box on the slightly tinted,
          translucent header; on white it changes nothing. */}
      <svg x={(WIDTH - MARK_WIDTH) / 2} width={MARK_WIDTH} height={MARK_HEIGHT} viewBox={`${MARK_CROP.x} ${MARK_CROP.y} ${MARK_CROP.width} ${MARK_CROP.height}`}>
        <image href={MARK_SRC} width={512} height={512} className="mix-blend-multiply" />
      </svg>
      <text x={0} y={NAME.baseline} textLength={WIDTH} lengthAdjust="spacing" fontSize={NAME.size} fontWeight={500}>
        MEDIVUE
      </text>
      <text x={0} y={DESCRIPTOR.baseline} textLength={WIDTH} lengthAdjust="spacing" fontSize={DESCRIPTOR.size} fontWeight={600}>
        INTERNATIONAL
      </text>
    </svg>
  );
}
