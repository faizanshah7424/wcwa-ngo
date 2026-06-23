"use client";

import Image from "next/image";
import Container from "../common/container";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";

type HeroProps = {
  data?: {
    heroTitle?: string;
    heroSubtitle?: string;
    heroImage?: Parameters<typeof urlFor>[0];
  };
};

export default function Hero({ data }: HeroProps = {}) {
  const heroTitle =
    data?.heroTitle || "Women & Children Welfare Association";

  const heroSubtitle =
    data?.heroSubtitle ||
    "Empowering women and children through education, healthcare, humanitarian relief, and sustainable community development across Pakistan.";

  const heroImage = data?.heroImage;

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <Image
          src={
            heroImage
              ? urlFor(heroImage).url()
              : "/bg.png"
          }
          alt="WCWA NGO Hero"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/40" />
      </div>

      <Container>
        {/* HERO CONTENT */}
        <div className="relative z-20 flex min-h-[90vh] items-center">
          <div className="max-w-3xl text-white">

            {/* BADGE */}
            <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2">
              <span className="text-sm font-semibold">
                Empowering Women & Children Across Pakistan
              </span>
            </div>

            {/* TITLE */}
            <h1 className="mt-8 text-5xl font-black leading-tight lg:text-7xl">
              {heroTitle}
            </h1>

            {/* SUBTITLE */}
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 lg:text-xl">
              {heroSubtitle}
            </p>

            {/* CTA BUTTON */}
            <div className="relative z-30 mt-10 flex flex-wrap gap-5">
              <Link
                href="/donate"
                className="inline-flex rounded-full bg-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-purple-700"
              >
                Donate Now
              </Link>
            </div>

          </div>
        </div>

        {/* FEATURE CARDS */}
        <div className="relative z-20 -mt-16 grid gap-6 pb-16 md:grid-cols-3">

          <div className="rounded-[30px] bg-[#A81D8D] p-8 text-white shadow-2xl transition hover:-translate-y-2">
            <h3 className="text-2xl font-bold">Education Support</h3>
            <p className="mt-4 text-purple-100">
              Supporting schools, literacy programs, and access to education.
            </p>
          </div>

          <div className="rounded-[30px] bg-[#8B1775] p-8 text-white shadow-2xl transition hover:-translate-y-2">
            <h3 className="text-2xl font-bold">Women Empowerment</h3>
            <p className="mt-4 text-purple-100">
              Skills development and livelihood opportunities for women.
            </p>
          </div>

          <div className="rounded-[30px] bg-[#70145F] p-8 text-white shadow-2xl transition hover:-translate-y-2">
            <h3 className="text-2xl font-bold">Humanitarian Relief</h3>
            <p className="mt-4 text-purple-100">
              Emergency response and food assistance for families.
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}