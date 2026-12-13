import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";
import { seoDefaults } from "@/config/seo";
import { brandMessaging } from "@/data/brand";

export const alt = seoDefaults.socialImage.alt;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    title: brandMessaging.positioning,
    subtitle: "Physiotherapy, rehabilitation and healthcare services in Kerala: clinic visits, home visits for selected services and online consultations.",
  });
}
