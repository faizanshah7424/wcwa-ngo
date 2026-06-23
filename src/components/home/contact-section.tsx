import Container from "../common/container";
import FadeUp from "../common/fade-up";

import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const defaultContactInfo = [
  {
    title: "Office Address",
    description: "Head Office Karachi, Sindh, Pakistan",
    icon: MapPin,
  },
  {
    title: "Email Address",
    description: "info@wcwa.org",
    icon: Mail,
  },
  {
    title: "Email Address",
    description: "hr@wcwa.org",
    icon: Mail,
  },
  {
    title: "Email Address",
    description: "ceo@wcwa.org",
    icon: Mail,
  },
  {
    title: "Email Address",
    description: "wcwa2021@gmail.com",
    icon: Mail,
  },
  {
    title: "Email Address",
    description: "khosorasheed508@gmail.com",
    icon: Mail,
  },
  {
    title: "Phone Number",
    description: "+92  303-3183825",
    icon: Phone,
  },
  {
    title: "Phone Number",
    description: "+92 333 7351625",
    icon: Phone,
  },
];

type ContactSectionProps = {
  data?: {
    email?: string;
    phone?: string;
    address?: string;
  };
};

export default function ContactSection({ data }: ContactSectionProps = {}) {
  let contactInfo = defaultContactInfo;
  if (data) {
    const list: typeof defaultContactInfo = [];
    if (data.address) {
      list.push({
        title: "Office Address",
        description: data.address,
        icon: MapPin,
      });
    }
    if (data.email) {
      const emails = data.email.split(",").map((e) => e.trim());
      emails.forEach((e) => {
        list.push({
          title: "Email Address",
          description: e,
          icon: Mail,
        });
      });
    }
    if (data.phone) {
      const phones = data.phone.split(",").map((p) => p.trim());
      phones.forEach((p) => {
        list.push({
          title: "Phone Number",
          description: p,
          icon: Phone,
        });
      });
    }
    if (list.length > 0) {
      contactInfo = list;
    }
  }
  return (
    <section className="relative overflow-hidden bg-[#F8F6F7] py-32">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/5 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-[#7D1469]/5 blur-[120px]" />

      <Container className="relative z-10">
        {/* Heading */}
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
              Contact Us
            </span>

            <h2 className="mt-8 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">
              Let’s Work Together
              <span className="block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                For Positive Change
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">
              WCWA collaborates with partners,
              organizations, donors, and local
              communities to strengthen
              sustainable development and
              humanitarian impact across
              Pakistan.
            </p>
          </div>
        </FadeUp>

        {/* Contact Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeUp key={index}>
                <div className="group relative overflow-hidden rounded-[36px] border border-[#A81D8D]/10 bg-white p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition duration-500 hover:-translate-y-2 hover:border-[#A81D8D]/20 hover:shadow-[0_20px_60px_rgba(168,29,141,0.12)]">
                  
                  {/* Accent Line */}
                  <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#A81D8D] to-[#7D1469]" />

                  {/* Icon */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10 transition duration-300 group-hover:bg-[#A81D8D]">
                    <Icon className="h-8 w-8 text-[#A81D8D] transition duration-300 group-hover:text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="mt-8 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-8 text-slate-600">
                    {item.description}
                  </p>

                  {/* Small CTA */}
                  <div className="mt-8 inline-flex items-center gap-2 font-semibold text-[#8B1775] transition duration-300 group-hover:translate-x-1">
                    Connect With Us
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </section>
  );
}