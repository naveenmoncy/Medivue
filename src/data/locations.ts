import type { ConsultationMode } from "@/lib/professionals/types";

/**
 * Places Medivue International serves. These are service areas, not clinics: the clinics themselves
 * live in src/data/clinics.ts and are listed on /clinics. No page presents any one place as
 * Medivue's base, and no clinic's location is named here (clinic locations appear only on the
 * Contact page and each clinic's own page).
 * Each entry becomes /locations/[slug], a link on the homepage and an "areaServed" entry in the
 * structured data. Add a place only where the team genuinely sees patients.
 *
 * Source: the places, their slugs and nearby areas come from the company's 10 December 2026 site
 * update (already live at www.medivue.life/locations). District assignments have been checked.
 * Pending company confirmation: home-visit coverage for each place, and which services can be
 * offered at home or online. Until then all availability is worded conditionally ("may", "where
 * available", "the team confirms"), and the copy makes no claim about how many patients come from
 * a place.
 */

export interface ServiceAreaFaq {
  question: string;
  answer: string;
}

export interface ServiceAreaCareMode {
  mode: ConsultationMode;
  note: string;
}

export type ServiceAreaDistrict = "Thiruvananthapuram" | "Kollam";

/** The kind of place, used for labels and home-visit wording. */
export type ServiceAreaRelation = "city" | "town" | "village";

export interface ServiceArea {
  slug: string;
  /** The place name as people search for it, e.g. "Varkala". */
  name: string;
  /** Another spelling people search for, e.g. "Trivandrum". */
  alternateName?: string;
  district: ServiceAreaDistrict;
  relation: ServiceAreaRelation;
  headline: string;
  /** One sentence for cards, link previews and the meta description. */
  summary: string;
  intro: readonly string[];
  /** Smaller places nearby, shown as plain labels. Not a promise of home-visit coverage. */
  nearbyAreas: readonly string[];
  careModes: readonly ServiceAreaCareMode[];
  faqs: readonly ServiceAreaFaq[];
}

type ServiceAreaDraft = Omit<ServiceArea, "careModes" | "faqs"> & {
  /** Questions specific to this place; the shared ones are added below. */
  faqs?: readonly ServiceAreaFaq[];
};

function placeLabel(area: Pick<ServiceArea, "name" | "alternateName">) {
  return area.alternateName ? `${area.name} (${area.alternateName})` : area.name;
}

function homeVisitNote(area: ServiceAreaDraft) {
  return area.relation === "city"
    ? `Home visits for selected services may be possible in parts of ${placeLabel(area)}, subject to confirmation of coverage and availability. Call to check your locality.`
    : `Selected services may be provided at home in ${area.name} and the places around it, subject to confirmation of coverage and availability.`;
}

function careModes(area: ServiceAreaDraft): ServiceAreaCareMode[] {
  return [
    {
      mode: "clinic",
      note: `Assessment and treatment in person at a Medivue Physiotherapy clinic. The team suggests the most convenient clinic for people from ${area.name} when you call.`,
    },
    { mode: "home", note: homeVisitNote(area) },
    {
      mode: "online",
      note: `Start with a video or phone consultation from ${area.name}, where suitable. The team advises whether a visit is needed and plans the next step with you.`,
    },
  ];
}

function sharedFaqs(area: ServiceAreaDraft): ServiceAreaFaq[] {
  const label = placeLabel(area);
  return [
    {
      question: `Do you offer home physiotherapy visits in ${label}?`,
      answer: `${homeVisitNote(area)} Tell the team the service you need and your locality, and they will confirm whether a home visit is possible and arrange a time.`,
    },
    {
      question: `Which Medivue clinic should I visit from ${label}?`,
      answer:
        "The Our Clinics page lists every Medivue Physiotherapy clinic with its location and contact details. When you call, the team suggests the clinic that is most convenient for you.",
    },
    {
      question: `Can I have an online consultation from ${label}?`,
      answer:
        "Often, yes. Many first conversations, exercise reviews and follow-ups can happen online where it is suitable. The team arranges online consultations by phone and advises when an in-person assessment is needed instead.",
    },
  ];
}

const drafts: readonly ServiceAreaDraft[] = [
  {
    slug: "trivandrum",
    name: "Thiruvananthapuram",
    alternateName: "Trivandrum",
    district: "Thiruvananthapuram",
    relation: "city",
    headline: "Physiotherapy in Thiruvananthapuram (Trivandrum)",
    summary:
      "Physiotherapy and rehabilitation for Thiruvananthapuram (Trivandrum) from Medivue International: clinic visits, with home visits for selected services and online consultations where available.",
    intro: [
      "For people in Thiruvananthapuram (Trivandrum), Medivue International offers rehabilitation that goes beyond symptom relief: physiotherapy, nutrition guidance and fitness planned together around each person’s goals.",
      "Care can begin at a Medivue Physiotherapy clinic, at home for selected services where coverage allows, or with an online consultation for guidance, exercise review and follow-ups. The team confirms what is possible for your locality when you call.",
    ],
    nearbyAreas: ["Kazhakkoottam", "Technopark", "Sreekaryam", "Pattom", "Kowdiar", "Nedumangad", "Venjaramoodu", "Vembayam"],
  },
  {
    slug: "kollam",
    name: "Kollam",
    district: "Kollam",
    relation: "city",
    headline: "Physiotherapy in Kollam",
    summary:
      "Personalised physiotherapy and rehabilitation for Kollam, Kottiyam, Mayyanad and Chathannoor from Medivue International: clinic visits, with home visits for selected services and online consultations where available.",
    intro: [
      "Medivue International brings a personalised, multidisciplinary approach to people from Kollam: physiotherapy, rehabilitation, nutrition guidance and fitness planned together rather than in isolation.",
      "One option is an assessment at a Medivue Physiotherapy clinic followed by online follow-ups where suitable. The team confirms what is possible for your locality when you call.",
    ],
    nearbyAreas: ["Kottiyam", "Mayyanad", "Chathannoor", "Chinnakada", "Kadappakada", "Kundara"],
  },
  {
    slug: "varkala",
    name: "Varkala",
    district: "Thiruvananthapuram",
    relation: "town",
    headline: "Physiotherapy in Varkala",
    summary:
      "Physiotherapy, sports rehabilitation and women’s health programmes for Varkala, Sivagiri, Edava and Kappil from Medivue International.",
    intro: [
      "For people in Varkala town, Sivagiri, Edava and Kappil, Medivue International’s programmes include orthopaedic and sports physiotherapy, neurological rehabilitation, women’s health programmes and guided strength work.",
      "If you are visiting Varkala and need physiotherapy during your stay, call the team: they will advise the quickest way to be seen, whether at a clinic, at your accommodation where that is possible, or online first.",
    ],
    nearbyAreas: ["Sivagiri", "Edava", "Kappil", "Ayiroor", "Cherunniyoor", "Elakamon", "Vettoor"],
    faqs: [
      {
        question: "I am on holiday in Varkala and have hurt my back. Can Medivue help?",
        answer:
          "Call Medivue. Depending on the problem, the team may suggest a clinic visit, a visit where you are staying where that is possible, or an online consultation first. For a severe injury or sudden weakness, go to the nearest hospital emergency department.",
      },
    ],
  },
  {
    slug: "attingal",
    name: "Attingal",
    district: "Thiruvananthapuram",
    relation: "town",
    headline: "Physiotherapy in Attingal",
    summary:
      "Physiotherapy, stroke and orthopaedic rehabilitation and women’s health programmes for Attingal, Mamom, Kadakkavoor and Chirayinkeezhu from Medivue International.",
    intro: [
      "Medivue International offers physiotherapy and rehabilitation for people in Attingal, Mamom, Avanavanchery and Kadakkavoor.",
      "Common reasons people seek physiotherapy include back and neck pain, knee pain and difficulty with stairs, recovery after surgery or stroke, and women’s health concerns such as pelvic health and postnatal recovery. Home visits for selected services may be possible in Attingal, subject to confirmation, and online consultations suit many first conversations and follow-ups.",
    ],
    nearbyAreas: ["Mamom", "Avanavanchery", "Alamcode", "Kadakkavoor", "Chirayinkeezhu", "Vakkom", "Anchuthengu", "Kizhuvilam"],
    faqs: [
      {
        question: "Do you provide stroke rehabilitation for patients from Attingal?",
        answer:
          "Neurological physiotherapy and rehabilitation is one of Medivue’s programme areas, focused on movement, balance, coordination and everyday independence. Call to discuss the patient’s needs; the team advises whether clinic visits, home visits where available, or a mix of both would suit.",
      },
    ],
  },
  {
    slug: "kilimanoor",
    name: "Kilimanoor",
    district: "Thiruvananthapuram",
    relation: "town",
    headline: "Physiotherapy in Kilimanoor",
    summary:
      "Physiotherapy and rehabilitation for Kilimanoor, Pulimath, Nagaroor and Karavaram from Medivue International: clinic visits, with home visits for selected services and online consultations where available.",
    intro: [
      "Medivue International offers people in Kilimanoor, Pulimath, Nagaroor and Karavaram help with joint and muscle pain, movement and balance problems after a stroke or injury, women’s health concerns and healthy-ageing goals.",
      "Where travelling is difficult, home visits for selected services or an online consultation may be possible. The team confirms what is possible for your area when you call.",
    ],
    nearbyAreas: ["Pulimath", "Nagaroor", "Karavaram", "Madavoor", "Pazhayakunnummel"],
    faqs: [
      {
        question: "My mother in Kilimanoor cannot travel. What are the options?",
        answer:
          "Ask about a home visit: selected services, including physiotherapy for mobility and balance, may be provided at home. An online consultation can also be a first step. The team confirms what is possible when you call.",
      },
    ],
  },
  {
    slug: "paravur",
    name: "Paravur",
    district: "Kollam",
    relation: "town",
    headline: "Physiotherapy in Paravur",
    summary:
      "Physiotherapy and rehabilitation for Paravur, Paripally, Chathannoor and Kalluvathukkal in Kollam district from Medivue International.",
    intro: [
      "For people in Paravur, Pozhikkara, Kalluvathukkal and Chathannoor, Medivue International offers physiotherapy for back, neck, shoulder and knee pain, rehabilitation after surgery or neurological illness, women’s health programmes and guided fitness.",
      "Care can take place at a Medivue Physiotherapy clinic, at home for selected services in and around Paravur subject to confirmation, or online where suitable.",
    ],
    nearbyAreas: ["Paripally", "Pozhikkara", "Kalluvathukkal", "Chathannoor", "Nedungolam"],
  },
  {
    slug: "kallambalam",
    name: "Kallambalam",
    district: "Thiruvananthapuram",
    relation: "town",
    headline: "Physiotherapy in Kallambalam",
    summary:
      "Physiotherapy and rehabilitation for Kallambalam, Chavarcode, Ottoor and Cherunniyoor from Medivue International.",
    intro: [
      "For people in Kallambalam and the villages around it, Medivue International offers physiotherapy and rehabilitation planned around everyday routines.",
      "Whether it is a shoulder that stops you lifting your arm, heel pain first thing in the morning, recovery after a fracture or a women’s health concern you have been putting off, the team assesses you in person and plans care that fits your day.",
    ],
    nearbyAreas: ["Chavarcode", "Ottoor", "Cherunniyoor", "Pazhayakunnummel", "Mamom"],
    faqs: [
      {
        question: "Can I get an early or late appointment?",
        answer: "Tell the team the times that suit you when you call. They will tell you which appointment times are available.",
      },
    ],
  },
  {
    slug: "navaikulam",
    name: "Navaikulam",
    district: "Thiruvananthapuram",
    relation: "village",
    headline: "Physiotherapy in Navaikulam",
    summary:
      "Physiotherapy and rehabilitation for Navaikulam, Vettiyara and Paripally from Medivue International: clinic visits, with home visits for selected services and online consultations where available.",
    intro: [
      "For people in Navaikulam, Vettiyara and Paripally, Medivue International offers care for back, neck and knee pain, recovery after injury or surgery, neurological rehabilitation, women’s health programmes and guided fitness.",
      "Care can begin with a clinic visit. Home visits for selected services and online consultations may also be possible; the team confirms what is available when you call.",
    ],
    nearbyAreas: ["Vettiyara", "Paripally", "Kallambalam", "Pallickal"],
    faqs: [
      {
        question: "Can older adults in Navaikulam be seen at home?",
        answer:
          "Selected services, including physiotherapy for strength, balance and mobility, may be provided at home for older adults. Call Medivue to discuss the person’s needs and confirm what is possible.",
      },
    ],
  },
  {
    slug: "pallickal",
    name: "Pallickal",
    district: "Thiruvananthapuram",
    relation: "village",
    headline: "Physiotherapy in Pallickal",
    summary:
      "Physiotherapy, rehabilitation, women’s health and fitness programmes for Pallickal and the villages around it from Medivue International.",
    intro: [
      "Medivue International offers people in Pallickal and the villages around it personalised physiotherapy and rehabilitation, including women’s health and wellness programmes.",
      "Physiotherapy, rehabilitation, nutrition guidance and fitness programmes come together under one multidisciplinary team, at a Medivue Physiotherapy clinic, at home for selected services where coverage allows, or online where suitable.",
    ],
    nearbyAreas: ["Vettiyara", "Navaikulam", "Kallambalam", "Madavoor", "Pazhayakunnummel", "Ayoor"],
  },
];

export const serviceAreas: readonly ServiceArea[] = drafts.map((draft) => ({
  slug: draft.slug,
  name: draft.name,
  ...(draft.alternateName ? { alternateName: draft.alternateName } : {}),
  district: draft.district,
  relation: draft.relation,
  headline: draft.headline,
  summary: draft.summary,
  intro: draft.intro,
  nearbyAreas: draft.nearbyAreas,
  careModes: careModes(draft),
  faqs: [...(draft.faqs ?? []), ...sharedFaqs(draft)],
}));

export function getServiceArea(slug: string) {
  return serviceAreas.find((area) => area.slug === slug);
}

/** "Thiruvananthapuram (Trivandrum)" style label for lists and titles. */
export function serviceAreaLabel(area: Pick<ServiceArea, "name" | "alternateName">) {
  return placeLabel(area);
}

/** The areas named in running copy: "Trivandrum, Kollam, Varkala ... and Pallickal". */
export const serviceAreaSentence = serviceAreas
  .map((area) => area.alternateName ?? area.name)
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1");
