import Hero from "@/src/components/home/hero";
import AboutSection from "@/src/components/home/about-section";
import ProgramsSection from "@/src/components/home/programs-section";
import ImpactSection from "@/src/components/home/impact-section";
import CoverageSection from "@/src/components/home/coverage-section";
import PartnersSection from "@/src/components/home/partners-section";
import CTASection from "@/src/components/home/cta-section";
import ContactSection from "@/src/components/home/contact-section";
import MeetCEO from "@/src/components/home/meet-ceo";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ProgramsSection />
      <ImpactSection />
      <CoverageSection />
      <PartnersSection />
      <CTASection />
      <ContactSection />
      <MeetCEO />
    </>
  );
}