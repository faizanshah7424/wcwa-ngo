import ImpactSection from "@/src/components/home/impact-section";
import Container from "@/src/components/common/container";
import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { achievementsQuery } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Our Achievements - WCWA NGO",
  description: "Learn about the impact, key milestones, and achievements of Women Children Welfare Association in Pakistan.",
};

export default async function AchievementsPage() {
  const achievementsData = await client.fetch(achievementsQuery);

  return (
    <main className="bg-[#FCFAFB]">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#1A1A1F] py-28 text-white lg:py-36">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#F4B7EA] backdrop-blur-md">
              WCWA Achievements
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-7xl">
              Milestones Of <br />
              <span className="bg-gradient-to-r from-[#F4B7EA] via-[#D946EF] to-white bg-clip-text text-transparent">
                Hope & Empowerment
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              Through dedicated community work, education, and humanitarian relief, WCWA has uplifted thousands of lives since 2010.
            </p>
          </div>
        </Container>
      </section>

      {/* Impact Section Component */}
      <ImpactSection data={achievementsData} />
    </main>
  );
}
