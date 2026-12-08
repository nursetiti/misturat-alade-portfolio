import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { currentRole, record, responsibilityAreas } from "@/content/experience";
import { PageHeader, SectionLabel } from "@/components/PageHeader";
import { Timeline } from "@/components/Timeline";

export const metadata: Metadata = {
  title: "Experience: Pearls Africa Foundation",
  description:
    "Program Manager at Pearls Africa Foundation: executive coordination of the CEO's calendar, after-school programme operations and day-to-day office management.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title={
          <>
            {currentRole.title},<br />
            <span className="text-forest">{currentRole.organisation}</span>
          </>
        }
        intro={
          <>
            <p>{currentRole.summary}</p>
          </>
        }
        aside={
          <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-ink pt-5 text-sm">
            <div>
              <dt className="eyebrow">Status</dt>
              <dd className="mt-1.5 text-ink">{currentRole.status}</dd>
            </div>
            {currentRole.startDate && (
              <div>
                <dt className="eyebrow">Since</dt>
                <dd className="mt-1.5 text-ink">{currentRole.startDate}</dd>
              </div>
            )}
            <div>
              <dt className="eyebrow">Scope</dt>
              <dd className="mt-1.5 text-ink">Executive, programme and office coordination</dd>
            </div>
          </dl>
        }
      />

      {responsibilityAreas.map((area, idx) => (
        <section
          key={area.id}
          id={area.id}
          aria-labelledby={`${area.id}-title`}
          className={`border-t border-ink ${idx % 2 === 1 ? "bg-paper" : ""}`}
        >
          <div className="container-page grid gap-8 py-14 md:grid-cols-12 md:py-20">
            <div className="md:col-span-3">
              <p className="font-serif text-5xl leading-none text-accent">{area.number}</p>
            </div>
            <div className="md:col-span-4">
              <h2 id={`${area.id}-title`} className="text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.1] text-ink">
                {area.title}
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">{area.summary}</p>
              <Link href={area.evidenceHref} className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest">
                {area.evidenceLabel}
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <ul className="border-t border-line md:col-span-5">
              {area.items.map((item) => (
                <li key={item} className="flex gap-4 border-b border-line py-3.5 leading-relaxed text-ink">
                  <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-forest" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="border-t border-ink">
        <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-3">
            <SectionLabel>Record</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <Timeline entries={record} />
          </div>
        </div>
      </section>
    </>
  );
}
