import Image from "next/image";
import Link from "next/link";
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import Container from "../common/container";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1A1A1F] text-white">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-[320px] w-[320px] rounded-full bg-[#A81D8D]/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

      <Container className="relative z-10">
        {/* Top CTA */}
        <div className="border-b border-white/10 py-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-purple-100 backdrop-blur-xl">
                Empowering Communities
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight lg:text-5xl">
                Together We Can Build
                <span className="block text-[#F4B7EA]">
                  Stronger Communities
                </span>
              </h2>

              <p className="mt-5 text-lg leading-8 text-purple-100/80">
                Supporting women, children, and
                vulnerable communities through
                education, humanitarian response,
                and sustainable development.
              </p>
            </div>

            <Link
              href="/donate"
              className="rounded-full bg-white px-8 py-4 font-bold text-[#8B1775] transition duration-300 hover:scale-105"
            >
              Support Our Mission
            </Link>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid gap-14 py-20 lg:grid-cols-4">
          {/* About */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-4"
            >
              {/* Logo */}
              <div className="relative flex h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-[22px] bg-white shadow-[0_10px_40px_rgba(255,255,255,0.15)]">
                <Image
                  src="/logo.png"
                  alt="WCWA Logo"
                  fill
                  sizes="72px"
                  className="object-contain p-2"
                />
              </div>

              <div>
                <h2 className="text-2xl font-black">
                  WCWA
                </h2>

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-purple-100">
                  Women Children
                </p>

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F4B7EA]">
                  Welfare Association
                </p>
              </div>
            </Link>

            <p className="mt-7 leading-8 text-purple-100/75">
              Women Children Welfare Association
              (WCWA) is committed to empowering
              women, children, youth, and
              marginalized communities through
              education, humanitarian assistance,
              health, and sustainable development
              initiatives.
            </p>

            {/* Website */}
            <div className="mt-7 flex items-center gap-3 text-purple-100">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                <Globe className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm text-purple-200">
                  Website
                </p>

                <p className="font-medium">
                  www.wcwa.org
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Programs", href: "/programs" },
                { name: "Leadership", href: "/leadership" },
                { name: "Coverage", href: "/coverage" },
                { name: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-center justify-between text-purple-100/75 transition hover:text-white"
                >
                  {item.name}

                  <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

          {/* Areas of Work */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Areas of Work
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-purple-100/75">
              <p>Education</p>
              <p>Women Empowerment</p>
              <p>Child Protection</p>
              <p>Health & Nutrition</p>
              <p>Climate Resilience</p>
              <p>Humanitarian Assistance</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Contact Information
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <MapPin className="h-5 w-5 text-[#F4B7EA]" />
                </div>

                <div>
                  <p className="font-medium text-white">
                    Office Address
                  </p>

                  <p className="text-purple-100/75">
                    Karachi, Sindh, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <Mail className="h-5 w-5 text-[#F4B7EA]" />
                </div>

                <div>
                  <p className="font-medium text-white">
                    Email Address
                  </p>

                  <div className="text-purple-100/75">
                    <p>info@wcwa.org</p>
                    <p> hr@wcwa.org</p>
                    <p>ceo@wcwa.org</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <Phone className="h-5 w-5 text-[#F4B7EA]" />
                </div>

                <div>
                  <p className="font-medium text-white">
                    Phone Number
                  </p>

                  <div className="text-purple-100/75">
                    <p>+92 333 7351625</p>
                    <p>+92 303 3183825</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-purple-100/60 md:flex-row">
          <p>
            © 2026 WCWA. All Rights Reserved.
          </p>

          <p>
            Designed & Developed by WCWA
          </p>
        </div>
      </Container>
    </footer>
  );
}