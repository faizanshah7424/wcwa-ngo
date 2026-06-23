
import Image from "next/image";
import Container from "@/src/components/common/container";
import FadeUp from "@/src/components/common/fade-up";
import { client } from "@/sanity/lib/client";
import { teamQuery, aboutQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";

import {
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";

const defaultLeaders = [ 
  {
    name: "Abdul Rasheed Khoso",
    role:
      "Founder & Chief Executive Officer (CEO)",
    image: "/our-ceo.png",
  },
  {
    name: "Director Name",
    role: "Program Director",
    image: "/director.jpg",
  },
  {
    name: "Coordinator Name",
    role: "Operations Coordinator",
    image: "/coordinator.jpg",
  },
];

const leadershipValues = [
  {
    title: "Transparency",
    description:
      "Committed to accountability and responsible leadership.",
    icon: ShieldCheck,
  },
  {
    title: "Community Impact",
    description:
      "Creating sustainable and meaningful change.",
    icon: Users,
  },
  {
    title: "Humanitarian Service",
    description:
      "Supporting vulnerable communities with dignity.",
    icon: HeartHandshake,
  },
];

export default async function LeadershipPage() {
  const [teamData, aboutData] = await Promise.all([
    client.fetch(teamQuery),
    client.fetch(aboutQuery),
  ]);

  const displaysLeaders = teamData && teamData.length > 0 ? teamData : defaultLeaders;

  const ceoName = aboutData?.ceoName || "Abdul Rasheed Khoso";
  const ceoRole = aboutData?.ceoRole || "Founder & Chief Executive Officer (CEO)";
  const ceoImage = aboutData?.ceoImage ? urlFor(aboutData.ceoImage).url() : "/our-ceo.png";
  const ceoMessage = aboutData?.ceoMessage || "Real transformation begins when communities are empowered with education, dignity, and opportunity.";
  
  const defaultCeoBio = "Abdul Rasheed Khoso is the Founder and Chief Executive Officer of WCWA, leading impactful initiatives in education, women empowerment, humanitarian assistance, child protection, and sustainable community development across Pakistan.\n\nSince 2010, under his leadership, WCWA has worked to improve access to education, livelihoods, healthcare, humanitarian relief, and social protection for vulnerable communities.\n\nHis vision focuses on empowering communities through dignity, opportunity, inclusion, and sustainable development initiatives.";
  const ceoBio = aboutData?.ceoBio || defaultCeoBio;
  const ceoBioParagraphs = ceoBio.split("\n").filter(Boolean);

  return (
    <main className="overflow-hidden bg-[#FCFAFB]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 lg:py-40">
        {/* Glow Effects */}
        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-[#A81D8D]/5 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#7D1469]/5 blur-[120px]" />

        <Container className="relative z-10">
          <FadeUp>
            <div className="mx-auto max-w-5xl text-center">
              <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
                Leadership
              </span>

              <h1 className="mt-8 text-5xl font-black leading-tight text-slate-900 lg:text-7xl">
                Meet The Leadership
                <span className="block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                  Behind WCWA
                </span>
              </h1>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">
                Dedicated leadership committed to
                empowering communities, advancing
                sustainable development, and
                creating humanitarian impact
                across Pakistan.
              </p>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* CEO Section */}
      <section className="relative py-24">
        <Container>
          <div className="grid items-center gap-20 lg:grid-cols-2">
            {/* CEO Image */}
            <FadeUp>
              <div className="relative mx-auto max-w-[540px]">
                {/* Decorative Background */}
                <div className="absolute -left-6 -top-6 h-full w-full rounded-[42px] bg-gradient-to-br from-[#A81D8D]/10 to-[#7D1469]/10" />

                {/* Image Card */}
                <div className="relative overflow-hidden rounded-[42px] border border-[#A81D8D]/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
                  <Image
                    src={ceoImage}
                    alt={ceoName}
                    width={700}
                    height={900}
                    priority
                    className="h-[680px] w-full object-cover"
                  />

                  {/* Floating Info Card */}
                  <div className="absolute bottom-6 left-6 right-6 rounded-[28px] border border-white/20 bg-white/90 p-6 shadow-xl backdrop-blur-xl">
                    <p className="text-sm font-medium uppercase tracking-[0.15em] text-[#8B1775]">
                      Founder & CEO
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-slate-900">
                      {ceoName}
                    </h3>
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* CEO Content */}
            <FadeUp>
              <div>
                <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
                  Chief Executive Officer
                </span>

                <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">
                  {ceoName}
                </h2>

                <p className="mt-4 text-xl font-medium text-[#8B1775]">
                  {ceoRole}
                </p>

                {/* Description */}
                <div className="mt-8 space-y-6 text-lg leading-9 text-slate-600">
                  {ceoBioParagraphs.map((para: string, idx: number) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Quote Card */}
                <div className="mt-10 rounded-[32px] border border-[#A81D8D]/10 bg-gradient-to-br from-[#A81D8D]/5 to-[#7D1469]/5 p-8">
                  <p className="text-lg italic leading-9 text-slate-700">
                    “{ceoMessage}”
                  </p>
                </div>

                {/* Signature */}
                <div className="mt-10 border-t border-slate-200 pt-6">
                  <h3 className="text-xl font-bold text-slate-900">
                    {ceoName}
                  </h3>

                  <p className="text-[#8B1775]">
                    {ceoRole}
                  </p>

                  <p className="text-slate-500">
                    Women Children Welfare
                    Association (WCWA)
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* Leadership Values */}
      <section className="bg-[#F8F6F7] py-24">
        <Container>
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
                Leadership Values
              </span>

              <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
                Principles That Guide
                Our Leadership
              </h2>
            </div>
          </FadeUp>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {leadershipValues.map(
              (value, index) => {
                const Icon = value.icon;

                return (
                  <FadeUp key={index}>
                    <div className="rounded-[36px] border border-[#A81D8D]/10 bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,29,141,0.12)]">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                        <Icon className="h-8 w-8 text-[#A81D8D]" />
                      </div>

                      <h3 className="mt-6 text-2xl font-bold text-slate-900">
                        {value.title}
                      </h3>

                      <p className="mt-4 leading-8 text-slate-600">
                        {value.description}
                      </p>
                    </div>
                  </FadeUp>
                );
              }
            )}
          </div>
        </Container>
      </section>

      {/* Executive Team */}
      <section className="py-28">
        <Container>
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
                Executive Team
              </span>

              <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
                Meet Our Leadership Team
              </h2>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Dedicated professionals
                committed to sustainable
                development and humanitarian
                impact.
              </p>
            </div>
          </FadeUp>

          <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displaysLeaders.map((leader: any) => {
              const imageUrl = typeof leader.image === "string"
                ? leader.image
                : leader.image
                  ? urlFor(leader.image).url()
                  : "/our-ceo.png";

              return (
                <FadeUp key={leader.name}>
                  <div className="group overflow-hidden rounded-[36px] border border-[#A81D8D]/10 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,29,141,0.12)]">
                    
                    <div className="relative h-[420px] overflow-hidden">
                      <Image
                        src={imageUrl}
                        alt={leader.name}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-8 text-center">
                      <h3 className="text-2xl font-bold text-slate-900">
                        {leader.name}
                      </h3>

                      <div className="mx-auto mt-3 h-[2px] w-12 rounded-full bg-[#A81D8D]" />

                      <p className="mt-4 font-medium text-[#8B1775]">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-32">
        <Container>
          <FadeUp>
            <div className="rounded-[48px] bg-gradient-to-br from-[#A81D8D] via-[#8B1775] to-[#6E125F] px-10 py-24 text-center text-white shadow-[0_25px_80px_rgba(168,29,141,0.25)] lg:px-20">
              <h2 className="text-4xl font-black leading-tight lg:text-6xl">
                Leadership Driven By
                <span className="block text-white/90">
                  Community Impact
                </span>
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-purple-100">
                Our leadership team remains
                committed to transparency,
                sustainability, and empowering
                vulnerable communities across
                Pakistan.
              </p>

              <button className="mt-10 rounded-full bg-white px-8 py-4 font-semibold text-[#8B1775] transition duration-300 hover:scale-105">
                Connect With WCWA
              </button>
            </div>
          </FadeUp>
        </Container>
      </section>
    </main>
  );
}
