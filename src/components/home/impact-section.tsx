"use client";

import CountUp from "react-countup";
import Container from "../common/container";
import FadeUp from "../common/fade-up";

const defaultStats = [
  {
    number: 10000,
    suffix: "+",
    title: "Lives Impacted",
  },
  {
    number: 100,
    suffix: "+",
    title: "Education Centers",
  },
  {
    number: 15,
    suffix: "+",
    title: "Districts Covered",
  },
  {
    number: 2010,
    suffix: "",
    title: "Serving Since",
  },
];

type ImpactProps = {
  data?: {
    title: string;
    number: number;
    suffix?: string;
  }[];
};

export default function ImpactSection({ data }: ImpactProps = {}) {
  const stats = data && data.length > 0 ? data : defaultStats;
  return (
    <section className="relative overflow-hidden bg-[#F8F6F7] py-32">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-[#A81D8D]/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#7D1469]/10 blur-[120px]" />

      <Container className="relative z-10">
        {/* Heading */}
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
              Our Impact
            </span>

            <h2 className="mt-8 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">
              Creating Meaningful Change
              <span className="block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                Across Pakistan
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">
              WCWA continues to empower
              communities through education,
              humanitarian assistance, women
              empowerment, and sustainable
              development initiatives that
              transform lives.
            </p>
          </div>
        </FadeUp>

        {/* Stats Cards */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => (
            <FadeUp key={index}>
              <div className="group relative overflow-hidden rounded-[32px] border border-[#A81D8D]/10 bg-white p-10 text-center shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition duration-500 hover:-translate-y-2 hover:border-[#A81D8D]/20 hover:shadow-[0_20px_60px_rgba(168,29,141,0.15)]">

                {/* Top Accent Line */}
                <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#A81D8D] to-[#7D1469]" />

                {/* Number */}
                <h3 className="text-5xl font-black text-slate-900 lg:text-6xl">
                  <span className="bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                    <CountUp
                      end={item.number}
                      duration={3}
                    />
                    {item.suffix}
                  </span>
                </h3>

                {/* Label */}
                <p className="mt-5 text-lg font-medium text-slate-600">
                  {item.title}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}