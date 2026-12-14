import type { Metadata } from "next";
import "@/assets/styles/globals.css";

export const metadata: Metadata = {
  title: "Pysharma Computer Center",
  description:
    "Pysharma computer center for HTML, CSS, JS, Python, React, Next.js. Learn Computer basic and advance.",
};

export default function PysharamLayout({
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
