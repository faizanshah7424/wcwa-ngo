import Image from "next/image";
import Link from "next/link";
import Container from "@/src/components/common/container";
import { client } from "@/sanity/lib/client";
import { aboutQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { Metadata } from "next";

import {
  GraduationCap,
  Users,
  HeartHandshake,
  Shield,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Founder & CEO Profile - WCWA NGO",
  description: "Read the message and leadership profile of Abdul Rasheed Khoso, Founder & CEO of Women Children Welfare Association (WCWA).",
};

const defaultStats = [
  { value: "15+", label: "Years Leadership" },
  { value: "10K+", label: "Lives Impacted" },
  { value: "Since 2010", label: "Community Service" },
];

const defaultBioParagraphs = [
  "Abdul Rasheed Khoso is the Founder and Chief Executive Officer of Women Children Welfare Association (WCWA), dedicated to transforming lives through education, women empowerment, child protection, humanitarian support, health, and sustainable development.",
  "Since 2010, his leadership has helped expand development initiatives across Sindh and Balochistan, improving access to education, livelihoods, humanitarian aid, and social protection for marginalized communities.",
  "With a strong commitment to dignity, equality, and sustainable impact, he continues to guide WCWA toward building stronger and more resilient communities throughout Pakistan."
];

export default async function CEOPage() {
  const aboutData = await client.fetch(aboutQuery);

  const name = aboutData?.ceoName || "Abdul Rasheed Khoso";
  const role = aboutData?.ceoRole || "Founder & Chief Executive Officer";
  const imageSrc = aboutData?.ceoImage ? urlFor(aboutData.ceoImage).url() : "/our-ceo.png";
  const message = aboutData?.ceoMessage || "At WCWA, we believe sustainable change begins with empowering people. Education, dignity, equality, and humanitarian service are the foundations of resilient communities. Together, we can create opportunities for women, children, and vulnerable families to thrive.";
  const journey = aboutData?.ceoJourney || "Through years of dedicated action, Abdul Rasheed Khoso has worked to improve access to education, humanitarian support, women empowerment, and sustainable development initiatives for vulnerable communities across Pakistan.";
  
  const stats = aboutData?.ceoStats || defaultStats;

  const bio = aboutData?.ceoBio;
  const bioParagraphs = bio ? bio.split("\n").filter(Boolean) : defaultBioParagraphs;

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FCFAFB] to-white py-28 lg:py-36">
        {/* Background Effects */}
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#7D1469]/5 blur-[120px]" />

        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Image */}
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-[36px] bg-gradient-to-br from-[#A81D8D]/10 to-[#7D1469]/10" />

              <div className="relative overflow-hidden rounded-[36px] border border-[#A81D8D]/10 bg-white shadow-2xl">
                <Image
                  src={imageSrc}
                  alt={name}
                  width={600}
                  height={700}
                  priority
                  className="h-[520px] w-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-5 left-5 rounded-3xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur-md border border-[#A81D8D]/10">
                <p className="text-sm font-medium text-[#8B1775]">
                  Founder & CEO
                </p>

                <h3 className="text-lg font-bold text-slate-900">
                  {name}
                </h3>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#8B1775]">
                WCWA Leadership
              </span>

              <h1 className="mt-6 text-5xl font-black leading-tight text-slate-900 lg:text-6xl">
                {name}
              </h1>

              <p className="mt-3 text-2xl font-bold text-[#8B1775]">
                {role}
              </p>

              <div className="mt-8 space-y-5 text-lg leading-9 text-slate-600">
                {bioParagraphs.map((para: string, idx: number) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap gap-5">
                {stats.map((stat: any, idx: number) => (
                  <div key={idx} className="rounded-3xl bg-white px-7 py-5 shadow-md border border-[#A81D8D]/10">
                    <h3 className="text-3xl font-bold text-[#8B1775]">
                      {stat.value}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* MESSAGE */}
      <section className="py-24">
        <Container>
          <div className="rounded-[40px] bg-gradient-to-br from-[#A81D8D] via-[#8B1775] to-[#6E125F] p-12 text-white lg:p-20 shadow-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-white/5 blur-[80px]" />
            <h2 className="text-4xl font-black relative z-10">
              Message From The CEO
            </h2>

            <p className="mt-8 text-xl italic leading-9 text-purple-100 relative z-10">
              “{message}”
            </p>

            <p className="mt-8 text-xl font-semibold relative z-10">
              — {name}
            </p>
          </div>
        </Container>
      </section>

      {/* LEADERSHIP FOCUS */}
      <section className="bg-[#F8F6F7] py-24">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#8B1775]">
              Leadership Focus
            </span>

            <h2 className="mt-4 text-4xl font-black text-slate-900 lg:text-5xl">
              Driving Sustainable Impact
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Education",
                icon: GraduationCap,
                desc: "Expanding learning & literacy opportunities",
              },
              {
                title: "Community",
                icon: Users,
                desc: "Strengthening local resilience & inclusion",
              },
              {
                title: "Humanitarian",
                icon: HeartHandshake,
                desc: "Emergency relief & disaster support",
              },
              {
                title: "Protection",
                icon: Shield,
                desc: "Women & child safeguarding systems",
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={i}
                  className="rounded-[30px] bg-white p-8 shadow-sm border border-[#A81D8D]/5 transition hover:-translate-y-2 hover:shadow-xl hover:border-[#A81D8D]/10"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                    <Icon className="h-8 w-8 text-[#A81D8D]" />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* JOURNEY */}
      <section className="py-24">
        <Container>
          <div className="mx-auto max-w-5xl text-center">
            <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#8B1775]">
              Leadership Journey
            </span>

            <h2 className="mt-4 text-4xl font-black text-slate-900 lg:text-5xl">
              A Commitment Since 2010
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-600 max-w-4xl mx-auto">
              {journey}
            </p>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="rounded-[40px] bg-gradient-to-r from-[#A81D8D] via-[#8B1775] to-[#6E125F] px-10 py-20 text-center text-white shadow-[0_20px_60px_rgba(168,29,141,0.2)]">
            <h2 className="text-4xl font-black lg:text-5xl">
              Building Hope Together
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-purple-100">
              Join WCWA in creating sustainable opportunities for women, children, and marginalized communities.
            </p>

            <Link
              href="/contact"
              className="mt-8 rounded-full bg-white px-8 py-4 font-bold text-[#8B1775] transition hover:scale-105 hover:shadow-lg inline-block"
            >
              Contact WCWA
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
