"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/constants/projects";
import { projectsContent } from "@/constants/content";
import { analyticsEvents } from "@/constants/analytics";
import { routes } from "@/config/site";
import { buttonClassName } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const labelClass =
  "font-display text-xs font-semibold uppercase tracking-[0.16em]";

export function ProjectShowcase({ projects }: { projects: readonly Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const project = projects[activeIndex];

  if (!project) {
    return null;
  }

  const image = project.images[imageIndex] ?? project.images[0];
  const domain = project.url ? new URL(project.url).hostname : null;

  return (
    <div className="mt-12 grid overflow-hidden rounded-3xl border border-navy/8 shadow-[0_24px_60px_rgb(7_21_47_/_0.06)] lg:grid-cols-[280px_1fr]">
      <div className="flex flex-col gap-1.5 bg-cloud p-4 md:p-5">
        <ul
          className="flex flex-col gap-1.5"
          aria-label={projectsContent.selectorLabel}
        >
          {projects.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-controls="caso-detalle"
                  onClick={() => {
                    setActiveIndex(index);
                    setImageIndex(0);
                  }}
                  className={cn(
                    "flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-[background-color,border-color,box-shadow] duration-200",
                    selected
                      ? "border-blue/25 bg-white shadow-[0_8px_24px_rgb(7_21_47_/_0.08)]"
                      : "border-transparent hover:bg-white/60",
                  )}
                >
                  <span
                    className={cn(
                      "pt-0.5 font-display text-sm font-bold",
                      selected ? "text-blue" : "text-navy/40",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-base font-semibold text-navy">
                      {item.title}
                    </span>
                    <span className="text-sm text-neutral">{item.sector}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 rounded-2xl border border-dashed border-navy/20 p-4 lg:mt-auto">
          <p className="font-display text-sm font-semibold text-navy">
            {projectsContent.nextTitle}
          </p>
          <Link
            href="/#contacto"
            className="inline-flex min-h-11 items-center gap-1.5 font-display text-sm font-semibold text-blue transition-colors hover:text-navy"
          >
            {projectsContent.nextCta}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <article id="caso-detalle" aria-live="polite" className="min-w-0 bg-white">
        <div className="bg-linear-to-b from-cloud to-white px-4 pt-4 md:px-7 md:pt-7">
          <div className="overflow-hidden rounded-xl border border-navy/10 bg-white shadow-[0_18px_40px_rgb(7_21_47_/_0.10)]">
            <div className="flex items-center gap-3.5 border-b border-navy/8 bg-[#f8fafc] px-3.5 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-navy/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-navy/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-navy/10" />
              </span>
              {domain ? (
                <span className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-navy/8 bg-white px-3 py-1.5 text-[0.8rem] text-navy/70">
                  <Lock size={12} aria-hidden="true" className="shrink-0" />
                  <span className="truncate">{domain}</span>
                </span>
              ) : null}
            </div>
            <div className="relative aspect-video bg-white">
              {image ? (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-contain p-3"
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              ) : null}
            </div>
          </div>
          {project.images.length > 1 ? (
            <div className="flex gap-2.5 pt-4">
              {project.images.map((thumb, index) => (
                <button
                  key={thumb.src}
                  type="button"
                  aria-label={`${projectsContent.galleryThumb} ${index + 1} de ${project.images.length}`}
                  aria-pressed={index === imageIndex}
                  onClick={() => setImageIndex(index)}
                  className={cn(
                    "relative h-13 w-22 overflow-hidden rounded-lg border bg-white transition-opacity",
                    index === imageIndex
                      ? "border-2 border-blue"
                      : "border-navy/12 opacity-70 hover:opacity-100",
                  )}
                >
                  <Image
                    src={thumb.src}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="88px"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="p-6 md:px-10 md:pt-8 md:pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className={cn(labelClass, "text-blue")}>{project.sector}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-navy md:text-3xl">
                {project.title}
              </h3>
            </div>
            {project.url ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ecfdf3] px-3 py-1.5 font-display text-[0.8rem] font-semibold text-[#067647]">
                <span className="h-2 w-2 rounded-full bg-[#17b26a]" aria-hidden="true" />
                {projectsContent.liveBadge}
              </span>
            ) : null}
          </div>

          <dl className="mt-7 grid gap-7 md:grid-cols-3">
            <div>
              <dt className={cn(labelClass, "text-neutral")}>
                {projectsContent.problemLabel}
              </dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-neutral">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className={cn(labelClass, "text-neutral")}>
                {projectsContent.solutionLabel}
              </dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-neutral">
                {project.solution}
              </dd>
            </div>
            <div>
              <dt className={cn(labelClass, "text-blue")}>
                {projectsContent.outcomeLabel}
              </dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-navy">
                {project.outcome}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-navy/8 pt-6">
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-cloud px-3 py-1 font-display text-[0.7rem] font-medium tracking-wide text-navy/70"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={routes.project(project.slug)}
                className={buttonClassName("primary", "md")}
                data-analytics-event={analyticsEvents.ctaProjectView}
                onClick={() =>
                  trackEvent(analyticsEvents.ctaProjectView, {
                    project: project.slug,
                  })
                }
              >
                {projectsContent.caseFullLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClassName("outline", "md")}
                  data-analytics-event={analyticsEvents.ctaProjectLive}
                  onClick={() =>
                    trackEvent(analyticsEvents.ctaProjectLive, {
                      project: project.slug,
                    })
                  }
                >
                  {projectsContent.liveLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
