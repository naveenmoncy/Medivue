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
        answer: "Medivue International Rehab Centre Pvt. Ltd. is the company identified on this website. Its stated focus includes physiotherapy, rehabilitation, and related wellness services.",
      },
      {
        question: "How can I find out which service is right for me?",
        answer: "Review the service information and contact Medivue to discuss your enquiry. A qualified professional would need to advise on individual care needs.",
      },
    ],
  },
  {
    title: "Healthcare Services",
    questions: [
      {
        question: "What healthcare services does Medivue provide?",
        answer: "The website describes physiotherapy, occupational therapy, speech and language therapy, nutrition and dietetics, home nursing, elder care, and four brochure service pillars. Contact Medivue to confirm current service details and availability.",
      },
      {
        question: "Are all services available at every location?",
        answer: "Location-specific service availability has not been confirmed on this website. Please contact Medivue to ask about the service and location you are interested in.",
      },
    ],
  },
  {
    title: "Homecare and Clinics",
    questions: [
      {
        question: "Where is the Medivue clinic?",
        answer: "The verified clinic listed on this website is Medivue Physiotherapy – Pallikkal in Pallikkal, Kerala, India. An exact street address and opening hours have not been provided here.",
      },
      {
        question: "Can I request a home visit?",
        answer: "The website includes homecare information, but it does not confirm availability for a particular area or service. Contact Medivue to discuss your location and enquiry.",
      },
    ],
  },
  {
    title: "Appointment Requests",
    questions: [
      {
        question: "How can I request an appointment?",
        answer: "The appointment page provides a frontend demonstration of the request steps. It does not send an appointment request to Medivue. Call Medivue directly for assistance.",
      },
      {
        question: "Is an appointment automatically confirmed?",
        answer: "No. The website preview does not submit or confirm appointments, and it does not show live appointment availability.",
      },
    ],
  },
  {
    title: "Online Consultation",
    questions: [
      {
        question: "Are all services available for online consultation?",
        answer: "Online consultation eligibility has not been confirmed for all services. Medivue would need to confirm whether a remote consultation is suitable for a particular enquiry.",
      },
      {
        question: "Does the online consultation form submit my request?",
        answer: "No. It is a demonstration preview only. It does not submit, schedule, or confirm a consultation.",
      },
    ],
  },
  {
    title: "Contact and Support",
    questions: [
      {
        question: "How can I contact Medivue?",
        answer: "Call +91 77365 00313. An official email address and a verified WhatsApp contact have not been provided on this website.",
      },
      {
        question: "Does the contact enquiry form send my message?",
        answer: "No. The form is a website preview and does not submit or send your enquiry. Please call Medivue directly for assistance.",
      },
    ],
  },
];
