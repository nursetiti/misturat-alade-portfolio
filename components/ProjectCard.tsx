import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/projects";

/**
 * Editorial row linking to a case study. Not a rounded card:
 * a full-width ruled entry with number, title and summary.
 */
export function ProjectCard({ project, summary }: { project: Project; summary?: string }) {
  return (
    <article className="border-b border-line">
      <Link
        href={`/projects/${project.slug}`}
        className="group grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10"
      >
        <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:gap-2">
          <span className="font-serif text-3xl leading-none text-accent md:text-4xl">{project.number}</span>
          {project.year && <span className="text-sm text-ink-soft">{project.year}</span>}
        </div>
        <div className="md:col-span-6">
          <p className="eyebrow">{project.kicker}</p>
          <h3 className="mt-3 text-[clamp(1.5rem,2.2vw,1.9rem)] leading-[1.15] text-ink transition-colors group-hover:text-forest">
            {project.title}
          </h3>
          <p className="mt-4 max-w-xl text-ink-soft">{summary ?? project.summary}</p>
        </div>
        <div className="flex items-end md:col-span-3 md:justify-end">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-forest">
            Read case study
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
