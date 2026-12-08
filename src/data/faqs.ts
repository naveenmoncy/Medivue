import { clinicCityList, clinicReference, clinics, hasMultipleClinics } from "@/data/clinics";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  title: string;
  questions: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    title: "General Information",
    questions: [
      {
        question: "What is Medivue?",
        answer: "Medivue International Rehab Centre Pvt. Ltd. is a Kerala-based physiotherapy and rehabilitation group. Medivue Physiotherapy brings together physiotherapy, rehabilitation, women’s health and fitness programmes under one personalised, multidisciplinary approach.",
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
    title: "Homecare and Clinics",
    questions: [
      {
        question: hasMultipleClinics ? "Where are the Medivue clinics?" : "Where is the Medivue clinic?",
        answer: hasMultipleClinics
          ? `Medivue Physiotherapy clinics are in ${clinicCityList}. See Our Clinics for each clinic’s details.`
          : `${clinics[0]?.name ?? "Medivue Physiotherapy"} is in ${clinics[0]?.city ?? clinicCityList}. See Our Clinics for its details.`,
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
        answer: "Call +91 77365 00313 to book directly. You can also prepare an appointment request on this website; online requests are not yet connected to the booking desk, so please call to confirm.",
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
        answer: "Call +91 77365 00313. Email and WhatsApp contact details will be added to this website once they are set up.",
      },
      {
        question: "Does the contact form send my message?",
        answer: "Not yet. Until the form is connected to the Medivue inbox, please call for the quickest response.",
      },
    ],
  },
];
