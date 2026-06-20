"use client";

import Image from "next/image";
import Container from "../common/container";
import { urlFor } from "@/sanity/lib/image";

type HeroProps = {
  data: {
    heroTitle: string;
    heroSubtitle: string;
    heroImage: any;
    buttonOne: string;
    buttonTwo: string;
  };
};

export default function Hero({
  data,
}: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={
            data?.heroImage
              ? urlFor(
                  data.heroImage
                ).url()
              : "/bg.png"
          }
          alt="WCWA NGO"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/40" />
      </div>

      <Container>
        <div className="relative z-10 flex min-h-[90vh] items-center">
          <div className="max-w-3xl text-white">
            {/* Badge */}
            <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2">
              <span className="text-sm font-semibold tracking-wide text-white">
                Empowering Women &
                Children Across Pakistan
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-8 text-5xl font-black leading-tight lg:text-7xl">
              {data?.heroTitle}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 lg:text-xl">
              {data?.heroSubtitle}
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">
              <button className="rounded-full bg-[#A81D8D] px-8 py-4 text-lg font-bold text-white shadow-xl transition duration-300 hover:scale-105 hover:bg-[#8B1775]">
                {data?.buttonOne}
              </button>

              <button className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white transition hover:bg-white/20">
                {data?.buttonTwo}
              </button>
            </div>
          </div>
        </div>

        {/* Floating Cards */}
        <div className="relative z-20 -mt-16 grid gap-6 pb-16 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-[30px] bg-[#A81D8D] p-8 text-white shadow-2xl transition duration-300 hover:-translate-y-2">
            <h3 className="text-2xl font-bold">
              Education Support
            </h3>

            <p className="mt-4 leading-7 text-purple-100">
              Supporting schools,
              literacy programs, and
              access to quality education
              for vulnerable children.
            </p>

            <button className="mt-6 rounded-full border border-white/20 px-5 py-2 transition hover:bg-white/10">
              Learn More
            </button>
          </div>

          {/* Card 2 */}
          <div className="rounded-[30px] bg-[#8B1775] p-8 text-white shadow-2xl transition duration-300 hover:-translate-y-2">
            <h3 className="text-2xl font-bold">
              Women Empowerment
            </h3>

            <p className="mt-4 leading-7 text-purple-100">
              Skills development,
              leadership, and livelihood
              opportunities for women.
            </p>

            <button className="mt-6 rounded-full border border-white/20 px-5 py-2 transition hover:bg-white/10">
              Learn More
            </button>
          </div>

          {/* Card 3 */}
          <div className="rounded-[30px] bg-[#70145F] p-8 text-white shadow-2xl transition duration-300 hover:-translate-y-2">
            <h3 className="text-2xl font-bold">
              Humanitarian Relief
            </h3>

            <p className="mt-4 leading-7 text-purple-100">
              Emergency response,
              disaster relief, and food
              assistance for families.
            </p>

            <button className="mt-6 rounded-full border border-white/20 px-5 py-2 transition hover:bg-white/10">
              Learn More
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}