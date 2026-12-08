import { isPending, type EvidenceItem } from "@/content/evidence";
import { DocumentPreview } from "./DocumentPreview";
import { EvidenceGallery } from "./EvidenceGallery";
import { EvidenceLink } from "./EvidenceLink";
import { Testimonial } from "./Testimonial";
import { WorkSummary } from "./WorkSummary";

/**
 * Renders a set of evidence items, choosing the right presentation for each kind:
 * photos as a gallery, samples and previewable documents in full, other files as rows.
 */
export function EvidenceBlock({
  items,
  schools,
  showProject = false,
}: {
  items: EvidenceItem[];
  schools?: string[];
  showProject?: boolean;
}) {
  // Anything not yet supplied is simply not shown.
  items = items.filter((i) => !isPending(i));
  const photos = items.filter((i) => i.kind === "photo");
  const samples = items.filter((i) => i.kind === "sample");
  const allDocuments = items.filter((i) => ["pdf", "external", "certificate"].includes(i.kind));
  // Uploaded, hosted documents get an inline preview; pending and external ones are listed as rows.
  const previewable = allDocuments.filter((i) => i.src && !i.external);
  const documents = allDocuments.filter((i) => !previewable.includes(i));
  const testimonials = items.filter((i) => i.kind === "testimonial");
  const summaries = items.filter((i) => i.kind === "summary");
  const previews = [...samples, ...previewable];

  return (
    <div className="space-y-14">
      {photos.length > 0 && <EvidenceGallery items={photos} schools={schools} showProject={showProject} />}

      {previews.length > 0 && (
        <div className="grid gap-10 xl:grid-cols-2">
          {previews.map((s) => (
            <DocumentPreview key={s.id} item={s} />
          ))}
        </div>
      )}

      {summaries.length > 0 && <WorkSummary items={summaries} />}

      {documents.length > 0 && (
        <div className="border-t border-ink">
          {documents.map((d) => (
            <EvidenceLink key={d.id} item={d} />
          ))}
        </div>
      )}

      {testimonials.length > 0 && (
        <div className="border-t border-ink">
          {testimonials.map((t) => (
            <Testimonial key={t.id} item={t} />
          ))}
        </div>
      )}
    </div>
  );
}
