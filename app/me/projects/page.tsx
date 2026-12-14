import { PageIntro } from "@/components/me/page-intro";
import { ProjectCard } from "@/components/me/project-card";
import { projects } from "@/lib/portfolio";

export default function ProjectsPage() {
  return (
    <div className="grid gap-8 mx-auto w-[calc(100%_-_1.5rem)]">
      <PageIntro
        eyebrow="Projects"
        title="Selected projects presented like case studies, not a link dump."
        description="The strongest portfolio websites focus on signal: context, stack, contribution, and outcome. This page is structured around that principle."
      />

      <section className="grid gap-4 lg:grid-cols-3">
        {projects.map((project) => (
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
      </section>
    </div>
  );
}
