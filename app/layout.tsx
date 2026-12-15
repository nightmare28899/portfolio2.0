import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/globals/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import ScrollToTop from "@/components/ui/ScrollToTop";
import LanguageDocument from "@/components/ui/LanguageDocument";

export const metadata: Metadata = {
  title: "Kevin López González · Product Owner & Full-Stack Engineer",
  description: "Kevin López González — Product Owner and Full-Stack Engineer leading digital products, development teams, and production software.",
  openGraph: {
    title: "Kevin López González · Product Owner & Full-Stack Engineer",
    description: "Kevin López González — Product Owner and Full-Stack Engineer leading digital products, development teams, and production software.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin López González · Product Owner & Full-Stack Engineer",
    description: "Kevin López González — Product Owner and Full-Stack Engineer leading digital products, development teams, and production software.",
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
