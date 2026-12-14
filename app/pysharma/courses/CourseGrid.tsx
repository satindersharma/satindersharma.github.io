"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import coursesJson from '@/assets/data/courses.json';

type Course = {
  slug: string;
  name: string;
  image?: string | null;
  price: number;
  discount_price: number;
  duration: string;
  description?: string | null;
  html_text?: string | null;
  show_order?: number;
  is_new?: boolean;
  is_active?: boolean;
};

const courses:Course[] = coursesJson.data;

export default function CourseGrid() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return courses
      .filter((c) => c.is_active !== false)
      .filter((c) =>{
      if (!query) return true;

      if (query === "new") return c.is_new === true;

      return (
        c.name.toLowerCase().includes(query) ||
        c.slug.toLowerCase().includes(query)
      );
    })
      .sort((a, b) => (a.show_order ?? 0) - (b.show_order ?? 0));
  }, [ q]);

  return (
    <div>
      <div className="mb-5">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search courses..."
          className="w-full border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
        />
      </div>

      <div className="grid md:grid-cols-4 gap-5">
        {filtered.map((c) => 
            <div
              key={c.slug}
              className="rounded-2xl border p-4 bg-white border border-slate-200 overflow-hidden shadow-sm transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)]"
            >
              <Link
                    href={`/pysharma/courses/${c.slug}`}
                    className=""
                  >

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-lg">{c.name}</h2>
                    <p className="text-sm text-slate-600 mt-1">{c.duration}</p>
                  </div>
                {c.is_new && (
                  <div className="text-xs font-semibold px-2 py-1 rounded-full">
                    New
                  </div>
                )}
                </div>

                <div className="mt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold">₹{c.discount_price}</span>
                    {c.discount_price !== c.price && (
                      <span className="text-sm text-slate-500 line-through">
                        ₹{c.price}
                      </span>
                    )}
                  </div>
                </div>

                {c.description && (
                  <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                    {c.description}
                  </p>
                )}

                  </Link>
            </div>
        )}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 text-center text-slate-600">No courses found.</div>
      )}
    </div>
  );
}
