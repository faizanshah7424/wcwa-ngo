import Image from "next/image";
import Container from "@/src/components/common/container";

import {
  GraduationCap,
  Users,
  HeartHandshake,
  Shield,
  Target,
  Globe,
  Award,
} from "lucide-react";

export default function CEOPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-24 lg:py-28">
        {/* Background Effects */}
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-sky-100/50 blur-3xl" />

        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Image */}
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-[36px] bg-gradient-to-br from-blue-100 to-sky-200" />

              <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-2xl">
                <Image
                  src="/ceo.png"
                  alt="Abdul Rasheed Khoso"
                  width={600}
                  height={700}
                  priority
                  className="h-[520px] w-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-5 left-5 rounded-3xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur-md">
                <p className="text-sm font-medium text-slate-500">
                  Founder & CEO
                </p>

                <h3 className="text-lg font-bold text-slate-900">
                  Abdul Rasheed Khoso
                </h3>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
                WCWA Leadership
              </span>

              <h1 className="mt-6 text-5xl font-extrabold leading-tight text-slate-900 lg:text-6xl">
                Abdul Rasheed Khoso
              </h1>

              <p className="mt-3 text-2xl font-semibold text-blue-700">
                Founder & Chief Executive Officer
              </p>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Abdul Rasheed Khoso is the
                Founder and Chief Executive
                Officer of Women Children
                Welfare Association (WCWA),
                dedicated to transforming lives
                through education, women
                empowerment, child protection,
                humanitarian support, health,
                and sustainable development.
              </p>

              <p className="mt-5 text-lg leading-9 text-slate-600">
                Since 2010, his leadership has
                helped expand development
                initiatives across Sindh and
                Balochistan, improving access
                to education, livelihoods,
                humanitarian aid, and social
                protection for marginalized
                communities.
              </p>

              <p className="mt-5 text-lg leading-9 text-slate-600">
                With a strong commitment to
                dignity, equality, and
                sustainable impact, he continues
                to guide WCWA toward building
                stronger and more resilient
                communities throughout Pakistan.
              </p>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap gap-5">
                <div className="rounded-3xl bg-white px-7 py-5 shadow-md">
                  <h3 className="text-3xl font-bold text-blue-900">
                    15+
                  </h3>
                  <p className="text-sm text-slate-500">
                    Years Leadership
                  </p>
                </div>

                <div className="rounded-3xl bg-white px-7 py-5 shadow-md">
                  <h3 className="text-3xl font-bold text-blue-900">
                    10K+
                  </h3>
                  <p className="text-sm text-slate-500">
                    Lives Impacted
                  </p>
                </div>

                <div className="rounded-3xl bg-white px-7 py-5 shadow-md">
                  <h3 className="text-3xl font-bold text-blue-900">
                    Since 2010
                  </h3>
                  <p className="text-sm text-slate-500">
                    Community Service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* MESSAGE */}
      <section className="py-24">
        <Container>
          <div className="rounded-[40px] bg-blue-900 p-12 text-white lg:p-20">
            <h2 className="text-4xl font-bold">
              Message From The CEO
            </h2>

            <p className="mt-8 text-lg leading-9 text-blue-100">
              “At WCWA, we believe sustainable
              change begins with empowering
              people. Education, dignity,
              equality, and humanitarian
              service are the foundations of
              resilient communities. Together,
              we can create opportunities for
              women, children, and vulnerable
              families to thrive.”
            </p>

            <p className="mt-8 text-xl font-semibold">
              — Abdul Rasheed Khoso
            </p>
          </div>
        </Container>
      </section>

      {/* LEADERSHIP FOCUS */}
      <section className="bg-slate-50 py-24">
        <Container>
          <div className="max-w-3xl">
            <span className="font-semibold uppercase tracking-widest text-blue-900">
              Leadership Focus
            </span>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Driving Sustainable Impact
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Education",
                icon: GraduationCap,
                desc: "Expanding learning opportunities",
              },
              {
                title: "Community",
                icon: Users,
                desc: "Strengthening local resilience",
              },
              {
                title: "Humanitarian",
                icon: HeartHandshake,
                desc: "Emergency support & relief",
              },
              {
                title: "Protection",
                icon: Shield,
                desc: "Women & child safeguarding",
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={i}
                  className="rounded-[30px] bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                    <Icon className="h-8 w-8 text-blue-900" />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-slate-600">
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
            <span className="font-semibold uppercase tracking-widest text-blue-900">
              Leadership Journey
            </span>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              A Commitment Since 2010
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-600">
              Through years of dedication,
              Abdul Rasheed Khoso has worked
              to improve access to education,
              humanitarian support, women
              empowerment, and sustainable
              development initiatives for
              vulnerable communities.
            </p>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="rounded-[40px] bg-gradient-to-r from-blue-900 to-sky-700 px-10 py-20 text-center text-white">
            <h2 className="text-4xl font-bold lg:text-5xl">
              Building Hope Together
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
              Join WCWA in creating sustainable
              opportunities for women, children,
              and marginalized communities.
            </p>

            <button className="mt-8 rounded-full bg-white px-8 py-4 font-semibold text-blue-900 transition hover:scale-105">
              Contact WCWA
            </button>
          </div>
        </Container>
      </section>
    </main>
  );
}