import Container from "../common/container";
import FadeUp from "../common/fade-up";
import {
  Landmark,
  Building2,
  Globe,
  Handshake,
} from "lucide-react";

const partners = [
  {
    name: "Directorate of Literacy",
    icon: Landmark,
  },
  {
    name: "Education Department",
    icon: Building2,
  },
  {
    name: "Social Welfare Department",
    icon: Handshake,
  },
  {
    name: "UN Agencies",
    icon: Globe,
  },
  {
    name: "National NGOs",
    icon: Handshake,
  },
  {
    name: "International NGOs",
    icon: Globe,
  },
  {
    name: "Donor Organizations",
    icon: Landmark,
  },
  {
    name: "Community Organizations",
    icon: Building2,
  },
];

export default function PartnersSection() {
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
              Strategic Partnerships
            </span>

            <h2 className="mt-8 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">
              Collaborating For
              <span className="block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                Greater Impact
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">
              WCWA works closely with government
              institutions, UN agencies, NGOs,
              donor organizations, and local
              communities to strengthen
              humanitarian action and sustainable
              development initiatives.
            </p>
          </div>
        </FadeUp>

        {/* Partners Grid */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner, index) => {
            const Icon = partner.icon;

            return (
              <FadeUp key={index}>
                <div className="group relative overflow-hidden rounded-[32px] border border-[#A81D8D]/10 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition duration-500 hover:-translate-y-2 hover:border-[#A81D8D]/20 hover:shadow-[0_20px_60px_rgba(168,29,141,0.12)]">

                  {/* Accent Line */}
                  <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#A81D8D] to-[#7D1469]" />

                  {/* Icon */}
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10 transition duration-300 group-hover:bg-[#A81D8D]">
                    <Icon className="h-8 w-8 text-[#A81D8D] transition duration-300 group-hover:text-white" />
                  </div>

                  {/* Partner Name */}
                  <h3 className="mt-6 text-center text-lg font-semibold leading-7 text-slate-800">
                    {partner.name}
                  </h3>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </section>
  );
}