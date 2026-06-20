import FadeUp from "../common/fade-up";
import Container from "../common/container";
import Image from "next/image";
import {
  ShieldCheck,
  HeartHandshake,
  Globe,
  Target,
} from "lucide-react";

export default function AboutSection() {
  const values = [
    "Transparency",
    "Gender Equality",
    "Inclusiveness",
    "Community Participation",
    "Sustainability",
    "Innovation & Learning",
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8F6F7] py-32">
      {/* Soft Background Effects */}
      <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-[#A81D8D]/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-[#7D1469]/10 blur-[120px]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <FadeUp>
            <div>
              {/* Badge */}
              <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
                About WCWA
              </span>

              {/* Heading */}
              <h2 className="mt-8 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">
                Empowering Communities Through
                <span className="mt-2 block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                  Sustainable Development
                </span>
              </h2>

              {/* Description */}
              <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-600">
                Women Children Welfare
                Association (WCWA) is a
                humanitarian and non-profit
                organization committed to
                empowering marginalized women,
                children, youth, and vulnerable
                communities through education,
                healthcare, livelihood support,
                humanitarian assistance, and
                sustainable development.
              </p>

              <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-500">
                Since 2010, WCWA has been
                dedicated to strengthening
                communities, creating social
                impact, and improving lives
                through inclusive and
                sustainable initiatives across
                Pakistan.
              </p>

              {/* CTA */}
              <button className="mt-10 rounded-full bg-[#A81D8D] px-8 py-4 font-semibold text-white shadow-xl transition duration-300 hover:scale-105 hover:bg-[#8B1775]">
                Learn More About Us
              </button>
            </div>
          </FadeUp>

          {/* RIGHT CARDS */}
          <FadeUp>
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Vision */}
              <div className="rounded-[32px] border border-[#A81D8D]/10 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,29,141,0.15)]">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                  <Globe className="h-8 w-8 text-[#A81D8D]" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  Our Vision
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  Building an equitable,
                  prosperous, and educated
                  society where women and
                  children enjoy dignity and
                  equal opportunities.
                </p>
              </div>

              {/* Mission */}
              <div className="rounded-[32px] border border-[#A81D8D]/10 bg-gradient-to-br from-[#A81D8D] to-[#7D1469] p-8 text-white shadow-[0_10px_40px_rgba(168,29,141,0.25)] transition duration-500 hover:-translate-y-2">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                  <HeartHandshake className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold">
                  Our Mission
                </h3>

                <p className="mt-4 leading-8 text-purple-100">
                  Empowering communities
                  through education, women
                  empowerment, humanitarian
                  support, and sustainable
                  initiatives.
                </p>
              </div>

              {/* Goal */}
              <div className="rounded-[32px] border border-[#A81D8D]/10 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,29,141,0.15)]">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                  <Target className="h-8 w-8 text-[#A81D8D]" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  Our Goal
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  Creating long-term social
                  impact by improving education,
                  healthcare, livelihoods, and
                  resilience for vulnerable
                  families.
                </p>
              </div>

              {/* Values */}
              <div className="rounded-[32px] border border-[#A81D8D]/10 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,29,141,0.15)]">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                  <ShieldCheck className="h-8 w-8 text-[#A81D8D]" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  Core Values
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {values.map((value) => (
                    <span
                      key={value}
                      className="rounded-full bg-[#A81D8D]/10 px-4 py-2 text-sm font-medium text-[#8B1775]"
                    >
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}