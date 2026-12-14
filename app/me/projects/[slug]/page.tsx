import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.name} | Satinder Sharma`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="grid gap-8 mx-auto w-[calc(100%_-_1.5rem)]">
      <section
        className="reveal is-visible rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[clamp(1.5rem,4vw,2.6rem)] shadow-[var(--shadow)] backdrop-blur-[18px]"
        data-reveal
      >
        <p className="mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
          {project.tag}
        </p>
        <h1 className="m-0 max-w-[13ch] font-[Georgia,'Times_New_Roman',serif] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.05em]">
          {project.name}
        </h1>
        <p className="mb-0 mt-4 max-w-[66ch] leading-7 text-[var(--muted)]">
          {project.headline}
        </p>
      </section>

      <section className="grid gap-4 min-[1041px]:grid-cols-2">
        <article
          className="reveal rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]"
          data-reveal
        >
          <p className="mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
            Overview
          </p>
          <h2 className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.05em]">
            Project context
          </h2>
          <p className="mb-0 mt-4 leading-7 text-[var(--muted)]">
            {project.summary}
          </p>
        </article>

        <article
          className="reveal rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]"
          data-reveal
        >
          <p className="mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
            Stack
          </p>
          <div className="flex flex-wrap gap-3">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.58)] px-[0.85rem] py-[0.6rem] text-[0.9rem] text-[var(--ink)]"
              >
                {item}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4">
        <article
          className="reveal rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]"
          data-reveal
        >
          <p className="mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
            Outcomes
          </p>
          <h2 className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.05em]">
            Key contributions
          </h2>
          <ul className="m-0 mt-4 grid gap-[0.65rem] pl-[1.1rem] leading-7 text-[var(--muted)]">
            {project.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section
        className="reveal flex flex-col items-start justify-between gap-4 rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px] lg:flex-row lg:items-center"
        data-reveal
      >
        <div>
          <p className="mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
            More work
          </p>
          <h2 className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.05em]">
            Continue through the broader project archive.
          </h2>
        </div>
        <Link
          className="inline-flex min-h-[3.35rem] items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent)_0%,var(--accent-deep)_100%)] px-5 text-[var(--surface-strong)] shadow-[0_18px_40px_rgba(143,61,29,0.26)] transition duration-[180ms] ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5"
          href="/me/projects"
        >
          Back to projects
        </Link>
      </section>
    </div>
  );
}
