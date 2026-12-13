import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** One look for every Open Graph and Twitter card: Medivue Blue field, the logo on a white card, a Citrus Green foot. */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface OgImageOptions {
  kicker?: string;
  title: string;
  subtitle?: string;
}

const blue = "#0e5285";
const green = "#94c000";
const bridge = "#2f7f7a";

// Read once at module load, synchronously: predictable work that prerenders at build time, so the
// image is a static file rather than a function invoked for every social-card fetch.
const logoSrc = `data:image/png;base64,${readFileSync(join(process.cwd(), "public", "images", "medivue-logo.png")).toString("base64")}`;

export function renderOgImage({ kicker = "Medivue International · Kerala", title, subtitle }: OgImageOptions) {
  const titleSize = title.length > 56 ? 44 : title.length > 36 ? 52 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#ffffff",
          fontFamily: "sans-serif",
          background: `linear-gradient(118deg, ${blue} 0%, ${blue} 48%, ${bridge} 100%)`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 780, padding: "64px 56px 72px 64px" }}>
          <div style={{ display: "flex", width: 64, height: 6, borderRadius: 3, background: green, marginBottom: 26 }} />
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 5, textTransform: "uppercase", opacity: 0.92 }}>{kicker}</div>
          <div style={{ display: "flex", fontSize: titleSize, fontWeight: 700, lineHeight: 1.1, marginTop: 20 }}>{title}</div>
          {subtitle ? <div style={{ display: "flex", fontSize: 25, lineHeight: 1.4, marginTop: 22, opacity: 0.9 }}>{subtitle}</div> : null}
          <div style={{ display: "flex", fontSize: 22, marginTop: 34, color: green, fontWeight: 700 }}>medivue.life</div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", paddingRight: 24 }}>
          <div style={{ display: "flex", background: "#ffffff", borderRadius: 22, padding: 28, boxShadow: "0 30px 60px rgba(0,0,0,0.28)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={320} height={225} alt="" />
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 14, display: "flex", background: `linear-gradient(90deg, ${green}, ${bridge})` }} />
      </div>
    ),
    { ...ogSize },
  );
}
