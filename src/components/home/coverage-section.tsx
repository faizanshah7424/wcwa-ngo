import Container from "../common/container";
import FadeUp from "../common/fade-up";
import {
  MapPinned,
  Map,
} from "lucide-react";

const defaultSindhDistricts = [
  "Karachi",
  "Jacobabad",
  "Kashmore-Kandhkot",
  "Shikarpur",
  "Sukkur",
  "Larkana",
  "Qambar Shahdadkot",
  "Dadu",
  "Jamshoro",
  "Khairpur",
  "Ghotki",
  "Sanghar",
  "Mirpurkhas",
  "Umerkot",
  "Tharparkar",
  "Hyderabad",
];

const defaultBalochistanDistricts = [
  "Quetta",
  "Jaffarabad",
  "Naseerabad",
  "Dera Murad Jamali",
  "Usta Muhammad",
];

type CoverageProps = {
  data?: {
    province: string;
    districts: string[];
    description?: string;
  }[];
};

export default function CoverageSection({ data }: CoverageProps = {}) {
  const sindhDoc = data?.find((p) => p.province === "Sindh");
  const balochistanDoc = data?.find((p) => p.province === "Balochistan");

  const sindhDistricts =
    sindhDoc && sindhDoc.districts && sindhDoc.districts.length > 0
      ? sindhDoc.districts
      : defaultSindhDistricts;

  const balochistanDistricts =
    balochistanDoc &&
    balochistanDoc.districts &&
    balochistanDoc.districts.length > 0
      ? balochistanDoc.districts
      : defaultBalochistanDistricts;
  return (
    <section className="relative overflow-hidden bg-[#FCFAFB] py-32">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-[#A81D8D]/5 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#7D1469]/5 blur-[120px]" />

      <Container className="relative z-10">
        {/* Heading */}
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1775]">
              Geographic Coverage
            </span>

            <h2 className="mt-8 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">
              Expanding Impact
              <span className="block bg-gradient-to-r from-[#A81D8D] to-[#7D1469] bg-clip-text text-transparent">
                Across Pakistan
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">
              WCWA operates across districts in
              Sindh and Balochistan, delivering
              education, humanitarian assistance,
              climate resilience, and sustainable
              community development initiatives.
            </p>
          </div>
        </FadeUp>

        {/* Province Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {/* Sindh */}
          <FadeUp>
            <div className="group relative overflow-hidden rounded-[36px] border border-[#A81D8D]/10 bg-white p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,29,141,0.12)]">
              
              {/* Accent Line */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#A81D8D] to-[#7D1469]" />

              {/* Header */}
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                  <MapPinned className="h-8 w-8 text-[#A81D8D]" />
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-slate-900">
                    Sindh
                  </h3>

                  <p className="mt-1 text-slate-500">
                    Major operational districts
                  </p>
                </div>
              </div>

              {/* Districts */}
              <div className="mt-8 flex flex-wrap gap-3">
                {sindhDistricts.map((district) => (
                  <div
                    key={district}
                    className="rounded-full bg-[#A81D8D]/8 px-5 py-3 text-sm font-medium text-[#8B1775] transition hover:bg-[#A81D8D]/15"
                  >
                    {district}
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Balochistan */}
          <FadeUp>
            <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#A81D8D] to-[#7D1469] p-10 text-white shadow-[0_15px_60px_rgba(168,29,141,0.25)] transition duration-500 hover:-translate-y-2">
              
              {/* Glow */}
              <div className="absolute right-0 top-0 h-[200px] w-[200px] rounded-full bg-white/10 blur-[100px]" />

              {/* Header */}
              <div className="relative z-10 flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                  <Map className="h-8 w-8 text-white" />
                </div>

                <div>
                  <h3 className="text-3xl font-bold">
                    Balochistan
                  </h3>

                  <p className="mt-1 text-purple-100">
                    Selected operational districts
                  </p>
                </div>
              </div>

              {/* Districts */}
              <div className="relative z-10 mt-8 flex flex-wrap gap-3">
                {balochistanDistricts.map((district) => (
                  <div
                    key={district}
                    className="rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium transition hover:bg-white/20"
                  >
                    {district}
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}