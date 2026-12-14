import Link from "next/link";

type ProjectCardProps = {
  slug: string;
  name: string;
  tag: string;
  headline: string;
  year: string;
  stack: string[];
};

export function ProjectCard({
  slug,
  name,
  tag,
  headline,
  year,
  stack,
}: ProjectCardProps) {
  return (
    <article
      className="reveal grid gap-4 rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]"
      data-reveal
    >
      <div className="flex items-center justify-between gap-4 text-[0.84rem] font-bold tracking-[0.04em] text-[var(--accent-deep)]">
        <span>{tag}</span>
        <span>{year}</span>
      </div>
      <h3 className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.05em]">
        {name}
      </h3>
      <p className="m-0 leading-7 text-[var(--muted)]">{headline}</p>
      <div className="flex flex-wrap gap-3">
        {stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.58)] px-[0.85rem] py-[0.6rem] text-[0.9rem] text-[var(--ink)]"
          >
            {item}
          </span>
        ))}
      </div>
      <Link
        className="inline-flex w-fit pt-1 text-[0.84rem] font-bold tracking-[0.04em] text-[var(--accent-deep)] hover:underline focus-visible:underline"
        href={`/me/projects/${slug}`}
      >
        View case study
      </Link>
    </article>
  );
}
