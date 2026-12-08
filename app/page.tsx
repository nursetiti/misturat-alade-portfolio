import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { currentRole, responsibilityAreas } from "@/content/experience";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { CVLink } from "@/components/CVLink";
import { ContactSection } from "@/components/ContactSection";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/PageHeader";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="container-page pb-16 pt-12 md:pb-20 md:pt-20">
        <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="eyebrow">
            {home.hero.eyebrow}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft" aria-label="Areas of work">
            {home.hero.positioning.map((p, i) => (
              <li key={p} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-muted/60" />}
                {p}
              </li>
            ))}
          </ul>
        </div>

        <h1 className="mt-10 max-w-[16ch] text-display text-ink md:mt-14">
          Coordination that <em className="text-forest">keeps things moving</em>
          <span className="text-accent">.</span>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-serif text-xl text-ink">{profile.name}</p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-lg leading-relaxed text-ink">{home.hero.lead}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <CVLink />
              <Link href="/evidence" className="group inline-flex items-center gap-2 text-sm font-medium text-forest">
                Inspect the evidence
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Index strip */}
        <dl className="mt-14 grid border-t border-ink md:mt-16 md:grid-cols-3">
          <div className="border-b border-line py-5 md:border-b-0 md:border-r md:pr-6">
            <dt className="eyebrow">Currently</dt>
            <dd className="mt-2 text-ink">
              {home.currentRoleLabel}
            </dd>
          </div>
          <div className="border-b border-line py-5 md:border-b-0 md:border-r md:px-6">
            <dt className="eyebrow">Education</dt>
            <dd className="mt-2 text-ink">
              {profile.education.degree}, {profile.education.institution}.{" "}
              <span className="whitespace-nowrap">
                CGPA {profile.education.cgpa}/{profile.education.scale}
              </span>
              , {profile.education.classification}.
            </dd>
          </div>
          <div className="py-5 md:pl-6">
            <dt className="eyebrow">Case studies</dt>
            <dd className="mt-2 text-ink">
              {projects.map((p, i) => (
                <span key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="text-link">
                    {p.shortTitle}
                  </Link>
                  {i < projects.length - 1 ? ", " : ""}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      {/* Introduction */}
      <section className="border-t border-line bg-paper">
        <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-3">
            <SectionLabel number="01">Introduction</SectionLabel>
          </div>
          <div className="md:col-span-8">
            <span aria-hidden className="mb-7 block h-0.5 w-12 bg-accent" />
            <p className="font-serif text-[clamp(1.3rem,2vw,1.8rem)] leading-[1.35] text-ink">{home.introduction}</p>
            <Link href="/about" className="text-link mt-8 inline-block text-sm font-medium">
              More about me
            </Link>
          </div>
        </div>
      </section>

      {/* Selected experience */}
      <section className="container-page py-16 md:py-20" aria-labelledby="experience-title">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel number="02">Selected experience</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <h2 id="experience-title" className="text-title text-ink">
              {home.experience.title} <span className="text-forest">{currentRole.organisation}</span>
            </h2>
            <p className="mt-4 max-w-2xl text-ink-soft">{home.experience.lead}</p>
          </div>
        </div>
        <ol className="mt-14 grid border-t border-ink md:grid-cols-3">
          {responsibilityAreas.map((area, i) => (
            <li
              key={area.id}
              className={`border-b border-line py-8 md:border-b-0 ${i > 0 ? "md:border-l md:pl-8" : ""} ${
                i < responsibilityAreas.length - 1 ? "md:pr-8" : ""
              }`}
            >
              <Link href={`/experience#${area.id}`} className="group block">
                <span className="font-serif text-lg text-accent">{area.number}</span>
                <h3 className="mt-3 text-2xl leading-tight text-ink transition-colors group-hover:text-forest">
                  {area.title}
                </h3>
                <p className="mt-3 text-ink-soft">{home.experience.areas[area.id] ?? area.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest">
                  Responsibilities
                  <ArrowRight size={15} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Capabilities */}
      <section className="bg-forest-deep text-ivory" aria-labelledby="capabilities-title">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="flex items-baseline gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-mist">
                <span className="font-serif text-base normal-case tracking-normal text-accent-soft">03</span>
                Demonstrated capabilities
              </p>
            </div>
            <div className="md:col-span-9">
              <h2 id="capabilities-title" className="max-w-3xl text-title text-ivory">
                {home.capabilities.title}
              </h2>
            </div>
          </div>
          <div className="mt-14 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
            {home.capabilities.items.map((c) => (
              <Link key={c.title} href={c.href} className="group bg-forest-deep p-7 transition-colors hover:bg-forest md:p-8">
                <h3 className="text-2xl leading-tight text-ivory">{c.title}</h3>
                <p className="mt-3 max-w-md text-mist">{c.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-soft">
                  See where
                  <ArrowRight size={15} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          <Link href="/how-i-work" className="mt-8 inline-block text-sm font-medium text-accent-soft underline decoration-accent-soft/40 underline-offset-4 hover:decoration-accent-soft">
            All eight capabilities, with evidence
          </Link>
        </div>
      </section>

      {/* Case studies */}
      <section className="container-page py-16 md:py-20" aria-labelledby="projects-title">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel number="04">Case studies</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <h2 id="projects-title" className="text-title text-ink">
              Selected projects
            </h2>
          </div>
        </div>
        <div className="mt-12 border-t border-ink">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} summary={home.projects[p.slug]} />
          ))}
        </div>
      </section>

      <ContactSection title={home.contact.title} />
    </>
  );
}
