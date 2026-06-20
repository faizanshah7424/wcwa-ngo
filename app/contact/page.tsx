import {
  Mail,
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";

import Container from "@/src/components/common/container";

export default function ContactPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <Container>
          <div className="max-w-4xl">
            <span className="font-semibold uppercase tracking-widest text-blue-900">
              Contact WCWA
            </span>

            <h1 className="mt-5 text-5xl font-extrabold text-slate-900 lg:text-7xl">
              Let’s Work Together
              For Community Impact
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
              Reach out to WCWA for
              partnerships, humanitarian
              support, program collaboration,
              or community development
              initiatives.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Info */}
      <section className="py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-4">
            {[
              {
                icon: MapPin,
                title: "Head Office",
                text: "Karachi, Sindh, Pakistan",
              },
              {
                icon: Mail,
                title: "Email Address",
                text: "info@wcwa.org",
              },
              {
                icon: Phone,
                title: "Phone Number",
                text: "+92 XXX XXXXXXX",
              },
              {
                icon: Clock3,
                title: "Working Hours",
                text: "Mon - Fri | 9AM - 5PM",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-[30px] border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                    <Icon className="h-8 w-8 text-blue-900" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Contact Form + Map */}
      <section className="pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Form */}
            <div className="rounded-[40px] border border-slate-100 bg-slate-50 p-10">
              <h2 className="text-3xl font-bold text-slate-900">
                Send Us A Message
              </h2>

              <p className="mt-4 text-slate-600">
                We’d love to hear from you.
              </p>

              <form className="mt-8 space-y-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-900"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-900"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-900"
                />

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-900"
                />

                <button className="rounded-full bg-blue-900 px-8 py-4 font-semibold text-white transition hover:scale-105">
                  Send Message
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-[40px] shadow-lg">
              <iframe
                src="https://www.google.com/maps?q=Karachi,Pakistan&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                className="min-h-[600px] border-0"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Offices */}
      <section className="bg-slate-50 py-24">
        <Container>
          <div className="max-w-3xl">
            <span className="font-semibold uppercase tracking-widest text-blue-900">
              Our Offices
            </span>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Regional Presence
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Karachi",
              "Jacobabad",
              "Sukkur",
              "Larkana",
              "Hyderabad",
              "Quetta",
            ].map((office) => (
              <div
                key={office}
                className="rounded-[28px] bg-white p-8 shadow-sm"
              >
                <h3 className="text-2xl font-bold text-slate-900">
                  {office}
                </h3>

                <p className="mt-3 text-slate-600">
                  Regional Office — WCWA
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24">
        <Container>
          <div className="rounded-[40px] bg-blue-900 px-8 py-20 text-center text-white">
            <h2 className="text-4xl font-bold lg:text-5xl">
              Become A Partner
              In Positive Change
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
              Join hands with WCWA to create
              sustainable impact for women,
              children, and vulnerable
              communities across Pakistan.
            </p>

            <button className="mt-10 rounded-full bg-white px-8 py-4 font-semibold text-blue-900 transition hover:scale-105">
              Contact WCWA
            </button>
          </div>
        </Container>
      </section>
    </main>
  );
}