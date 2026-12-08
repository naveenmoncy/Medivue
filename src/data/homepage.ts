import {
  ArrowRight,
  CalendarDays,
  HeartPulse,
  Search,
  type LucideIcon,
} from "lucide-react";

export interface CareStep {
  title: string;
  description: string;
  Icon: LucideIcon;
}

export const careSteps: CareStep[] = [
  {
    title: "Explore services",
    description: "Browse our programmes and services to see what each includes.",
    Icon: Search,
  },
  {
    title: "Choose your care",
    description: "Choose a clinic visit, a home visit or an online consultation.",
    Icon: HeartPulse,
  },
  {
    title: "Request an appointment",
    description: "Call us or send a request with your preferred date and time.",
    Icon: CalendarDays,
  },
  {
    title: "Receive care",
    description: "The Medivue team confirms by phone, and your care begins.",
    Icon: ArrowRight,
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  service?: string;
}

// Keep this empty until Medivue approves real patient stories for publication.
export const testimonials: Testimonial[] = [];
