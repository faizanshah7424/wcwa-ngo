import Image from "next/image";
import Container from "@/src/components/common/container";

const gallery = [
  {
    image: "/gallery/1.jpg",
    title: "Education Program",
    category: "Education",
  },
  {
    image: "/gallery/2.jpg",
    title: "Women Empowerment",
    category: "Women",
  },
  {
    image: "/gallery/3.jpg",
    title: "Health Awareness",
    category: "Health",
  },
  {
    image: "/gallery/4.jpg",
    title: "Humanitarian Support",
    category: "Relief",
  },
  {
    image: "/gallery/5.jpg",
    title: "Community Development",
    category: "Community",
  },
  {
    image: "/gallery/6.jpg",
    title: "Climate Resilience",
    category: "Climate",
  },
];

export default function GalleryPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <Container>
          <div className="max-w-4xl">
            <span className="font-semibold uppercase tracking-widest text-blue-900">
              Gallery
            </span>

            <h1 className="mt-5 text-5xl font-extrabold text-slate-900 lg:text-7xl">
              Moments Of
              Community Impact
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
              Explore highlights from WCWA
              programs, humanitarian support,
              education initiatives, women
              empowerment, and community
              development activities.
            </p>
          </div>
        </Container>
      </section>

      {/* Category Pills */}
      <section className="py-10">
        <Container>
          <div className="flex flex-wrap gap-4">
            {[
              "All",
              "Education",
              "Women",
              "Health",
              "Relief",
              "Community",
            ].map((item) => (
              <button
                key={item}
                className="rounded-full border border-slate-200 bg-white px-6 py-3 font-medium text-slate-700 transition hover:border-blue-900 hover:text-blue-900"
              >
                {item}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 pt-10">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-[32px] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Image */}
                <div className="relative h-[350px] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  {/* Overlay */}
                  <div className="absolute bottom-6 left-6">
                    <span className="rounded-full bg-white/20 px-4 py-2 text-sm text-white backdrop-blur-md">
                      {item.category}
                    </span>

                    <h3 className="mt-4 text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-blue-900 py-24 text-white">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold lg:text-5xl">
              Together We Create
              Lasting Change
            </h2>

            <p className="mt-6 text-lg leading-8 text-blue-100">
              Every image represents hope,
              empowerment, and sustainable
              development across Pakistan.
            </p>

            <button className="mt-10 rounded-full bg-white px-8 py-4 font-semibold text-blue-900 transition hover:scale-105">
              Become A Partner
            </button>
          </div>
        </Container>
      </section>
    </main>
  );
}