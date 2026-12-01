import React from "react";
import {
  HeroSection,
  WelcomeSection,
  ServicesSection,
  ProcessSection,
  RecentProjectSection,
  WhyChooseUsSection,
  CtaSection,
  ReviewsSection,
  ServiceAreasSection,
  FaqsSection,
  ContactSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <div className="elementor elementor-15 nlh-home-root">
      <HeroSection />
      <WelcomeSection />
      <ServicesSection />
      <ProcessSection />
      <RecentProjectSection />
      <WhyChooseUsSection />
      <CtaSection />
      <ReviewsSection />
      <ServiceAreasSection />
      <FaqsSection />
      <ContactSection />
    </div>
  );
}
