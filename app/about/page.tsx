import Image from "next/image";
import Link from "next/link";
import Container from "@/src/components/common/container";
import {
  HeartHandshake,
  Target,
  Globe2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { client } from "@/sanity/lib/client";
import { aboutQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - WCWA NGO",
  description: "Learn about the mission, vision, values, and journey of Women Children Welfare Association (WCWA) in Pakistan.",
};

const defaultTimeline = [
  {
    year: "2010",
    title: "WCWA Established",
    description:
      "Women Children Welfare Association (WCWA) was established to support marginalized communities across Pakistan.",
  },
  {
    year: "2013",
    title: "Education Programs Expanded",
    description:
      "Expanded literacy, education access, and school support initiatives for vulnerable children.",
  },
  {
    year: "2016",
    title: "Women Empowerment Initiatives",
    description:
      "Launched vocational training, women leadership, and livelihood support programs.",
  },
  {
    year: "2019",
    title: "Humanitarian Relief",
    description:
      "Expanded emergency relief and humanitarian assistance programs for vulnerable families.",
  },
  {
    year: "2022",
    title: "Climate Resilience",
    description:
      "Strengthened climate resilience and disaster preparedness initiatives.",
  },
  {
    year: "2026",
    title: "Multi-Sector Development",
    description:
      "Expanded sustainable development programs across multiple sectors and districts.",
  },
];

const defaultValues = [
  "Transparency",
  "Gender Equality",
  "Inclusiveness",
  "Community Participation",
  "Sustainability",
  "Innovation",
];

const defaultFocusAreas = [
  "Education & Literacy",
  "Women Empowerment",
  "Humanitarian Assistance",
  "Climate Resilience",
];

export default async function AboutPage() {
  const aboutData = await client.fetch(aboutQuery);

  const heroTitle = aboutData?.heroTitle || "Building Stronger Communities Across Pakistan";
  const heroDescription = aboutData?.heroDescription || "Women Children Welfare Association (WCWA) is a humanitarian and non-profit organization committed to empowering marginalized communities through education, women empowerment, child protection, healthcare, livelihoods, humanitarian assistance, and climate resilience.";

  const storyTitle = aboutData?.title || "Since 2010, Creating Sustainable Impact";
  const storyHighlight = aboutData?.highlightText || "Our Story";
  const descOne = aboutData?.descriptionOne || "Since its establishment, WCWA has continuously expanded humanitarian and development interventions throughout Pakistan, creating opportunities and improving lives.";
  const descTwo = aboutData?.descriptionTwo || "The organization works across education, women empowerment, child protection, health, livelihoods, climate resilience, and humanitarian assistance to strengthen vulnerable communities.";
  
  const storyImage = aboutData?.image ? urlFor(aboutData.image).url() : "/about-wcwa.jpg";
  const focusAreas = aboutData?.keyFocusAreas || defaultFocusAreas;
  const values = aboutData?.values || defaultValues;
  const timeline = aboutData?.timeline || defaultTimeline;

  const vision = aboutData?.vision || "A prosperous, educated, healthy and equitable society where women and children enjoy dignity and equal opportunities.";
  const mission = aboutData?.mission || "Empowering marginalized communities through education, livelihood support, humanitarian assistance and sustainable development.";
  const goal = aboutData?.goal || "Creating meaningful long-term social impact across Pakistan through inclusive community development.";

  return (
    <main className="bg-[#F8F8FA] text-[#1A1A1F]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1A1A1F] py-28 text-white lg:py-36">
        {/* Glow */}
        <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-medium text-[#F4B7EA] backdrop-blur-xl">
              About WCWA
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight lg:text-7xl">
              {heroTitle}
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-9 text-slate-300">
              {heroDescription}
            </p>
          </div>
        </Container>
      </section>

      {/* Story Section */}
      <section className="py-28">
        <Container>
          <div className="grid items-center gap-20 lg:grid-cols-2">
            {/* Image */}
            <div className="relative">
              <div className="absolute -left-5 -top-5 h-full w-full rounded-[40px] bg-gradient-to-br from-[#A81D8D]/20 to-[#D946EF]/10" />

              <div className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_20px_80px_rgba(0,0,0,0.08)]">
                <Image
                  src={storyImage}
                  alt="WCWA NGO"
                  width={900}
                  height={700}
                  className="h-[300px] sm:h-[450px] md:h-[600px] w-full object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
                {storyHighlight}
              </span>

              <h2 className="mt-5 text-4xl font-black leading-tight text-[#1A1A1F] lg:text-5xl">
                {storyTitle}
              </h2>

              <p className="mt-7 text-lg leading-9 text-slate-600">
                {descOne}
              </p>

              {descTwo && (
                <p className="mt-5 text-lg leading-9 text-slate-600">
                  {descTwo}
                </p>
              )}

              <div className="mt-8 space-y-4">
                {focusAreas.map((item: string) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#8B1775]" />
                    <span className="font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision Mission Goal */}
      <section className="bg-white py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Our Vision",
                icon: Globe2,
                description: vision,
              },
              {
                title: "Our Mission",
                icon: HeartHandshake,
                description: mission,
              },
              {
                title: "Our Goal",
                icon: Target,
                description: goal,
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={i}
                  className="rounded-[36px] border border-slate-200 bg-[#FAFAFB] p-10 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#8B1775]/10">
                    <Icon className="h-8 w-8 text-[#8B1775]" />
                  </div>

                  <h3 className="mt-7 text-3xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="bg-[#1A1A1F] py-28 text-white">
        <Container>
          <div className="max-w-3xl">
            <span className="uppercase tracking-[0.2em] text-[#F4B7EA]">
              Organizational History
            </span>

            <h2 className="mt-4 text-5xl font-black">
              Our Journey
            </h2>
          </div>

          <div className="mt-20 border-l border-white/10 pl-8">
            {timeline.map((item: any) => (
              <div
                key={item.year + item.title}
                className="relative mb-12"
              >
                <div className="absolute -left-[42px] top-2 h-5 w-5 rounded-full bg-[#D946EF]" />

                <span className="text-[#F4B7EA]">
                  {item.year}
                </span>

                <h3 className="mt-2 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-2xl text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-28">
        <Container>
          <div className="text-center">
            <h2 className="text-5xl font-black">
              Core Values
            </h2>

            <div className="mt-14 flex flex-wrap justify-center gap-4">
              {values.map((value: string) => (
                <div
                  key={value}
                  className="rounded-full border border-[#8B1775]/10 bg-[#8B1775]/5 px-8 py-4 font-semibold text-[#8B1775]"
                >
                  {value}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <Container>
          <div className="rounded-[48px] bg-[#1A1A1F] px-10 py-20 text-center text-white">
            <h2 className="text-4xl font-black lg:text-6xl">
              Together We Can
              <span className="block text-[#F4B7EA]">
                Create Lasting Change
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              Join WCWA in empowering women,
              children, and vulnerable
              communities through sustainable
              development initiatives.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B1775] px-8 py-4 font-semibold text-white transition hover:scale-105"
              >
                {aboutData?.buttonText || "Contact Us"}
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                href="/donate"
                className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:bg-white/10 inline-flex items-center"
              >
                Support Our Mission
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}