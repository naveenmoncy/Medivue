import { clinicReference, hasMultipleClinics } from "@/data/clinics";
import { serviceAreaSentence } from "@/data/locations";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  title: string;
  questions: FAQItem[];
}

/** Where the clinics are and where the team goes; the homepage, the FAQ page and the structured data all use these. */
export const locationFaqs: FAQItem[] = [
  {
    question: "Where are the Medivue Physiotherapy clinics?",
    answer: "Medivue International runs Medivue Physiotherapy clinics in Kerala. The Our Clinics page lists each clinic with its location and contact details, and the team suggests the most convenient one when you call.",
  },
  {
    question: "Which areas do you cover for home visits?",
    answer: `Selected services may be provided at home in parts of Thiruvananthapuram and Kollam districts, including ${serviceAreaSentence}. Coverage depends on the service and the locality, so the team confirms it when you call.`,
  },
  {
    question: "Which places does Medivue serve?",
    answer: `${serviceAreaSentence}: through clinic visits, with home visits for selected services and online consultations where available. Areas We Serve has a page for each place.`,
  },
];

/** The questions answered on the homepage: location, coverage, conditions, booking, referrals, online care and language. */
export const homeFaqs: FAQItem[] = [
  locationFaqs[0],
  locationFaqs[1],
  {
    question: "What conditions does Medivue treat?",
    answer:
      "Back, neck and shoulder pain; knee, hip and heel pain; sports injuries; recovery after surgery or a fracture; movement and balance problems after a stroke or other neurological conditions; women’s health concerns such as pelvic health, pregnancy and postnatal recovery, PCOS and menopause; and weight, fitness and healthy-ageing goals.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Call Medivue to book. You can also prepare an appointment request on this website, but online requests are not yet connected to the booking desk, so please call to arrange your appointment. Every appointment is confirmed by the Medivue team by phone, including the professional, the setting and the time.",
  },
  {
    question: "Do I need a doctor’s referral?",
    answer:
      "You can contact Medivue without a referral. If you have a referral, scan reports or a discharge summary, bring them along: they help the team plan your care, and the team advises if a doctor’s review is needed first.",
  },
  {
    question: "Do you offer online consultations?",
    answer:
      "Yes, where it is suitable. Many first conversations, exercise reviews and follow-ups can happen online. The team arranges a time by phone and advises when an in-person assessment is needed instead.",
  },
  {
    question: "Which languages does the team speak?",
    answer: "Malayalam and English.",
  },
];

export const faqCategories: FAQCategory[] = [
  {
    title: "General Information",
    questions: [
      {
        question: "What is Medivue?",
        answer: "Medivue International is the healthcare and rehabilitation brand of Medivue International Rehab Centre Pvt. Ltd. Its Medivue Physiotherapy clinics bring together physiotherapy, rehabilitation, women’s health and fitness programmes under one personalised, multidisciplinary approach.",
      },
      {
        question: "How do I know which service is right for me?",
        answer: "Start with a conversation. Call Medivue or request an appointment, and a Medivue professional will discuss your needs and recommend the right programme.",
      },
    ],
  },
  {
    title: "Healthcare Services",
    questions: [
      {
        question: "What services does Medivue provide?",
        answer: "Physiotherapy, occupational therapy, speech and language therapy, nutrition and dietetics, home nursing and elder care, alongside programmes in women’s health and wellness, medical weight management and fitness, specialised rehabilitation and lifestyle rehabilitation.",
      },
      {
        question: hasMultipleClinics ? "Are all services available at every clinic?" : "Are all services available at the clinic?",
        answer: `${hasMultipleClinics ? "Programmes vary by clinic. " : ""}Contact ${clinicReference} to confirm which services are offered there.`,
      },
    ],
  },
  {
    title: "Locations and Areas Served",
    questions: locationFaqs,
  },
  {
    title: "Homecare and Clinics",
    questions: [
      {
        question: hasMultipleClinics ? "Where are the Medivue clinics?" : "Where is the Medivue clinic?",
        answer: `See Our Clinics: ${hasMultipleClinics ? "each clinic’s page lists its" : "the clinic’s page lists its"} location and contact details. They are also on the Contact page.`,
      },
      {
        question: "Can I request a home visit?",
        answer: "Selected services are available at home in some areas. Call Medivue to confirm coverage for your location and the service you need.",
      },
    ],
  },
  {
    title: "Appointments",
    questions: [
      {
        question: "How do I book an appointment?",
        answer: "Contact Medivue to book directly: the Contact page has the phone number. You can also prepare an appointment request on this website; online requests are not yet connected to the booking desk, so please call to confirm.",
      },
      {
        question: "Is an appointment confirmed automatically?",
        answer: "No. Every appointment is confirmed by the Medivue team by phone, including the clinic, the professional and the time.",
      },
    ],
  },
  {
    title: "Online Consultation",
    questions: [
      {
        question: "Are all services available as an online consultation?",
        answer: "Many first conversations and follow-ups can happen online, while some assessments need an in-person visit. The team will advise what is suitable for your needs.",
      },
      {
        question: "Does the online consultation form book my consultation?",
        answer: "Not yet. The form prepares a request summary; it is not connected to the scheduling desk. Please call Medivue to arrange a consultation.",
      },
    ],
  },
  {
    title: "Contact and Support",
    questions: [
      {
        question: "How can I contact Medivue?",
        answer: "Use the Contact page, which lists Medivue’s phone number and each clinic’s details. Email and WhatsApp contact details will be added to this website once they are set up.",
      },
      {
        question: "Does the contact form send my message?",
        answer: "Not yet. Until the form is connected to the Medivue inbox, please call for the quickest response.",
      },
    ],
  },
];
