import CoverageSection from "@/src/components/home/coverage-section";
import Container from "@/src/components/common/container";
import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { coverageQuery } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Geographic Coverage - WCWA NGO",
  description: "Explore the geographic reach and operational districts of Women Children Welfare Association across Pakistan.",
};

export default async function CoveragePage() {
  const coverageData = await client.fetch(coverageQuery);

  return (
    <main className="bg-[#FCFAFB]">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#1A1A1F] py-28 text-white lg:py-36">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#F4B7EA] backdrop-blur-md">
              WCWA Coverage
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-7xl">
              Our Geographic <br />
              <span className="bg-gradient-to-r from-[#F4B7EA] via-[#D946EF] to-white bg-clip-text text-transparent">
                Reach & Presence
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              WCWA works across multiple districts in Sindh and Balochistan to deliver life-changing services to women, children, and vulnerable families.
            </p>
          </div>
        </Container>
      </section>

      {/* Coverage Section Component */}
      <CoverageSection data={coverageData} />
    </main>
  );
}
