"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";

import Container from "../common/container";
import { navLinks } from "@/src/constants/navigation";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#6E125F]/90 backdrop-blur-2xl transition-all duration-300">
      
      {/* Soft Glow */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A81D8D]/50 to-transparent" />

      <Container>
        <nav className="flex h-24 items-center justify-between">
          
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-4"
          >
            {/* Logo Box */}
            <div className="relative flex h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-white shadow-[0_10px_40px_rgba(168,29,141,0.18)] transition duration-300 group-hover:scale-105">
              
              <Image
                src="/logo.png"
                alt="WCWA NGO Logo"
                fill
                priority
                sizes="72px"
                className="object-contain p-2"
              />
            </div>

            {/* Text */}
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white lg:text-3xl">
                WCWA
              </h1>

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-purple-100">
                Women Children
              </p>

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F6C6EC]">
                Welfare Association
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group relative text-[15px] font-semibold text-purple-50 transition duration-300 hover:text-white"
              >
                {item.name}

                {/* Underline */}
                <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-[#D946EF] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex">
            <Link
              href="/donate"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A81D8D] to-[#8B1775] px-7 py-3 font-semibold text-white shadow-[0_12px_40px_rgba(168,29,141,0.35)] transition duration-300 hover:scale-105 hover:shadow-[0_14px_50px_rgba(168,29,141,0.45)]"
            >
              Support Our Mission

              <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl transition duration-300 hover:bg-white/20">
                  <Menu className="h-6 w-6 text-white" />
                </button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[320px] border-l border-white/10 bg-[#5A0F4E] p-0 text-white"
              >
                {/* Mobile Header */}
                <div className="border-b border-white/10 bg-gradient-to-r from-[#6E125F] via-[#8B1775] to-[#A81D8D] p-6">
                  <div className="flex items-center gap-4">
                    
                    <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-white shadow-xl">
                      <Image
                        src="/logo.png"
                        alt="WCWA NGO Logo"
                        fill
                        sizes="64px"
                        className="object-contain p-2"
                      />
                    </div>

                    <div>
                      <h2 className="text-xl font-black">
                        WCWA
                      </h2>

                      <p className="text-xs font-medium text-purple-100">
                        Women Children Welfare
                        Association
                      </p>
                    </div>
                  </div>
                </div>

                {/* Nav Links */}
                <div className="flex flex-col p-5">
                  {navLinks.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-2xl px-5 py-4 text-base font-semibold text-purple-100 transition duration-300 hover:bg-white/10 hover:text-white"
                    >
                      {item.name}
                    </Link>
                  ))}

                  {/* CTA */}
                  <Link
                    href="/donate"
                    onClick={() => setOpen(false)}
                    className="mt-8 block text-center rounded-full bg-gradient-to-r from-[#A81D8D] to-[#8B1775] px-6 py-4 font-semibold text-white shadow-lg transition duration-300 hover:scale-[1.02]"
                  >
                    Support Our Mission
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </Container>
    </header>
  );
}