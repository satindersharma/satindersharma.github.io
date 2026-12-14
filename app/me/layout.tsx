import type { Metadata } from "next";
import "@/assets/styles/globals.css";

export const metadata: Metadata = {
  title: "Satinder Sharma | Portfolio",
  description:
    "Multi-page portfolio for Satinder Sharma featuring full stack product work across React, Next.js, Node.js, Python, Django, and blockchain-related systems.",
};

export default function MeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}