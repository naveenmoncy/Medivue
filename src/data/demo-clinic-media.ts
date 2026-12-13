import type { ClinicMedia } from "@/lib/content/types";

// DEMONSTRATION CONTENT. Placeholders for the clinic video and photo gallery on clinic pages.
// No footage or clinic photographs have been supplied yet, so the video shows a "coming soon"
// panel and every gallery item is a labelled placeholder. Stock photos are never used here: a
// gallery item must be a real, approved photograph of the clinic it belongs to.
//
// To publish real media, give the video a `source` (a YouTube URL or an approved MP4/WebM file)
// and each gallery item an `image` ({ src, alt }). Items without an image stay placeholders.

export const demoClinicMedia: ClinicMedia[] = [
  {
    clinicSlug: "pallickal",
    video: {
      title: "A look inside Medivue Physiotherapy – Pallickal",
      description:
        "A short video tour of the clinic, its treatment rooms and the team’s approach to care will appear here once Medivue supplies approved footage.",
    },
    gallery: {
      categories: [
        { slug: "clinic-interior", name: "Clinic Interior" },
        { slug: "treatment-rooms", name: "Treatment Rooms" },
        { slug: "physiotherapy-facilities", name: "Physiotherapy Facilities" },
        { slug: "womens-health", name: "Women’s Health" },
        { slug: "clinic-environment", name: "Clinic Environment" },
      ],
      items: [
        { id: "pallickal-reception", categorySlug: "clinic-interior", caption: "Reception and waiting area" },
        { id: "pallickal-interior", categorySlug: "clinic-interior", caption: "Clinic interior" },
        { id: "pallickal-treatment-room", categorySlug: "treatment-rooms", caption: "Treatment room" },
        { id: "pallickal-private-room", categorySlug: "treatment-rooms", caption: "Private assessment room" },
        { id: "pallickal-rehab-area", categorySlug: "physiotherapy-facilities", caption: "Exercise and rehabilitation area" },
        { id: "pallickal-equipment", categorySlug: "physiotherapy-facilities", caption: "Physiotherapy equipment" },
        { id: "pallickal-womens-health", categorySlug: "womens-health", caption: "Women’s health consultation space" },
        { id: "pallickal-entrance", categorySlug: "clinic-environment", caption: "Clinic entrance and surroundings" },
      ],
    },
    isDemo: true,
  },
];
