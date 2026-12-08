import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Selected Projects",
  description:
    "Case studies: the Gbaja 2022 Summer Code Camp across five schools, and the Building AI You Can Trust training with NVIDIA.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected projects"
        title="Work that had to happen on time, in the right place, with the right people."
        intro={
          <p>
            Two programmes, and the part I played in each.
          </p>
        }
      />
      <section className="container-page pb-20 md:pb-28">
        <div className="border-t border-ink">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </>
  );
}
