import {
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  HeartPulse,
  BriefcaseBusiness,
  CloudSun,
  HandHelping,
} from "lucide-react";

import Container from "@/src/components/common/container";
import FadeUp from "@/src/components/common/fade-up";
import { client } from "@/sanity/lib/client";
import { programsQuery } from "@/sanity/lib/queries";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  education: GraduationCap,
  women: HeartHandshake,
  child: ShieldCheck,
  health: HeartPulse,
  livelihood: BriefcaseBusiness,
  climate: CloudSun,
  relief: HandHelping,
};

const defaultPrograms = [
  {
    title: "Education",
    category: "education",
    description:
      "Improving access to quality education for children and vulnerable communities.",
    activities: [
      "Non-Formal Education Centers",
      "Accelerated Learning Programs",
      "Out-of-School Enrollment",
      "Teacher Training",
      "School Rehabilitation",
      "Learning Material Distribution",
    ],
  },
  {
    title: "Women Empowerment",
    category: "women",
    description:
      "Empowering women through leadership, vocational skills, and livelihood support.",
    activities: [
      "Leadership Development",
      "Vocational Training",
      "Income Generation",
      "Women Rights Awareness",
      "Skills Development",
    ],
  },
  {
    title: "Child Protection",
    category: "child",
    description:
      "Protecting children through safeguarding and community-based mechanisms.",
    activities: [
      "Child Rights Awareness",
      "Child Labor Prevention",
      "Birth Registration",
      "Community Protection Systems",
    ],
  },
  {
    title: "Health & Nutrition",
    category: "health",
    description:
      "Strengthening maternal health, hygiene, and nutrition awareness.",
    activities: [
      "Maternal Health Support",
      "Health Awareness Campaigns",
      "Nutrition Education",
      "Community Sessions",
    ],
  },
  {
    title: "Livelihood Support",
    category: "livelihood",
    description:
      "Building sustainable income opportunities for vulnerable households.",
    activities: [
      "Vocational Training",
      "Small Business Support",
      "Income Generation",
      "Agricultural Support",
    ],
  },
  {
    title: "Climate Resilience",
    category: "climate",
    description:
      "Helping communities prepare for climate and disaster risks.",
    activities: [
      "Heatwave Awareness",
      "Flood Preparedness",
      "Disaster Risk Reduction",
      "Climate Adaptation",
    ],
  },
  {
    title: "Humanitarian Assistance",
    category: "relief",
    description:
      "Providing emergency relief and recovery support during crises.",
    activities: [
      "Food Assistance",
      "Emergency Relief",
      "Shelter Support",
      "Recovery Programs",
    ],
  },
];

export default async function ProgramsPage() {
  const programsData = await client.fetch(programsQuery);
  const displayPrograms = programsData && programsData.length > 0 ? programsData : defaultPrograms;
  return (
    <main className="bg-[#FCFAFB]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1F] py-28 text-white lg:py-36">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#F4B7EA] backdrop-blur-md">
              Our Programs
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-7xl">
              Programs That <br />
              <span className="bg-gradient-to-r from-[#F4B7EA] via-[#D946EF] to-white bg-clip-text text-transparent">
                Transform Lives
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              WCWA works across multiple sectors to empower marginalized communities and improve lives through sustainable development and humanitarian initiatives.
            </p>
          </div>
        </Container>
      </section>

      {/* Program Cards */}
      <section className="py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {displayPrograms.map((program: any, index: number) => {
              const Icon = iconMap[program.category?.toLowerCase() || "relief"] || HandHelping;
              const activities = program.activities && program.activities.length > 0
                ? program.activities
                : program.longDescription
                  ? program.longDescription.split(/,|\n/).map((a: string) => a.trim()).filter(Boolean)
                  : [];

              return (
                <FadeUp key={index}>
                  <div className="group h-full rounded-[36px] border border-[#A81D8D]/10 bg-white p-8 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.03)] transition duration-500 hover:-translate-y-2 hover:border-[#A81D8D]/25 hover:shadow-[0_20px_60px_rgba(168,29,141,0.1)]">
                    {/* Icon */}
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A81D8D]/10 transition duration-300 group-hover:bg-[#8B1775]">
                      <Icon className="h-10 w-10 text-[#8B1775] transition duration-300 group-hover:text-white" />
                    </div>

                    {/* Title */}
                    <h2 className="mt-8 text-3xl font-bold text-slate-900">
                      {program.title}
                    </h2>

                    {/* Description */}
                    <p className="mt-4 text-lg leading-8 text-slate-600">
                      {program.description}
                    </p>

                    {/* Activities */}
                    {activities.length > 0 && (
                      <div className="mt-8">
                        <h3 className="font-bold text-slate-900 tracking-wide text-sm uppercase text-[#8B1775]">
                          Key Activities
                        </h3>

                        <div className="mt-4 flex flex-wrap gap-2.5">
                          {activities.map((activity: string) => (
                            <span
                              key={activity}
                              className="rounded-full bg-[#A81D8D]/5 border border-[#A81D8D]/5 px-4 py-2 text-sm font-medium text-[#8B1775]"
                            >
                              {activity}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="rounded-[48px] bg-gradient-to-br from-[#A81D8D] via-[#8B1775] to-[#6E125F] px-10 py-20 text-center text-white shadow-[0_25px_80px_rgba(168,29,141,0.25)] lg:px-20">
            <h2 className="text-4xl font-black lg:text-6xl">
              Join Us In Creating <br />
              <span className="text-[#F6C6EC]">Sustainable Change</span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-purple-100">
              Together we can empower women, children, and vulnerable communities across Pakistan.
            </p>

            <button className="mt-10 rounded-full bg-white px-8 py-4 font-bold text-[#8B1775] transition duration-300 hover:scale-105 hover:shadow-lg">
              Partner With WCWA
            </button>
          </div>
        </Container>
      </section>
    </main>
  );
}