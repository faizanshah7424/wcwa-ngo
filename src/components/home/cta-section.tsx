import Container from "../common/container";
import FadeUp from "../common/fade-up";
import {
  ArrowRight,
  HeartHandshake,
} from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#FCFAFB] py-32">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-[#A81D8D]/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-[#7D1469]/10 blur-[120px]" />

      <Container className="relative z-10">
        <FadeUp>
          <div className="relative overflow-hidden rounded-[48px] bg-gradient-to-br from-[#A81D8D] via-[#8B1775] to-[#6E125F] px-8 py-20 text-center shadow-[0_25px_80px_rgba(168,29,141,0.25)] lg:px-20">
            
            {/* Decorative Glow */}
            <div className="absolute left-0 top-0 h-[250px] w-[250px] rounded-full bg-white/10 blur-[100px]" />

            <div className="absolute bottom-0 right-0 h-[250px] w-[250px] rounded-full bg-white/10 blur-[100px]" />

            {/* Icon */}
            <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl">
              <HeartHandshake className="h-10 w-10 text-white" />
            </div>

            {/* Badge */}
            <span className="relative z-10 mt-8 inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
              Get Involved
            </span>

            {/* Heading */}
            <h2 className="relative z-10 mx-auto mt-8 max-w-4xl text-4xl font-black leading-tight text-white lg:text-6xl">
              Together We Can Create
              <span className="block text-white/90">
                Lasting Change
              </span>
            </h2>

            {/* Description */}
            <p className="relative z-10 mx-auto mt-8 max-w-3xl text-lg leading-9 text-purple-100">
              Join WCWA in empowering women,
              children, and vulnerable
              communities through education,
              humanitarian support, and
              sustainable development
              initiatives across Pakistan.
            </p>

            {/* Buttons */}
            <div className="relative z-10 mt-12 flex flex-wrap justify-center gap-5">
              
              {/* Primary */}
              <button className="group flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[#8B1775] shadow-xl transition duration-300 hover:scale-105">
                Contact Us
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {/* Secondary */}
              <button className="rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white/20">
                Support Our Mission
              </button>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}