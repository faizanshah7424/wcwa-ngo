import Hero from "@/src/components/home/hero";
import AboutSection from "@/src/components/home/about-section";
import ProgramsSection from "@/src/components/home/programs-section";
import ImpactSection from "@/src/components/home/impact-section";
import CoverageSection from "@/src/components/home/coverage-section";
import PartnersSection from "@/src/components/home/partners-section";
import CTASection from "@/src/components/home/cta-section";
import ContactSection from "@/src/components/home/contact-section";
import MeetCEO from "@/src/components/home/meet-ceo";

import { client } from "@/sanity/lib/client";
import {
  heroQuery,
  aboutQuery,
  programsQuery,
  achievementsQuery,
  coverageQuery,
  contactQuery,
} from "@/sanity/lib/queries";

export default async function HomePage() {
  const [
    heroData,
    aboutData,
    programsData,
    achievementsData,
    coverageData,
    contactData,
  ] = await Promise.all([
    client.fetch(heroQuery),
    client.fetch(aboutQuery),
    client.fetch(programsQuery),
    client.fetch(achievementsQuery),
    client.fetch(coverageQuery),
    client.fetch(contactQuery),
  ]);

  return (
    <>
      <Hero data={heroData} />

      <AboutSection data={aboutData} />

      <ProgramsSection data={{ programs: programsData }} />

      <ImpactSection data={achievementsData} />
      <CoverageSection data={coverageData} />
      <PartnersSection />
      <CTASection />
      <ContactSection data={contactData} />
      <MeetCEO data={aboutData} />
    </>
  );
}