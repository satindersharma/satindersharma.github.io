import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import batchesJson from '@/assets/data/batches.json';
import instructorsJson from '@/assets/data/instructors.json';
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
  syllabus?: string | null;
  show_order?: number;
  is_new?: boolean;
  is_active?: boolean;
};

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

type Instructor = {
  slug: string;
  name: string;
  image?: string | null;
  description?: string | null;
};

export async function generateStaticParams() {

  return coursesJson.data
    .map((item) => ({ slug: item.slug }));
}


export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const {slug} = await params;


  const course: Course | undefined = (coursesJson?.data ?? []).find(
    (c: Course) => c.slug === slug
  );

  if (!course || course.is_active === false) notFound();

  const batches: Batch[] = (batchesJson?.data ?? []).filter(
    (b: Batch) => b.course_slug === slug && b.is_active !== false
  );

  const instructorMap = new Map(
    ((instructorsJson?.data ?? []) as Instructor[]).map((i) => [i.slug, i])
  );

  batches.sort((a, b) => (a.show_order ?? 0) - (b.show_order ?? 0));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <Link
              href="/pysharma/courses"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              ← Back to courses
            </Link>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold mt-3">{course.name}</h1>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold">₹{course.discount_price}</span>
            {course.discount_price !== course.price && (
              <span className="text-sm text-slate-500 line-through">₹{course.price}</span>
            )}
            <span className="text-sm text-slate-600 ml-2">• {course.duration}</span>
          </div>

          {course.is_new && (
            <div className="mt-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold shadow-md bg-[var(--accent-soft)]">
              New
            </div>
          )}

          {course.description && (
            <p className="text-slate-700 mt-4">{course.description}</p>
          )}

          {course.syllabus && (
            <div className="mt-6">
              <h2 className="font-semibold">Syllabus</h2>
              <p className="text-slate-700 mt-2 whitespace-pre-line">{course.syllabus}</p>
            </div>
          )}

          {course.html_text && (
            <div
              className="mt-6 prose prose-slate"
              dangerouslySetInnerHTML={{ __html: course.html_text }}
            />
          )}
        </div>

        <div className="w-full md:w-96">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="relative h-64 bg-slate-50">
              {course.image ? (
                <Image
                  src={String(course.image)}
                  alt={course.name}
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
              <div className="text-sm text-slate-600">
                {batches.length} batch{batches.length === 1 ? "" : "es"} available
              </div>
              <Link
                href={`/pysharma/batches`}
                className="mt-3 inline-flex w-full justify-center rounded-xl px-4 py-2 font-medium shadow-sm transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)]  hover:text-[var(--accent-deep)]"
              >
                View all batches
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold">Available Batches</h2>

        {batches.length === 0 ? (
          <p className="text-slate-600 mt-3">No batches found for this course.</p>
        ) : (
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {batches.map((b) => {
              const instructor = instructorMap.get(b.insturctor);
              return (
                <div
                  key={b.batch_key}
                  className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
                >
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{b.name}</h3>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-600">
                        {b.time_slot_name}
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        {b.start_date}
                      </span>
                    </div>

                    <div className="mt-3 text-sm text-slate-700 space-y-1">
                      <div>
                        <span className="text-slate-500">Instructor:</span>{" "}
                        {instructor?.name ?? b.insturctor}
                      </div>
                      {b.description && (
                        <p className="text-slate-600 line-clamp-2 mt-2">{b.description}</p>
                      )}
                    </div>

                    <div className="mt-4">
                      <Link
                        href={`/pysharma/batches/${encodeURIComponent(b.batch_key)}`}
                        className="inline-flex w-full justify-center rounded-xl px-4 py-2 font-medium shadow-sm transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)]  hover:text-[var(--accent-deep)]"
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
