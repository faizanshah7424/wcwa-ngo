"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

type Program = {
  _id: string;
  title: string;
  category: string;
  description: string;
  active?: boolean;
};

export default function ProgramsAdmin() {
  const [data, setData] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { client } = await import("@/sanity/lib/client");
        const query = `*[_type == "program"] | order(_createdAt desc)`;
        const programs = await client.fetch(query);
        setData(programs || []);
      } catch (error) {
        console.error("Error fetching programs in admin:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-6 md:p-10 rounded-3xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-bold">Programs Directory</h1>
          <p className="text-slate-400 mt-2">View active NGO programs and services</p>
        </div>
        <Link
          href="/studio"
          className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-purple-700"
        >
          Manage in Sanity Studio
          <ExternalLink className="h-4 w-4" />
        </Link>
      </div>

      {/* Main List */}
      {loading ? (
        <p className="text-slate-400">Loading programs...</p>
      ) : data.length === 0 ? (
        <div className="p-10 text-center text-slate-400 bg-white/5 rounded-2xl border border-white/10">
          No programs found. Manage them in Sanity Studio.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((p) => (
            <div
              key={p._id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-purple-500/30 hover:bg-white/10"
            >
              <div>
                <div className="flex justify-between items-start gap-4">
                  <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs font-semibold uppercase tracking-wider">
                    {p.category}
                  </span>
                  <span className={`h-2 w-2 rounded-full ${p.active !== false ? "bg-green-500" : "bg-red-500"}`} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-slate-400 text-sm line-clamp-4">{p.description}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-xs text-slate-500">
                <span>Status: {p.active !== false ? "Active" : "Inactive"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
