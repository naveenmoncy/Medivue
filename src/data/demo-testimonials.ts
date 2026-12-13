import type { Testimonial } from "@/lib/content/types";

// Intentionally empty. Medivue has not yet approved any patient stories or connected its Google
// Reviews, and the website must never show invented names, quotes, ratings or review counts.
//
// Add an entry only with the patient's written consent (for stories Medivue collects) or as an
// exact copy of a published Google review, with `source` and `sourceUrl` set. Until then the
// homepage shows its "Patient experiences coming soon" panel.
export const demoTestimonials: Testimonial[] = [];
