import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/globals/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import ScrollToTop from "@/components/ui/ScrollToTop";
import LanguageDocument from "@/components/ui/LanguageDocument";

export const metadata: Metadata = {
  title: "Full-Stack Engineer · React/Next.js · AWS · AI",
  description: "Kevin López González — Full-Stack Engineer focused on React, Next.js, AWS, and AI.",
  openGraph: {
    title: "Full-Stack Engineer · React/Next.js · AWS · AI",
    description: "Kevin López González — Full-Stack Engineer focused on React, Next.js, AWS, and AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack Engineer · React/Next.js · AWS · AI",
    description: "Kevin López González — Full-Stack Engineer focused on React, Next.js, AWS, and AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen relative">
        <LanguageProvider>
          <LanguageDocument />
          <Navbar />
          {children}
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
