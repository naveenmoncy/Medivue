import type { Metadata } from "next";
import { AboutSection } from "@/components/features/home/AboutSection";
import { BrandApproachSection } from "@/components/features/home/BrandApproachSection";
import { CareOptionsSection } from "@/components/features/home/CareOptionsSection";
import { ClinicsSection } from "@/components/features/home/ClinicsSection";
import { FinalCTASection } from "@/components/features/home/FinalCTASection";
import { HeroSection } from "@/components/features/home/HeroSection";
import { HomeFaqSection } from "@/components/features/home/HomeFaqSection";
import { HowItWorksSection } from "@/components/features/home/HowItWorksSection";
import { InstagramSection } from "@/components/features/home/InstagramSection";
import { ProgrammesSection } from "@/components/features/home/ProgrammesSection";
import { OnlineConsultationSection } from "@/components/features/home/OnlineConsultationSection";
import { ProfessionalsSection } from "@/components/features/home/ProfessionalsSection";
import { ServiceAreasSection } from "@/components/features/home/ServiceAreasSection";
import { ServicesSection } from "@/components/features/home/ServicesSection";
import { StoriesSection } from "@/components/features/home/StoriesSection";
import { TestimonialsSection } from "@/components/features/home/TestimonialsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { seoDefaults } from "@/config/seo";
import { homeFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo/metadata";
import { faqSchema, schemaGraph } from "@/lib/seo/schema";

export const metadata: Metadata = pageMetadata({
  title: { absolute: seoDefaults.defaultTitle },
  description: seoDefaults.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* The homepage questions as FAQPage data; the organisation and website are in the root layout. */}
      <JsonLd data={schemaGraph(faqSchema(homeFaqs))} />
      <HeroSection />
      <AboutSection />
      <StoriesSection />
      <ProgrammesSection />
      <BrandApproachSection />
      <ServicesSection />
      <CareOptionsSection />
      <HowItWorksSection />
      <ServiceAreasSection />
      <ProfessionalsSection />
      <ClinicsSection />
      <OnlineConsultationSection />
      <TestimonialsSection />
      <InstagramSection />
      <HomeFaqSection />
      <FinalCTASection />
    </>
  );
}
