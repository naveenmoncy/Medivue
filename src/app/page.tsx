import { AboutSection } from "@/components/features/home/AboutSection";
import { BrandApproachSection } from "@/components/features/home/BrandApproachSection";
import { CareOptionsSection } from "@/components/features/home/CareOptionsSection";
import { ClinicsSection } from "@/components/features/home/ClinicsSection";
import { FinalCTASection } from "@/components/features/home/FinalCTASection";
import { HeroSection } from "@/components/features/home/HeroSection";
import { HowItWorksSection } from "@/components/features/home/HowItWorksSection";
import { InstagramSection } from "@/components/features/home/InstagramSection";
import { ProgrammesSection } from "@/components/features/home/ProgrammesSection";
import { OnlineConsultationSection } from "@/components/features/home/OnlineConsultationSection";
import { ProfessionalsSection } from "@/components/features/home/ProfessionalsSection";
import { ServicesSection } from "@/components/features/home/ServicesSection";
import { StoriesSection } from "@/components/features/home/StoriesSection";
import { TestimonialsSection } from "@/components/features/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StoriesSection />
      <ProgrammesSection />
      <BrandApproachSection />
      <ServicesSection />
      <CareOptionsSection />
      <HowItWorksSection />
      <ProfessionalsSection />
      <ClinicsSection />
      <OnlineConsultationSection />
      <TestimonialsSection />
      <InstagramSection />
      <FinalCTASection />
    </>
  );
}
