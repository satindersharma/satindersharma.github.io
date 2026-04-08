import type { Metadata } from "next";
import { RevealInit } from "@/components/reveal-init";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Satinder Sharma | Portfolio",
  description:
    "Multi-page portfolio for Satinder Sharma featuring full stack product work across React, Next.js, Node.js, Python, Django, and blockchain-related systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="smooth">
      <body className="relative min-h-screen min-w-80 bg-[radial-gradient(circle_at_top_left,rgba(199,109,52,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(52,90,111,0.15),transparent_24%),linear-gradient(180deg,var(--canvas)_0%,#f6f2ea_50%,#f9f7f3_100%)] font-['Segoe_UI','Trebuchet_MS',sans-serif] text-[var(--ink)]">
        <RevealInit />
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_10%_12%,rgba(255,255,255,0.4),transparent_18%),radial-gradient(circle_at_90%_4%,rgba(199,109,52,0.08),transparent_16%)] opacity-90" />
        <SiteHeader />
        <main className="mx-auto w-[min(1180px,calc(100%_-_1.5rem))] px-0 pb-16 pt-4 max-md:w-[min(100%_-_1rem,1180px)]">
          {children}
        </main>
      </body>
    </html>
  );
}
