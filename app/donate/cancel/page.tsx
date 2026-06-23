import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Container from "@/src/components/common/container";

export default function Cancel() {
  return (
    <main className="bg-[#FCFAFB] min-h-screen flex items-center justify-center py-20">
      <Container>
        <div className="mx-auto max-w-lg rounded-[40px] border border-[#A81D8D]/10 bg-white p-10 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute left-0 top-0 h-1.5 w-full bg-red-500" />
          
          {/* Icon */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-600">
            <AlertCircle className="h-10 w-10" />
          </div>

          <h1 className="mt-8 text-3xl font-black text-slate-900 leading-tight">
            Donation Cancelled
          </h1>

          <p className="mt-4 text-slate-600 leading-relaxed text-base">
            The payment process was cancelled, and no charges were made. If you experienced any issues or have questions, please reach out to us.
          </p>

          <div className="mt-10 flex flex-col gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8B1775] px-6 py-4 font-bold text-white transition hover:scale-[1.02]"
            >
              Try Depositing Again
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A81D8D]/20 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:bg-[#A81D8D]/5"
            >
              <ArrowLeft className="h-5 w-5" />
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}