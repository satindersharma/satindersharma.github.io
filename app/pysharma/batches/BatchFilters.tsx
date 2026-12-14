"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import batchesJson from '@/assets/data/batches.json';
import coursesJson from '@/assets/data/courses.json';
import instructorsJson from '@/assets/data/instructors.json';


type Batch = {
  batch_key: string;
  name: string;
  image?: string | null;
  course_slug: string;
  insturctor: string; // misspelled in your model/json
  start_date: string;
  time_slot_name: string;
  description?: string | null;
  show_order?: number;
  is_new?: boolean;
  is_active?: boolean;
};

type Course = { slug: string; name: string };
type Instructor = { slug: string; name: string };

const batches: Batch[] = batchesJson.data;
const courses = coursesJson.data;
const instructors = instructorsJson.data;
const courseMap: Map<string, string>  = new Map(courses.map((c:Course) => [c.slug, c.name]))
const instructorMap: Map<string, string>  = new Map(instructors.map((i:Instructor) => [i.slug, i.name]))
  
export default function BatchFilters() {


  const [course, setCourse] = useState<string>("all");
  const [instructor, setInstructor] = useState<string>("all");
  const [slot, setSlot] = useState<string>("all");
  const [q, setQ] = useState<string>("");


  

  const slots = useMemo(() => {
    const set = new Set(batches.map((b) => b.time_slot_name));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return batches
      .filter((b) => b.is_active !== false)
      .filter((b) => (course === "all" ? true : b.course_slug === course))
      .filter((b) => (instructor === "all" ? true : b.insturctor === instructor))
      .filter((b) => (slot === "all" ? true : b.time_slot_name === slot))
      .filter((b) => (query ? b.name.toLowerCase().includes(query) : true))
      .sort((a, b) => (a.show_order ?? 0) - (b.show_order ?? 0));
  }, [course, instructor, slot, q]);
  
  return (
    <div>
      <div className="grid md:grid-cols-4 gap-3">
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="border border-slate-200 rounded-xl px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
        >
          <option value="all">All courses</option>
          {courses.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={instructor}
          onChange={(e) => setInstructor(e.target.value)}
          className="border border-slate-200 rounded-xl px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
        >
          <option value="all">All instructors</option>
          {instructors.map((i) => (
            <option key={i.slug} value={i.slug}>
              {i.name}
            </option>
          ))}
        </select>

        <select
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
          className="border border-slate-200 rounded-xl px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
        >
          <option value="all">All time slots</option>
          {slots.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search batch name..."
          className="border border-slate-200 rounded-xl px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
        />
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((b, index) => {
          const courseName = courseMap.get(b.course_slug) ?? b.course_slug;
          const instructorName = instructorMap.get(b.insturctor) ?? b.insturctor;
          console.log('ii', instructorMap.get(b.insturctor))
          
          return (
            <div
              key={b.batch_key}
              className="batch-card rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)]"
              style={{
          animationDelay: `${index * 100}ms`,
        }}
            >
              <Link
                    href={`${b.batch_key}`}
                    className=""
                  >
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-lg">{b.name}</h2>
                    <p className="text-sm text-slate-600 mt-1">{courseName}</p>
                  </div>

                  <div className="text-right">
                    <div className="font-semibold">{b.start_date}</div>
                  </div>
                </div>

                <div className="mt-3 text-sm text-slate-700 space-y-1">
                  <div>
                    <span className="text-slate-500">Instructor:</span> {instructorName}
                  </div>
                  <div>
                    <span className="text-slate-500">Time slot:</span> {b.time_slot_name}
                  </div>
                </div>

                {b.description && (
                  <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                    {b.description}
                  </p>
                )}

              </div>
                  </Link>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 text-center text-slate-600">
          No batches match your filters.
        </div>
      )}
    </div>
  );
}
