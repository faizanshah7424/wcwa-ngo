
import Container from "../common/container";
import FadeUp from "../common/fade-up";

import {
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  HeartPulse,
  BriefcaseBusiness,
  CloudSun,
  HandHelping,
  ArrowUpRight,
} from "lucide-react";

const programs = [
  {
    title: "Education",
    description:
      "Supporting formal and non-formal education, literacy programs, school rehabilitation, and enrollment of out-of-school children.",
    icon: GraduationCap,
  },
  {
    title: "Women Empowerment",
    description:
      "Leadership development, vocational training, women’s rights awareness, and economic empowerment opportunities.",
    icon: HeartHandshake,
  },
  {
    title: "Child Protection",
    description:
      "Protecting vulnerable children through safeguarding initiatives, birth registration, and prevention programs.",
    icon: ShieldCheck,
  },
  {
    title: "Health & Nutrition",
    description:
      "Community health awareness, maternal care, hygiene promotion, and nutrition education programs.",
    icon: HeartPulse,
  },
  {
    title: "Livelihood Support",
    description:
      "Vocational training, business support, livelihood restoration, and sustainable income opportunities.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Climate Resilience",
    description:
      "Flood preparedness, disaster risk reduction, climate adaptation, and heatwave awareness initiatives.",
    icon: CloudSun,
  },
  {
    title: "Humanitarian Assistance",
    description:
      "Emergency response, shelter support, food assistance, and recovery support for vulnerable communities.",
    icon: HandHelping,
  },
];

export default function ProgramsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8F5F8] to-white py-32">
      {/* Premium Background Glow */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[#A81D8D]/5 blur-[140px]" />

      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-[#7D1469]/5 blur-[140px]" />

      <Container className="relative z-10">
        {/* Heading */}
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775] backdrop-blur-xl">
              Our Programs
            </span>

            <h2 className="mt-8 text-4xl font-black leading-tight text-[#1A1A1F] lg:text-6xl">
              Transforming Lives Through
              <span className="block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                Meaningful Programs
              </span>
            </h2>

            {/* Premium Divider */}
            <div className="mx-auto mt-8 h-[4px] w-28 rounded-full bg-gradient-to-r from-[#A81D8D] to-[#7D1469]" />

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">
              WCWA works across multiple sectors
              to uplift vulnerable communities,
              empower women and children, and
              create sustainable opportunities
              for long-term social impact across
              Pakistan.
            </p>
          </div>
        </FadeUp>

        {/* Program Cards */}
        <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <FadeUp key={index}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[36px] border border-[#A81D8D]/10 bg-white/80 p-10 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-1 hover:border-[#A81D8D]/20 hover:shadow-[0_20px_80px_rgba(168,29,141,0.12)]">
                  
                  {/* Top Accent */}
                  <div className="absolute left-0 top-0 h-[4px] w-full bg-gradient-to-r from-[#A81D8D] to-[#7D1469]" />

                  {/* Icon */}
                  <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#A81D8D]/10 transition duration-300 group-hover:bg-[#8B1775]">
                    <Icon className="h-9 w-9 text-[#8B1775] transition duration-300 group-hover:text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-8 text-2xl font-bold text-[#1A1A1F]">
                    {program.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-5 flex-grow leading-8 text-slate-600">
                    {program.description}
                  </p>

                  {/* CTA */}
                  <div className="mt-auto pt-8">
                    <button className="group/btn inline-flex items-center gap-2 font-semibold text-[#8B1775] transition duration-300 hover:text-[#A81D8D]">
                      Explore Program

                      <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                    </button>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>

        {/* Bottom NGO Statement */}
        <FadeUp>
          <div className="mt-24 rounded-[40px] border border-[#A81D8D]/10 bg-[#1A1A1F] px-10 py-16 text-center text-white shadow-[0_20px_80px_rgba(0,0,0,0.15)]">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F4B7EA]">
              Sustainable Development
            </span>

            <h3 className="mt-5 text-3xl font-black leading-tight lg:text-5xl">
              Empowering Communities
              <span className="block text-[#F4B7EA]">
                Through Action & Innovation
              </span>
            </h3>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Through education, women
              empowerment, humanitarian
              assistance, and climate resilience,
              WCWA continues to create lasting
              impact for vulnerable communities
              across Pakistan.
            </p>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}

