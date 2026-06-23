import Image from "next/image";
import Link from "next/link";
import Container from "../common/container";
import FadeUp from "../common/fade-up";
import { urlFor } from "@/sanity/lib/image";

import {
  GraduationCap,
  HeartHandshake,
  Users,
  ArrowRight,
} from "lucide-react";

type MeetCEOProps = {
  data?: {
    ceoName?: string;
    ceoRole?: string;
    ceoImage?: any;
    ceoBio?: string;
  };
};

export default function MeetCEO({ data }: MeetCEOProps = {}) {
  const name = data?.ceoName || "Abdul Rasheed Khoso";
  const role = data?.ceoRole || "Founder & Chief Executive Officer (CEO)";
  const bio = data?.ceoBio || "Abdul Rasheed Khoso is the Founder and CEO of WCWA, dedicated to advancing education, women empowerment, humanitarian assistance, child protection, and sustainable development initiatives across Pakistan since 2010.";
  const imageSrc = data?.ceoImage ? urlFor(data.ceoImage).url() : "/our-ceo.png";

  return (
    <section className="relative overflow-hidden bg-[#FCFAFB] py-32">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/5 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#7D1469]/5 blur-[120px]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* CEO Image */}
          <FadeUp>
            <div className="relative mx-auto max-w-[540px]">
              {/* Decorative Accent */}
              <div className="absolute -left-6 -top-6 h-full w-full rounded-[42px] bg-gradient-to-br from-[#A81D8D]/10 to-[#7D1469]/10" />

              {/* Image Card */}
              <div className="relative overflow-hidden rounded-[42px] border border-[#A81D8D]/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
                <Image
                  src={imageSrc}
                  alt={name}
                  width={700}
                  height={900}
                  priority
                  className="h-[650px] w-full object-cover"
                />

                {/* CEO Info Card */}
                <div className="absolute bottom-6 left-6 right-6 rounded-[28px] border border-white/20 bg-white/90 p-5 shadow-xl backdrop-blur-xl">
                  <p className="text-sm font-medium uppercase tracking-[0.15em] text-[#8B1775]">
                    Founder & CEO
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-slate-900">
                    {name}
                  </h3>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Content */}
          <FadeUp>
            <div>
              {/* Badge */}
              <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
                Meet Our Leadership
              </span>

              {/* Heading */}
              <h2 className="mt-8 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">
                Leading Social Impact Through
                <span className="block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                  Vision & Humanity
                </span>
              </h2>

              {/* CEO Info */}
              <div className="mt-8">
                <h3 className="text-3xl font-bold text-slate-900">
                  {name}
                </h3>

                <p className="mt-2 text-lg font-medium text-[#8B1775]">
                  {role}
                </p>
              </div>

              {/* Description */}
              <p className="mt-8 text-lg leading-9 text-slate-600">
                {bio}
              </p>

              <p className="mt-5 text-lg leading-9 text-slate-600">
                Under his leadership, WCWA continues to strengthen communities through impactful programs that improve access to education, livelihoods, health, and social protection for vulnerable populations.
              </p>

              {/* Impact Cards */}
              <div className="mt-12 grid gap-5 sm:grid-cols-3">
                {[
                  {
                    title: "Education",
                    desc: "Learning & literacy support",
                    icon: GraduationCap,
                  },
                  {
                    title: "Community",
                    desc: "Empowering vulnerable families",
                    icon: Users,
                  },
                  {
                    title: "Humanitarian",
                    desc: "Relief & resilience support",
                    icon: HeartHandshake,
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="rounded-[28px] border border-[#A81D8D]/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                        <Icon className="h-7 w-7 text-[#A81D8D]" />
                      </div>

                      <h4 className="font-bold text-slate-900">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="mt-12 flex flex-wrap gap-4">
                <Link
                  href="/leadership/ceo"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#A81D8D] px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-[#8B1775]"
                >
                  Read Full Profile
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/about"
                  className="rounded-full border border-[#A81D8D]/20 bg-white px-8 py-4 font-semibold text-slate-700 transition duration-300 hover:border-[#A81D8D] hover:text-[#8B1775]"
                >
                  About WCWA
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}