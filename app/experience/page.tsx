import { ExperienceCard } from "@/components/experience-card";
import { PageIntro } from "@/components/page-intro";
import { experiences } from "@/lib/portfolio";

export default function ExperiencePage() {
  return (
    <div className="grid gap-8">
      <PageIntro
        eyebrow="Experience"
        title="A track record across enterprise systems, startups, and internal tools."
        description="This experience mix shows breadth across React, Next.js, Django, Node.js, AI-assisted workflows, desktop software, and blockchain-oriented systems."
      />

      <section className="grid gap-4">
        {experiences.map((experience) => (
          <ExperienceCard
            key={`${experience.company}-${experience.project}`}
            company={experience.company}
            role={experience.role}
            period={experience.period}
            project={experience.project}
            summary={experience.summary}
            stack={experience.stack}
            bullets={experience.bullets}
          />
        ))}
      </section>
    </div>
  );
}
