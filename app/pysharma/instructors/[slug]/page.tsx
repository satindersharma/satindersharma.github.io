import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import batchesJson from '@/assets/data/batches.json';
import instructorsJson from '@/assets/data/instructors.json';
import coursesJson from '@/assets/data/courses.json';

type Instructor = {
  slug: string;
  name: string;
  image?: string | null;
  description?: string | null;
  html_text?: string | null;
  show_order?: number;
  is_active?: boolean;
};

type Batch = {
  batch_key: string;
  name: string;
  image?: string | null;
  course_slug: string;
  insturctor: string;
  start_date: string;
  time_slot_name: string;
  description?: string | null;
  show_order?: number;
  is_active?: boolean;
};

type Course = {
  slug: string;
  name: string;
};
export async function generateStaticParams() {

  return  instructorsJson.data
    .map((item) => ({ slug: item.slug }));
}

export default async function InstructorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const {slug} = await params;
  console.log('slug', slug)

  const instructor: Instructor | undefined = (instructorsJson?.data ?? []).find(
    (i: Instructor) => i.slug === slug
  );

  if (!instructor || instructor.is_active === false) notFound();

  const courseMap = new Map(
    ((coursesJson?.data ?? []) as Course[]).map((c) => [c.slug, c])
  );

  const batches: Batch[] = (batchesJson?.data ?? []).filter(
    (b: Batch) => b.insturctor === slug && b.is_active !== false
  );

  batches.sort((a, b) => (a.show_order ?? 0) - (b.show_order ?? 0));

  return (
    <div className="mx-auto px-4 py-8">
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div className="max-w-2xl">
          <Link
            href="/pysharma/instructors"
            className="text-sm text-slate-600 hover:text-[var(--accent-deep)]"
          >
            ← Back to instructors
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold mt-3">{instructor.name}</h1>

          {instructor.description && (
            <p className="text-slate-700 mt-4">{instructor.description}</p>
          )}

          {instructor.html_text && (
            <div
              className="mt-6 prose prose-slate"
              dangerouslySetInnerHTML={{ __html: instructor.html_text }}
            />
          )}

          <div className="mt-6 text-sm text-slate-600">
            {batches.length} batch{batches.length === 1 ? "" : "es"} scheduled
          </div>
        </div>

        <div className="w-full md:w-96">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="relative h-64 bg-slate-50">
              {instructor.image ? (
                <Image
                  src={String(instructor.image)}
                  alt={instructor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-slate-400">
                  No image
                </div>
              )}
            </div>

            <div className="p-4">
              <Link
                href="/pysharma/batches"
                className="inline-flex w-full justify-center rounded-xl px-4 py-2 font-medium shadow-sm transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)]  hover:text-[var(--accent-deep)]"
              >
                View all batches
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold">Batches by {instructor.name}</h2>

        {batches.length === 0 ? (
          <p className="text-slate-600 mt-3">No batches found for this instructor.</p>
        ) : (
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {batches.map((b) => {
              const course = courseMap.get(b.course_slug);
              return (
                <div
                  key={b.batch_key}
                  className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
                >
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{b.name}</h3>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-600">{b.time_slot_name}</span>
                      <span className="text-sm font-semibold text-slate-900">
                        {b.start_date}
                      </span>
                    </div>

                    <div className="mt-3 text-sm text-slate-700">
                      <span className="text-slate-500">Course:</span> {course?.name ?? b.course_slug}
                    </div>

                    {b.description && (
                      <p className="text-sm text-slate-600 mt-2 line-clamp-2">{b.description}</p>
                    )}

                    <div className="mt-4">
                      <Link
                        href={`/pysharma/batches/${encodeURIComponent(b.batch_key)}`}
                        className="inline-flex w-full justify-center rounded-xl px-4 py-2 font-medium text-slate-600 shadow-sm transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)] hover:text-[var(--accent-deep)]"
                      >
                        View batch
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
