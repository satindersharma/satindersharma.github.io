type SkillColumnsProps = {
  groups: Record<string, string[]>;
};

export function SkillColumns({ groups }: SkillColumnsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 max-[1040px]:grid-cols-1">
      {Object.entries(groups).map(([key, values]) => (
        <section
          key={key}
          className="reveal grid gap-4 rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]"
          data-reveal
        >
          <div className="flex items-center justify-between gap-4">
            <p className="m-0 font-bold capitalize text-[var(--ink)]">{key}</p>
            <span className="text-[0.84rem] font-bold tracking-[0.04em] text-[var(--accent-deep)]">
              {values.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            {values.map((value) => (
              <span
                key={value}
                className="rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.58)] px-[0.85rem] py-[0.6rem] text-[0.9rem] text-[var(--ink)]"
              >
                {value}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
