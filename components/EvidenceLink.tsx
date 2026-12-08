import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { EvidenceItem } from "@/content/evidence";
import { PendingBadge } from "./Pending";

const kindLabel: Record<EvidenceItem["kind"], string> = {
  photo: "Photograph",
  pdf: "PDF document",
  external: "External document",
  certificate: "Certificate",
  testimonial: "Testimonial",
  sample: "Recreated sample",
  summary: "Work record",
};

/**
 * A ruled row for a document: title, explanation, associated project
 * and a working action, or a pending marker if the file isn't in yet.
 */
export function EvidenceLink({ item }: { item: EvidenceItem }) {
  const isPdf = item.src?.toLowerCase().endsWith(".pdf");

  return (
    <article className="grid gap-4 border-b border-line py-7 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <p className="eyebrow">{kindLabel[item.kind]}</p>
      </div>
      <div className="md:col-span-6">
        <h3 className="font-serif text-xl leading-snug text-ink">{item.title}</h3>
        <p className="mt-2 text-ink-soft">{item.description}</p>
        <p className="mt-3 text-sm text-ink-soft">
          Project:{" "}
          <Link href={item.project.href} className="text-link">
            {item.project.label}
          </Link>
        </p>
      </div>
      <div className="flex flex-wrap items-start gap-x-5 gap-y-2 md:col-span-3 md:justify-end">
        {!item.src ? (
          <PendingBadge>Awaiting upload</PendingBadge>
        ) : item.external ? (
          <a
            href={item.src}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-forest"
          >
            Open
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only">{item.title} (opens in a new tab)</span>
          </a>
        ) : (
          <>
            <a
              href={item.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-forest"
            >
              {isPdf ? "View PDF" : "View"}
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">{item.title} (opens in a new tab)</span>
            </a>
            <a
              href={item.src}
              download
              className="group inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink"
            >
              Download
              <ArrowDown size={15} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:translate-y-0.5" />
            </a>
          </>
        )}
      </div>
    </article>
  );
}
