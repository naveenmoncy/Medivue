import { brandMessaging, medivueApproach } from "@/data/brand";

export const aboutContent = {
  introduction: brandMessaging.introduction,
  tagline: brandMessaging.tagline,
  secondaryTagline: brandMessaging.secondaryTagline,
  positioning: brandMessaging.positioning,
  promise: brandMessaging.promise,
  approach: medivueApproach,
} as const;
