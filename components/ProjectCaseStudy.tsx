import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/content/projects";
import type { EvidenceItem } from "@/content/evidence";
import { SectionLabel } from "./PageHeader";
import { EvidenceBlock } from "./EvidenceBlock";
import { EvidencePhoto } from "./EvidenceGallery";

type Props = {
  project: Project;
  evidence: EvidenceItem[];
  next?: Project;
};

export function ProjectCaseStudy({ project, evidence, next }: Props) {
  const hero = evidence.find((e) => e.kind === "photo" && e.featured);

  return (
    <article>
      {/* Header */}
      <header className="container-page pt-10 md:pt-16">
        <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink">
          <ArrowLeft size={15} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:-translate-x-0.5" />
          All projects
        </Link>
        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="font-serif text-5xl leading-none text-accent">{project.number}</p>
            <p className="eyebrow mt-4">{project.kicker}</p>
          </div>
          <div className="md:col-span-9">
            <h1 className="max-w-4xl text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.06] text-ink">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">{project.summary}</p>
          </div>
        </div>

        {/* Facts */}
        <dl
          className={`mt-14 grid border-t border-ink sm:grid-cols-2 ${
            project.facts.length >= 5 ? "lg:grid-cols-5" : project.facts.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {project.facts.map((f) => (
            <div key={f.label} className="border-b border-line py-5 pr-6 sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:pl-5 lg:first:pl-0">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-2 font-serif text-xl leading-snug text-ink">{f.value}</dd>
              {f.note && <dd className="mt-1.5 text-sm leading-snug text-ink-soft">{f.note}</dd>}
            </div>
          ))}
        </dl>
      </header>

      {/* Lead photograph */}
      {hero && (
        <div className="container-page mt-12 grid md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="max-w-sm md:col-span-4 md:col-start-4 md:max-w-none lg:col-span-3 lg:col-start-4">
            <EvidencePhoto item={hero} sizes="(min-width: 768px) 25vw, 100vw" priority />
          </div>
        </div>
      )}

      {/* Overview */}
      <section className="container-page grid gap-6 py-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="md:col-span-3">
          <SectionLabel>Overview</SectionLabel>
        </div>
        <div className="space-y-5 text-[1.0625rem] leading-relaxed text-ink md:col-span-7">
          {project.overview.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </section>

      {/* Participating schools */}
      {project.schools && (
        <section className="container-page grid gap-6 pb-16 md:grid-cols-12 md:gap-8 md:pb-20">
          <div className="md:col-span-3">
            <SectionLabel>Participating schools</SectionLabel>
          </div>
          <ol className="grid border-t border-ink sm:grid-cols-2 md:col-span-9">
            {project.schools.map((s, i) => (
              <li key={s} className="flex items-baseline gap-4 border-b border-line py-4 pr-4">
                <span className="font-serif text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-ink">{s}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* My role */}
      {project.myRole.length > 0 && (
        <section className="bg-paper">
          <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:py-20">
            <div className="md:col-span-3">
              <SectionLabel>My role</SectionLabel>
            </div>
            <div className="md:col-span-9">
              {project.teamNote && (
                <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-ink">
                  {project.teamNote}
                </p>
              )}
              <ol className="mt-10 border-t border-ink">
                {project.myRole.map((r, i) => (
                  <li key={r} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3.5">
                    <span className="font-serif text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-ink">{r}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* What this demonstrates */}
      <section className="container-page grid gap-6 py-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="md:col-span-3">
          <SectionLabel>What this demonstrates</SectionLabel>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 md:col-span-9">
          {project.demonstrates.map((d) => (
            <li key={d} className="border-t border-line py-3.5 font-serif text-xl leading-snug text-ink">
              {d}
            </li>
          ))}
        </ul>
      </section>

      {/* Evidence */}
      <section aria-labelledby="evidence-title" className="border-t border-ink">
        <div className="container-page py-16 md:py-20">
          <div className="mb-12 grid gap-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <SectionLabel>Evidence</SectionLabel>
            </div>
            <div className="md:col-span-9">
              <h2 id="evidence-title" className="text-title text-ink">
                Supporting material
              </h2>
              <p className="mt-4 max-w-2xl text-ink-soft">
                <Link href={`/evidence#${project.evidenceCategory}`} className="text-link">
                  See this in the evidence library
                </Link>
              </p>
            </div>
          </div>
          <EvidenceBlock
            items={hero ? evidence.filter((e) => e.id !== hero.id) : evidence}
            schools={project.schools}
          />
        </div>
      </section>

      {/* Next */}
      {next && (
        <nav aria-label="Next project" className="bg-forest-deep text-ivory">
          <Link href={`/projects/${next.slug}`} className="group container-page flex flex-col gap-3 py-14 md:flex-row md:items-end md:justify-between md:py-20">
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-accent-soft">Next project · {next.number}</p>
              <p className="mt-3 font-serif text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight">{next.title}</p>
            </div>
            <ArrowRight size={28} strokeWidth={1} aria-hidden className="shrink-0 transition-transform duration-200 group-hover:translate-x-2" />
          </Link>
        </nav>
      )}
    </article>
  );
}
