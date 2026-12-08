import type { Metadata } from "next";
import { evidenceCategories, evidenceFor, isPending } from "@/content/evidence";

// Only categories with something to show are listed.
const categories = evidenceCategories.filter((c) => evidenceFor(c.id).some((i) => !isPending(i)));
import { getProject } from "@/content/projects";
import { EvidenceBlock } from "@/components/EvidenceBlock";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Evidence Library",
  description:
    "Supporting material for Misturat Alade's portfolio: project photographs, event materials, programme documents and recommendations.",
  alternates: { canonical: "/evidence" },
};

const gbajaSchools = getProject("gbaja-summer-code-camp")?.schools;

export default function EvidencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Evidence library"
        title="Photographs and records from the work."
        intro={<p>Material from the programmes and day-to-day work described on this site, grouped by project.</p>}
      />

      {/* Category index */}
      <nav aria-label="Evidence categories" className="container-page pb-14 md:pb-20">
        <ol className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => {
            return (
              <li key={cat.id} className="border-b border-line lg:border-r lg:last:border-r-0">
                <a href={`#${cat.id}`} className="group block py-5 pr-4 lg:px-4 lg:first:pl-0">
                  <span className="font-serif text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block font-serif text-lg leading-snug text-ink transition-colors group-hover:text-forest">
                    {cat.title}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      {categories.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.id}
          aria-labelledby={`${cat.id}-title`}
          className={`border-t border-ink ${idx % 2 === 1 ? "bg-paper" : ""}`}
        >
          <div className="container-page py-16 md:py-20">
            <div className="mb-12 grid gap-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <p className="font-serif text-4xl leading-none text-accent">{String(idx + 1).padStart(2, "0")}</p>
              </div>
              <div className="md:col-span-9">
                <h2 id={`${cat.id}-title`} className="text-title text-ink">
                  {cat.title}
                </h2>
                <p className="mt-4 max-w-2xl text-ink-soft">{cat.description}</p>
              </div>
            </div>
            <EvidenceBlock
              items={evidenceFor(cat.id)}
              schools={cat.id === "gbaja" ? gbajaSchools : undefined}
              showProject
            />
          </div>
        </section>
      ))}
    </>
  );
}
