"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Heart, Landmark, ArrowRight, ShieldCheck, HeartHandshake } from "lucide-react";
import Container from "@/src/components/common/container";
import FadeUp from "@/src/components/common/fade-up";

const presetAmounts = [10, 25, 50, 100, 250, 500];

const impactMessages: Record<number, string> = {
  10: "Provides books and learning supplies for 1 child for a month.",
  25: "Provides basic health checkups and nutrition packs for a child.",
  50: "Supports a woman with vocational training and sewing materials.",
  100: "Enrolls out-of-school children into non-formal education programs.",
  250: "Provides emergency relief kits (food and shelter) for a family.",
  500: "Supports micro-grants for women to start local small businesses.",
};

export default function DonatePage() {
  const [amount, setAmount] = useState<number | "">(50);
  const [loading, setLoading] = useState(false);

  const handleDonate = async () => {
    const finalAmount = Number(amount);
    if (!finalAmount || finalAmount < 1) {
      toast.error("Please enter a valid donation amount ($1 or more).");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: finalAmount }),
      });

      const data = await res.json();

      if (res.ok && data.url) {
        window.location.href = data.url;
      } else {
        const errorMsg = data.error || "Stripe configuration is missing or invalid. Please try again later.";
        toast.error(errorMsg);
      }
    } catch (error) {
      console.error("Donation Error:", error);
      toast.error("An unexpected network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const selectedAmountNum = typeof amount === "number" ? amount : 0;
  const currentImpactText = impactMessages[selectedAmountNum] || "Every dollar directly funds community welfare programs across Pakistan.";

  return (
    <main className="bg-[#FCFAFB] min-h-screen">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#1A1A1F] py-28 text-white lg:py-36">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#F4B7EA] backdrop-blur-md">
              Donate to WCWA
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-7xl">
              Support Our <br />
              <span className="bg-gradient-to-r from-[#F4B7EA] via-[#D946EF] to-white bg-clip-text text-transparent">
                Welfare Mission
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              Your contribution enables us to provide education, healthcare, vocational training, and emergency relief to vulnerable women and children in Pakistan.
            </p>
          </div>
        </Container>
      </section>

      {/* Donation Form and Info */}
      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
            
            {/* Donation Card */}
            <FadeUp>
              <div className="rounded-[40px] border border-[#A81D8D]/10 bg-white p-8 md:p-12 shadow-2xl relative">
                
                {/* Glow bar */}
                <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#A81D8D] to-[#7D1469] rounded-t-[40px]" />

                <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
                  Choose Donation Amount
                  <Heart className="h-7 w-7 text-[#8B1775] fill-[#8B1775]" />
                </h2>

                <p className="mt-2 text-slate-500">
                  Select a preset amount or enter a custom sum.
                </p>

                {/* Preset Options Grid */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {presetAmounts.map((preset) => {
                    const isSelected = amount === preset;
                    return (
                      <button
                        key={preset}
                        onClick={() => setAmount(preset)}
                        className={`rounded-2xl py-4 text-xl font-bold transition duration-300 border ${
                          isSelected
                            ? "bg-[#8B1775] border-[#8B1775] text-white shadow-lg shadow-[#8B1775]/25"
                            : "bg-white border-[#A81D8D]/15 text-[#8B1775] hover:bg-[#A81D8D]/5"
                        }`}
                      >
                        ${preset}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Amount Input */}
                <div className="mt-6">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Or Enter Custom Amount ($)
                  </label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">
                      $
                    </span>
                    <input
                      type="number"
                      placeholder="Other Amount"
                      value={amount}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAmount(val === "" ? "" : Number(val));
                      }}
                      className="w-full rounded-2xl border border-[#A81D8D]/15 bg-[#FCFAFB] py-4 pl-10 pr-5 text-xl font-bold outline-none transition focus:border-[#8B1775] focus:bg-[#A81D8D]/5"
                    />
                  </div>
                </div>

                {/* Dynamic Impact Statement */}
                <div className="mt-8 rounded-3xl bg-[#A81D8D]/5 p-6 border border-[#A81D8D]/10">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#8B1775] flex items-center gap-2">
                    <HeartHandshake className="h-5 w-5" /> Your Impact:
                  </h4>
                  <p className="mt-2 text-slate-700 font-medium text-lg leading-relaxed">
                    {currentImpactText}
                  </p>
                </div>

                {/* CTA Submit */}
                <button
                  onClick={handleDonate}
                  disabled={loading}
                  className="mt-8 group w-full flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#A81D8D] to-[#8B1775] py-5 font-bold text-white text-lg shadow-xl transition duration-300 hover:scale-[1.02] disabled:opacity-60"
                >
                  {loading ? "Processing..." : "Proceed to Secure Payment"}
                  <ArrowRight className="h-5 w-5 transition duration-300 group-hover:translate-x-1" />
                </button>

                {/* Security Badge */}
                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
                  <ShieldCheck className="h-5 w-5 text-green-600" />
                  <span>Secured by Stripe SSL Encryption.</span>
                </div>
              </div>
            </FadeUp>

            {/* Support Info Sidebar */}
            <FadeUp>
              <div className="space-y-8">
                <div className="rounded-[36px] bg-white border border-[#A81D8D]/10 p-8 shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                    <Landmark className="h-7 w-7 text-[#A81D8D]" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-slate-900">Direct Bank Transfer</h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    If you prefer to make a direct bank deposit or wire transfer, please use the details below:
                  </p>
                  <div className="mt-5 space-y-3 rounded-2xl bg-[#F8F6F7] p-5 text-sm font-medium text-slate-700">
                    <p><span className="text-slate-400 block uppercase tracking-wider text-xs">Bank Name</span>U Microfinance bank limited </p>
                    <p><span className="text-slate-400 block uppercase tracking-wider text-xs">Account Title</span> Women Children Welfare Association</p>
                    <p><span className="text-slate-400 block uppercase tracking-wider text-xs">Account Number</span> 00039130106</p>
                    <p><span className="text-slate-400 block uppercase tracking-wider text-xs">IBAN</span> PK93UMBL0205800039130106</p>
                  </div>
                </div> 

                <div className="rounded-[36px] bg-[#1A1A1F] text-white p-8 shadow-xl relative overflow-hidden">
                  <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[#A81D8D]/10 blur-[60px]" />
                  <h3 className="text-2xl font-bold relative z-10">Our Transparency</h3>
                  <p className="mt-4 leading-7 text-slate-300 relative z-10">
                    As a verified non-profit organization (NPO), WCWA ensures all donations are fully auditable. Annual reports and program allocation breakdowns are regularly made available to our stakeholders.
                  </p>
                </div>
              </div>
            </FadeUp>

          </div>
        </Container>
      </section>
    </main>
  );
}
