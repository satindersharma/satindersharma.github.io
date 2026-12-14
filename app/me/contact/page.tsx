import Link from "next/link";
import { PageIntro } from "@/components/me/page-intro";
import { siteConfig } from "@/lib/portfolio";

const profileIcons: Record<string, string> = {
  LinkedIn: "in",
  GitHub: "</>",
  Skype: "S",
  Website: "www",
};

const shellClass = "grid gap-8  mx-auto w-[calc(100%_-_1.5rem)]";
const cardClass =
  "rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-[1.35rem] shadow-[var(--shadow)] backdrop-blur-[18px]";
const eyebrowClass =
  "mb-4 text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-deep)]";
const headingClass =
  "m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.7rem,1vw,2.4rem)] leading-[1.02] tracking-[-0.05em]";
const copyClass = "leading-7 text-[var(--muted)]";

export default function ContactPage() {
  return (
    <div className={shellClass}>
      <PageIntro
        eyebrow="Contact"
        title="Available for full stack product work, frontend-heavy builds, and Django-backed platforms."
        description="For a portfolio site, direct contact matters more than a decorative form. This page keeps the path simple and clear."
      />

      <section className="grid gap-4 lg:grid-cols-3">
        <article className={`${cardClass} reveal`} data-reveal>
          <p className={eyebrowClass}>Email</p>
          <h2 className={headingClass}>
            <a className="w-fit" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </h2>
          <p className={`mb-0 mt-4 ${copyClass}`}>
            Best for role discussions, freelance opportunities, or product work.
          </p>
        </article>

        <article className={`${cardClass} reveal`} data-reveal>
          <p className={eyebrowClass}>Location</p>
          <h2 className={headingClass}>{siteConfig.location}</h2>
          <p className={`mb-0 mt-4 ${copyClass}`}>
            Open to remote work and distributed product teams.
          </p>
        </article>

        <article className={`${cardClass} reveal`} data-reveal>
          <p className={eyebrowClass}>Profiles</p>
          <div className="grid gap-3">
            {siteConfig.socials.map((item) => (
              <a
                key={item.label}
                className="inline-flex w-fit items-center gap-3 hover:underline focus-visible:underline"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <span
                  className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.58)] px-[0.45rem] text-[0.82rem] font-bold leading-none text-[var(--accent-deep)]"
                  aria-hidden="true"
                >
                  {profileIcons[item.label] ?? "->"}
                </span>
                {item.label}
              </a>
            ))}
            <Link
              className="inline-flex w-fit items-center gap-3 hover:underline focus-visible:underline"
              href="/me/projects"
            >
              <span
                className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.58)] px-[0.45rem] text-[0.82rem] font-bold leading-none text-[var(--accent-deep)]"
                aria-hidden="true"
              >
                #
              </span>
              Project archive
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
