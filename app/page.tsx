import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { RotatingRole } from "@/components/rotating-role";
import {
  projects,
  roles,
  siteConfig,
  stats,
  strengths,
} from "@/lib/portfolio";

const featuredProjects = projects.slice(0, 3);
const shellClass = "grid gap-8";
const cardClass =
  "rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow)] backdrop-blur-[18px]";
const eyebrowClass =
  "mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]";
const headingClass =
  "m-0 font-[Georgia,'Times_New_Roman',serif] tracking-[-0.05em]";
const copyClass = "leading-7 text-[var(--muted)]";
const primaryButtonClass =
  "inline-flex min-h-[3.35rem] items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent)_0%,var(--accent-deep)_100%)] px-5 text-[var(--surface-strong)] shadow-[0_18px_40px_rgba(143,61,29,0.26)] transition duration-[180ms] ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5";
const secondaryButtonClass =
  "inline-flex min-h-[3.35rem] items-center justify-center rounded-full border border-[var(--line-strong)] bg-[rgba(255,255,255,0.52)] px-5 font-semibold transition duration-[180ms] ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5";

export default function HomePage() {
  return (
    <div className={`${shellClass} pt-5`}>
      <section
        className={`${cardClass} grid gap-5 rounded-[2rem] p-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]`}
      >
        <div
          className="reveal is-visible flex min-w-0 flex-col justify-center p-[clamp(1rem,3vw,2rem)]"
          data-reveal
        >
          <p className={eyebrowClass}>Portfolio 2026</p>
          <h1
            className={`${headingClass} max-w-[11ch] text-[clamp(3.3rem,8vw,6.9rem)] leading-[0.95] max-md:text-[clamp(2.8rem,14vw,4.8rem)]`}
          >
            Designing and shipping polished digital products across frontend,
            backend, and workflow automation.
          </h1>
          <p className={`mt-6 max-w-[64ch] text-[1.04rem] ${copyClass}`}>
            {siteConfig.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-[var(--muted)]">
            <span>Currently strongest in</span>
            <RotatingRole roles={roles} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className={primaryButtonClass} href="/projects">
              Explore projects
            </Link>
            <Link className={secondaryButtonClass} href="/contact">
              Contact me
            </Link>
          </div>
        </div>

        <div className="reveal is-visible grid min-w-0 gap-4" data-reveal>
          <div className="min-h-full overflow-hidden rounded-[1.4rem] bg-[linear-gradient(180deg,#d6c2aa_0%,#f9f5ef_100%)]">
            <Image
              src="/profile.jpeg"
              alt="Satinder Sharma portrait"
              width={720}
              height={960}
              priority
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid gap-3 md:grid-cols-3 max-md:grid-cols-1">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="rounded-[1.3rem] border border-[var(--line)] bg-[var(--surface)] p-4 backdrop-blur-[18px]"
              >
                <strong className="block font-[Georgia,'Times_New_Roman',serif] text-[2rem]">
                  {stat.value}
                </strong>
                <span className="text-[0.9rem] leading-6 text-[var(--muted)]">
                  {stat.label}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="reveal grid gap-3" data-reveal>
          <p className={eyebrowClass}>Positioning</p>
          <h2
            className={`${headingClass} max-w-[13ch] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]`}
          >
            What this portfolio is optimized to show.
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {strengths.map((strength) => (
            <article
              key={strength}
              className={`${cardClass} reveal flex min-h-36 items-end rounded-[1.7rem] p-[1.35rem]`}
              data-reveal
            >
              <p className={`m-0 ${copyClass}`}>{strength}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4">
        <div className="reveal grid gap-3" data-reveal>
          <p className={eyebrowClass}>Selected work</p>
          <h2
            className={`${headingClass} max-w-[13ch] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]`}
          >
            Projects that carry the strongest portfolio signal.
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              name={project.name}
              tag={project.tag}
              headline={project.headline}
              year={project.year}
              stack={project.stack}
            />
          ))}
        </div>
      </section>

      <section
        className={`${cardClass} reveal flex flex-col items-start justify-between gap-4 rounded-[1.7rem] p-[1.35rem] lg:flex-row lg:items-center`}
        data-reveal
      >
        <div>
          <p className={eyebrowClass}>Next steps</p>
          <h2 className={`${headingClass} text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02]`}>
            Need someone who can work across UI, APIs, and product flows?
          </h2>
        </div>
        <Link className={primaryButtonClass} href="/experience">
          Review experience
        </Link>
      </section>
    </div>
  );
}
