import Container from "@/src/components/common/container";
import GalleryClient from "./gallery-client";
import { client } from "@/sanity/lib/client";
import { galleryQuery } from "@/sanity/lib/queries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Moments of Impact Gallery - WCWA NGO",
  description: "Explore photos of the moments of community uplift, education programs, and relief efforts by WCWA.",
};

export default async function GalleryPage() {
  const galleryData = await client.fetch(galleryQuery);

  return (
    <main className="bg-[#FCFAFB]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1F] py-28 text-white lg:py-36">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#F4B7EA] backdrop-blur-md">
              Gallery
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-7xl">
              Moments Of <br />
              <span className="bg-gradient-to-r from-[#F4B7EA] via-[#D946EF] to-white bg-clip-text text-transparent">
                Community Impact
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              Explore highlights from WCWA programs, humanitarian support, education initiatives, women empowerment, and community development activities.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <GalleryClient initialItems={galleryData || []} />
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="rounded-[48px] bg-gradient-to-br from-[#A81D8D] via-[#8B1775] to-[#6E125F] px-10 py-20 text-center text-white shadow-[0_25px_80px_rgba(168,29,141,0.25)] lg:px-20">
            <h2 className="text-4xl font-black lg:text-6xl">
              Together We Create <br />
              <span className="text-[#F6C6EC]">Lasting Change</span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-purple-100">
              Every image represents hope, empowerment, and sustainable development across Pakistan.
            </p>

            <button className="mt-10 rounded-full bg-white px-8 py-4 font-bold text-[#8B1775] transition duration-300 hover:scale-105 hover:shadow-lg">
              Become A Partner
            </button>
          </div>
        </Container>
      </section>
    </main>
  );
}