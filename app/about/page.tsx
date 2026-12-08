import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/profile";
import { currentRole, record } from "@/content/experience";
import { ContactSection } from "@/components/ContactSection";
import { PageHeader, SectionLabel } from "@/components/PageHeader";
import { Timeline } from "@/components/Timeline";

export const metadata: Metadata = {
  title: "About & Contact",
  description:
    "About Misturat Alade: Program Manager at Pearls Africa Foundation, B.Sc. Information and Communication Science (University of Ilorin, 4.47/5.00). Contact details and CV.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const ed = profile.education;
  return (
    <>
      <PageHeader eyebrow="About" title={profile.name} intro={<p>{profile.introduction}</p>} />

      <section className="border-t border-ink">
        <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-3">
            <SectionLabel>Current role</SectionLabel>
          </div>
          <div className="md:col-span-7">
            <h2 className="text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight text-ink">
              {currentRole.title}, {currentRole.organisation}
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              At Pearls Africa Foundation I manage the CEO&apos;s calendar independently, run after-school programmes
              for girls, collect approval letters from district offices so schools can take part, and look after the
              day-to-day running of the office.
            </p>
            <Link href="/experience" className="text-link mt-6 inline-block text-sm font-medium">
              Full responsibilities
            </Link>
          </div>
        </div>
      </section>

      <section id="education" aria-label="Education" className="border-t border-line bg-paper">
        <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-3">
            <SectionLabel>Education</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <dl className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Degree", ed.degree],
                ["Institution", ed.institution],
                ["CGPA", `${ed.cgpa} / ${ed.scale}`],
                ["Class", ed.classification],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-line py-5 pr-6">
                  <dt className="eyebrow">{label}</dt>
                  <dd className="mt-2 font-serif text-lg leading-snug text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-ink">
        <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-3">
            <SectionLabel>Relevant experience</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <Timeline entries={record} />
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
