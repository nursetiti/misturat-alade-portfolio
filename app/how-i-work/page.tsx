import type { Metadata } from "next";
import { capabilities } from "@/content/capabilities";
import { CapabilitySection } from "@/components/CapabilitySection";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "How I Work",
  description:
    "Eight capabilities relevant to executive support, from calendar management to follow-through, each linked to where it was demonstrated.",
  alternates: { canonical: "/how-i-work" },
};

export default function HowIWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="How I work"
        title="Capabilities, shown rather than claimed."
        intro={
          <p>
            Each capability below is tied to where I have used it, with a link to the experience or project.
          </p>
        }
      />
      <section className="container-page pb-20 md:pb-28">
        <CapabilitySection capabilities={capabilities} />
      </section>
    </>
  );
}
