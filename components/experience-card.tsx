type ExperienceCardProps = {
  company: string;
  role: string;
  period: string;
  project: string;
  summary: string;
  stack: string[];
  bullets: string[];
};

export function ExperienceCard({
  company,
  role,
  period,
  project,
  summary,
  stack,
  bullets,
}: ExperienceCardProps) {
  return (
    <article
      className="reveal grid gap-4 rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]"
      data-reveal
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-[0.35rem] text-[0.84rem] font-bold tracking-[0.04em] text-[var(--accent-deep)]">
            {company}
          </p>
          <h3 className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.05em]">
            {role}
          </h3>
        </div>
        <span className="whitespace-nowrap leading-7 text-[var(--muted)]">
          {period}
        </span>
      </div>
      <p className="m-0 text-[0.84rem] font-bold tracking-[0.04em] text-[var(--accent-deep)]">
        Project: {project}
      </p>
      <p className="m-0 leading-7 text-[var(--muted)]">{summary}</p>
      <ul className="m-0 grid gap-[0.65rem] pl-[1.1rem] leading-7 text-[var(--muted)]">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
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
    </article>
  );
}
