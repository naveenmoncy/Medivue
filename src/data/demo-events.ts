import type { ContentCategory, ContentEvent } from "@/lib/content/types";

// DEMONSTRATION CONTENT. These are example events that show how the events pages will look once
// Medivue publishes real events. They are not Medivue events: none is scheduled, none takes
// registrations, and their dates, venues and descriptions are illustrative only. Every page that
// shows them says so and is kept out of search engines.
//
// They have no photographs on purpose: a photo beside a past event would suggest the event took
// place. The site draws a branded poster from each event's details instead.

export const demoEventCategories: ContentCategory[] = [
  { slug: "awareness", name: "Awareness Programmes", description: "Talks and sessions linked to health awareness days and themes." },
  { slug: "workshops", name: "Workshops", description: "Small-group, practical sessions led by healthcare professionals." },
  { slug: "community", name: "Community Programmes", description: "Activities that bring movement and health education into the community." },
];

const [awareness, workshops, community] = demoEventCategories;

export const demoEvents: ContentEvent[] = [
  {
    id: "demo-event-womens-health",
    slug: "womens-health-awareness-programme",
    title: "Women’s Health Awareness Programme",
    summary: "An example awareness session on pelvic health, hormonal health and staying active through every life stage.",
    description: [
      "This example programme shows how a women’s health awareness session could be presented on the Medivue website. A session like this would introduce common topics in women’s health, including pelvic floor health, hormonal conditions such as PCOS, and staying active during and after pregnancy.",
      "Sessions of this kind are educational. They help people understand when it may be worth speaking with a healthcare professional, and they do not replace an individual assessment.",
    ],
    highlights: [
      "An introduction to pelvic floor health",
      "Understanding PCOS and its effect on everyday wellbeing",
      "Staying active safely through pregnancy and after birth",
      "Time for general questions",
    ],
    category: awareness,
    startsAt: "2027-03-08T10:00:00+05:30",
    endsAt: "2027-03-08T12:00:00+05:30",
    venue: { name: "Medivue clinic (example venue)", city: "Kerala" },
    registration: { status: "not-available", note: "Demonstration event: registration is not available." },
    isDemo: true,
  },
  {
    id: "demo-event-healthy-ageing",
    slug: "healthy-ageing-workshop",
    title: "Healthy Ageing Workshop",
    summary: "An example small-group workshop on balance, strength and confidence in everyday movement for older adults and families.",
    description: [
      "This example workshop shows how a practical session for older adults and their families could appear on the website. It would cover simple ways to stay active, the role of balance and strength in everyday tasks, and how to make the home easier to move around.",
      "A workshop like this would be led by healthcare professionals and adapted to the people taking part. Anyone with a specific health concern would be encouraged to arrange an individual assessment.",
    ],
    highlights: [
      "Why balance and strength matter as we age",
      "Gentle movements that can fit into a daily routine",
      "Ideas for a safer, easier-to-use home",
      "Guidance for family members and carers",
    ],
    category: workshops,
    startsAt: "2027-01-23T10:30:00+05:30",
    endsAt: "2027-01-23T12:30:00+05:30",
    venue: { name: "Medivue clinic (example venue)", city: "Kerala" },
    registration: { status: "not-available", note: "Demonstration event: registration is not available." },
    isDemo: true,
  },
  {
    id: "demo-event-community-fitness",
    slug: "community-fitness-programme",
    title: "Community Fitness Programme",
    summary: "An example community programme with guided group movement sessions for adults of all fitness levels.",
    description: [
      "This example shows how a community fitness programme could be listed. A programme like this would offer guided group sessions focused on general mobility, strength and confidence, with options for different fitness levels.",
      "Group exercise is not suitable for everyone in the same way. A real programme would ask participants about relevant health conditions first and suggest speaking to a healthcare professional where appropriate.",
    ],
    highlights: [
      "Guided warm-up and mobility exercises",
      "Strength exercises with easier and harder options",
      "Tips for building activity into a busy week",
    ],
    category: community,
    startsAt: "2027-04-07T07:00:00+05:30",
    endsAt: "2027-04-07T08:30:00+05:30",
    venue: { name: "Community hall (example venue)", city: "Kerala" },
    registration: { status: "not-available", note: "Demonstration event: registration is not available." },
    isDemo: true,
  },
  {
    id: "demo-event-spine-health",
    slug: "posture-and-spine-health-awareness",
    title: "Posture and Spine Health Awareness",
    summary: "An example awareness talk on posture, desk habits and looking after your back at work and at home.",
    description: [
      "This example shows how a past awareness session would be recorded on the website. A talk like this would explain how the spine supports everyday movement, how long periods in one position can affect comfort, and simple habits that help people move more during the day.",
      "Back pain has many possible causes. Sessions of this kind give general information only and encourage anyone with persistent or worsening symptoms to seek an individual assessment.",
    ],
    highlights: [
      "How posture and movement affect comfort",
      "Setting up a workstation at home or in the office",
      "Simple movement breaks for long working days",
    ],
    category: awareness,
    startsAt: "2026-10-16T16:00:00+05:30",
    endsAt: "2026-10-16T17:30:00+05:30",
    venue: { name: "Online session (example)", online: true },
    registration: { status: "closed", note: "Demonstration event: this example has already passed." },
    isDemo: true,
  },
  {
    id: "demo-event-world-physiotherapy-day",
    slug: "world-physiotherapy-day",
    title: "World Physiotherapy Day",
    summary: "An example open session marking World Physiotherapy Day, introducing what physiotherapists do and when to see one.",
    description: [
      "World Physiotherapy Day is marked each year on 8 September. This example shows how a session for the day could be presented: an introduction to the profession, the kinds of problems physiotherapists help with, and what to expect at a first appointment.",
      "The event details here are illustrative. They show the layout of a past event page and do not describe an event Medivue held.",
    ],
    highlights: [
      "What physiotherapists do",
      "What to expect at a first appointment",
      "Questions and answers",
    ],
    category: awareness,
    startsAt: "2026-09-08T10:00:00+05:30",
    endsAt: "2026-09-08T13:00:00+05:30",
    venue: { name: "Medivue clinic (example venue)", city: "Kerala" },
    registration: { status: "closed", note: "Demonstration event: this example has already passed." },
    isDemo: true,
  },
];
