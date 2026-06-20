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

const programs = [
  {
    title: "Education",
    icon: GraduationCap,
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
    icon: HeartHandshake,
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
    icon: ShieldCheck,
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
    icon: HeartPulse,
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
    icon: BriefcaseBusiness,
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
    icon: CloudSun,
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
    icon: HandHelping,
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

export default function ProgramsPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <Container>
          <div className="max-w-4xl">
            <span className="font-semibold uppercase tracking-widest text-blue-900">
              Our Programs
            </span>

            <h1 className="mt-5 text-5xl font-extrabold text-slate-900 lg:text-7xl">
              Programs That
              Transform Lives
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
              WCWA works across multiple sectors
              to empower marginalized
              communities and improve lives
              through sustainable development
              and humanitarian initiatives.
            </p>
          </div>
        </Container>
      </section>

      {/* Program Cards */}
      <section className="py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {programs.map((program, index) => {
              const Icon = program.icon;

              return (
                <div
                  key={index}
                  className="group rounded-[36px] border border-slate-100 bg-white p-10 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Icon */}
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100 transition duration-300 group-hover:bg-blue-900">
                    <Icon className="h-10 w-10 text-blue-900 transition duration-300 group-hover:text-white" />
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
                  <div className="mt-8">
                    <h3 className="font-semibold text-slate-900">
                      Key Activities
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-3">
                      {program.activities.map(
                        (activity) => (
                          <span
                            key={activity}
                            className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700"
                          >
                            {activity}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-blue-900 py-24 text-white">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold lg:text-5xl">
              Join Us In Creating
              Sustainable Change
            </h2>

            <p className="mt-6 text-lg leading-8 text-blue-100">
              Together we can empower women,
              children, and vulnerable
              communities across Pakistan.
            </p>

            <button className="mt-10 rounded-full bg-white px-8 py-4 font-semibold text-blue-900 transition hover:scale-105">
              Partner With WCWA
            </button>
          </div>
        </Container>
      </section>
    </main>
  );
}