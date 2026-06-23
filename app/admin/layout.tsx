/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAdmin = typeof window !== "undefined" ? localStorage.getItem("wcwa_admin") : null;
  const authorized = mounted && (isAdmin === "true" || pathname === "/admin/login");

  useEffect(() => {
    if (mounted && !isAdmin && pathname !== "/admin/login") {
      router.push("/admin/login");
    }
  }, [mounted, isAdmin, pathname, router]);

  // If checking authentication for a protected admin route, show a loader
  if (!authorized && pathname !== "/admin/login") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-slate-500 font-medium">
        Verifying admin session...
      </div>
    );
  }

  // The login page renders full screen without the dashboard wrapper
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg border-r">
        <div className="p-6 border-b">
          <h1 className="text-xl font-black text-purple-700">
            WCWA Admin
          </h1>
        </div>

        <nav className="p-4 space-y-2">
          <Link
            href="/admin"
            className="block p-2 font-semibold text-slate-700 hover:text-purple-700 transition"
          >
            Dashboard
          </Link>

          <Link
            href="/admin/volunteers"
            className="block p-2 font-semibold text-slate-700 hover:text-purple-700 transition"
          >
            Volunteers
          </Link>

          <Link
            href="/admin/programs"
            className="block p-2 font-semibold text-slate-700 hover:text-purple-700 transition"
          >
            Programs
          </Link>

          <button
            onClick={() => {
              localStorage.removeItem("wcwa_admin");
              router.push("/admin/login");
            }}
            className="mt-6 text-red-600 font-semibold hover:text-red-700 transition w-full text-left p-2"
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}