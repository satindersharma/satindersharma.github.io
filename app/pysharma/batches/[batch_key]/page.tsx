import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import batchesJson from "@/assets/data/batches.json";
import instructorsJson from "@/assets/data/courses.json";
import coursesJson from "@/assets/data/instructors.json";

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

type Course = { slug: string; name: string };
type Instructor = {
  slug: string;
  name: string;
  image?: string | null;
  description?: string | null;
};


export async function generateStaticParams() {

  return batchesJson.data
    .map((item) => ({ batch_key: item.batch_key }));
}

export default async function BatchDetailPage({
  params,
}: {
  params: Promise<{ batch_key: string }>;
}) {
  const { batch_key: rawBatchKey  } = await params;
  console.log('rawBatchKey', rawBatchKey)
  // Decode %7C -> |
  const batchKey = decodeURIComponent(rawBatchKey);
  const batch: Batch | undefined = (batchesJson?.data ?? []).find(
    (b: Batch) => b.batch_key === batchKey
  );
  console.log('batch', batch)
  if (!batch || batch.is_active === false) notFound();

  const course: Course | undefined = (coursesJson?.data ?? []).find(
    (c: Course) => c.slug === batch.course_slug,
  );

  const instructor: Instructor | undefined = (instructorsJson?.data ?? []).find(
    (i: Instructor) => i.slug === batch.insturctor,
  );

  return (
    <div className="mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Link
          href="/pysharma/batches"
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          ← Back to batches
        </Link>

        <div className="text-sm text-slate-600">
          {batch.time_slot_name} • {batch.start_date}
        </div>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold mt-4">{batch.name}</h1>

      <div className="mt-6 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-500">Course</div>
                <div className="font-semibold mt-1">
                  {course?.name ?? batch.course_slug}
                </div>
                <div className="mt-2">
                  <Link
                    href={`/pysharma/courses/${batch.course_slug}`}
                    className="text-muted hover:text-[var(--accent-deep)] text-sm"
                  >
                    View course →
                  </Link>
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500">Instructor</div>
                <div className="font-semibold mt-1">
                  {instructor?.name ?? batch.insturctor}
                </div>
                <div className="mt-2">
                  <Link
                    href={`/pysharma/instructors/${batch.insturctor}`}
                    className="text-slate-600 hover:text-[var(--accent-deep)] text-sm"
                  >
                    View instructor →
                  </Link>
                </div>
              </div>
            </div>

            {batch.description && (
              <div className="mt-4">
                <div className="text-xs text-slate-500">Description</div>
                <p className="text-slate-700 mt-2 whitespace-pre-line">
                  {batch.description}
                </p>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="relative h-56 bg-slate-50">
              {batch.image ? (
                <Image
                  src={String(batch.image)}
                  alt={batch.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-slate-400">
                  No batch image
                </div>
              )}
            </div>

            <div className="p-5">
              <div className="text-sm text-slate-600">
                Time slot:{" "}
                <span className="font-semibold text-slate-900">
                  {batch.time_slot_name}
                </span>
              </div>
              <div className="text-sm text-slate-600 mt-1">
                Start date:{" "}
                <span className="font-semibold text-slate-900">
                  {batch.start_date}
                </span>
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-xl px-4 py-2 font-medium shadow-sm group-hover:block cursor-pointer transition duration-[180ms] ease-out hover:-translate-y-px hover:bg-[var(--accent-soft)]  hover:text-[var(--accent-deep)]"
              >
                Enroll
              </button>

              <div className="mt-3 text-xs text-slate-500">
                (Wire this button to your real enroll/checkout flow.)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
