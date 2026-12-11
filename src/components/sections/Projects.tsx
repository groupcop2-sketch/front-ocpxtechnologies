import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaLink } from "@/components/shared/CtaLink";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { publishedProjects } from "@/constants/projects";
import { cta, projectsContent } from "@/constants/content";

export function Projects() {
  if (publishedProjects.length === 0) {
    return null;
  }

  const sectorCount = new Set(publishedProjects.map((project) => project.sector)).size;
  const stats = [
    { label: projectsContent.statLive, value: publishedProjects.length, accent: false },
    { label: projectsContent.statSectors, value: sectorCount, accent: true },
  ];

  return (
    <Section id="proyectos" ariaLabelledby="proyectos-title">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          id="proyectos-title"
          eyebrow={projectsContent.title}
          title={projectsContent.homeTitle}
          lead={projectsContent.lead}
        />
        <dl className="flex gap-10">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-neutral">
                {stat.label}
              </dt>
              <dd
                className={
                  stat.accent
                    ? "mt-1.5 font-display text-4xl font-bold text-blue"
                    : "mt-1.5 font-display text-4xl font-bold text-navy"
                }
              >
                {String(stat.value).padStart(2, "0")}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ProjectShowcase projects={publishedProjects} />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-navy px-6 py-7 text-white md:px-8">
        <div>
          <p className="font-display text-xl font-semibold">{projectsContent.ctaTitle}</p>
          <p className="mt-1.5 text-[0.95rem] text-white/70">{projectsContent.ctaText}</p>
        </div>
        <CtaLink href="/#contacto" size="md">
          {cta.primary}
        </CtaLink>
      </div>
    </Section>
  );
}
