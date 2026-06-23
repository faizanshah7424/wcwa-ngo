import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/src/components/layout/navbar";
import Footer from "@/src/components/layout/footer";

export const metadata: Metadata = {
  title: "WCWA NGO",
  description: "Women Children Welfare Association",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased bg-white"
      >
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}