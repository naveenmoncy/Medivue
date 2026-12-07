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
    description: "Review the service categories and learn what each includes.",
    Icon: Search,
  },
  {
    title: "Choose your care",
    description: "Explore home-based and clinic-based options, where available.",
    Icon: HeartPulse,
  },
  {
    title: "Make an appointment request",
    description: "Visit the appointment page to learn about the next steps.",
    Icon: CalendarDays,
  },
  {
    title: "Receive care",
    description: "Connect with Medivue about the service and care option you selected.",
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
