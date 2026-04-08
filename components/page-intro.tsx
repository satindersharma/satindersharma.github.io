type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section
      className="reveal is-visible rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[clamp(1.5rem,4vw,2.6rem)] shadow-[var(--shadow)] backdrop-blur-[18px]"
      data-reveal
    >
      <p className="mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
        {eyebrow}
      </p>
      <h1 className="m-0 max-w-[13ch] font-[Georgia,'Times_New_Roman',serif] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.05em]">
        {title}
      </h1>
      <p className="mb-0 mt-4 max-w-[66ch] leading-7 text-[var(--muted)]">
        {description}
      </p>
    </section>
  );
}
