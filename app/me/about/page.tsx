import { PageIntro } from "@/components/me/page-intro";
import { SkillColumns } from "@/components/me/skill-columns";
import {
  certifications,
  education,
  siteConfig,
  skills,
  strengths,
} from "@/lib/portfolio";

const shellClass = "grid gap-8 mx-auto w-[calc(100%_-_1.5rem)]";
const cardClass =
  "rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]";
const eyebrowClass =
  "mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]";
const headingClass =
  "m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.05em]";
const copyClass = "leading-7 text-[var(--muted)]";

export default function AboutPage() {
  return (
    <div className={shellClass}>
      <PageIntro
        eyebrow="About"
        title="A full stack developer with a product-first mindset."
        description={siteConfig.summary}
      />

      <section className="grid gap-4 min-[1041px]:grid-cols-2">
        <article className={`${cardClass} reveal`} data-reveal>
          <p className={eyebrowClass}>Approach</p>
          <h2 className={headingClass}>Build practical systems, not just screens.</h2>
          <p className={`mt-4 mb-0 ${copyClass}`}>
            My work sits between product execution and engineering depth. That
            means shipping usable interfaces, reliable backend behavior, and the
            workflows around them with enough structure to scale.
          </p>
        </article>

        <article className={`${cardClass} reveal`} data-reveal>
          <p className={eyebrowClass}>Strengths</p>
          <ul className={`m-0 grid gap-[0.65rem] pl-[1.1rem] ${copyClass}`}>
            {strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-4">
        <div className="reveal grid gap-3" data-reveal>
          <p className={eyebrowClass}>Skills</p>
          <h2 className="m-0 max-w-[13ch] font-[Georgia,'Times_New_Roman',serif] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.05em]">
            Production-ready tools across the stack.
          </h2>
        </div>
        <SkillColumns groups={skills} />
      </section>

      <section className="grid gap-4 min-[1041px]:grid-cols-2">
        <article className={`${cardClass} reveal`} data-reveal>
          <p className={eyebrowClass}>Education</p>
          <h2 className={headingClass}>{education.degree}</h2>
          <p className={`mb-0 mt-4 ${copyClass}`}>{education.school}</p>
          <p className={`mb-0 mt-2 ${copyClass}`}>{education.years}</p>
        </article>

        <article className={`${cardClass} reveal`} data-reveal>
          <p className={eyebrowClass}>Certifications</p>
          <ul className={`m-0 grid gap-[0.65rem] pl-[1.1rem] ${copyClass}`}>
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
