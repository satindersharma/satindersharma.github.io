"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import instructorsJson from '@/assets/data/instructors.json';

type Instructor = {
  slug: string;
  name: string;
  image?: string | null;
  description?: string | null;
  show_order?: number;
  is_active?: boolean;
  html_text?: string | null;
};

const instructors:Instructor[] = instructorsJson.data;

export default function InstructorGrid() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return instructors
      .filter((i) => i.is_active !== false)
      .filter((i) =>
        query ? i.name.toLowerCase().includes(query) || i.slug.toLowerCase().includes(query) : true
      )
      .sort((a, b) => (a.show_order ?? 0) - (b.show_order ?? 0));
  }, [ q]);

  return (
    <div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search instructors..."
        className="w-full border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
        {filtered.map((i) => (
          <div
            key={i.slug}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
          >
            <div className="h-40 bg-slate-50 relative ">
              {i.image ? (
                <Image
                  src={String(i.image)}
                  alt={i.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover object-center my-auto text-center"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-slate-400">
                  No image
                </div>
              )}
            </div>

            <div className="p-4">
              <h2 className="font-semibold text-lg">{i.name}</h2>
              {i.description && (
                <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                  {i.description}
                </p>
              )}

              <div className="mt-4">
                <Link
                  href={`${i.slug}`}
                  className="inline-flex items-center font-medium rounded-xl px-3 py-2 shadow-sm transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)] hover:text-[var(--accent-deep)]"
                >
                  View batches
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 text-center text-slate-600">No instructors found.</div>
      )}
    </div>
  );
}
