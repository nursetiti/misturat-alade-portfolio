import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { EvidenceItem } from "@/content/evidence";
import { PendingBadge } from "./Pending";
import { CalendarReviewSample, DailyOperationsSample } from "./Samples";

/**
 * Inline preview of a document.
 *  - sample  → renders the recreated demonstration with a SAMPLE banner
 *  - pdf     → embedded viewer with open/download fallbacks
 *  - image   → certificate or flyer image
 *  - pending → page-shaped placeholder
 */
export function DocumentPreview({ item }: { item: EvidenceItem }) {
  const header = (
    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line px-5 py-4 md:px-7">
      <div>
        <h3 className="font-serif text-xl leading-snug text-ink">{item.title}</h3>
        <p className="mt-1 max-w-2xl text-sm text-ink-soft">{item.description}</p>
      </div>
      <Link href={item.project.href} className="text-link text-sm">
        {item.project.label}
      </Link>
    </div>
  );

  if (item.kind === "sample") {
    return (
      <article className="min-w-0 border border-ink bg-ivory">
        <div className="flex items-center justify-between bg-ink px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ivory md:px-7">
          <span>Illustrative sample</span>
          <span className="font-normal normal-case tracking-normal text-[#d6c8cf]">
            Recreated. Entries are invented.
          </span>
        </div>
        {header}
        <div className="px-5 py-6 md:px-7">
          {item.sampleId === "calendar-review" ? <CalendarReviewSample /> : <DailyOperationsSample />}
        </div>
      </article>
    );
  }

  if (!item.src) {
    return (
      <article className="min-w-0 border border-line">
        {header}
        <div className="grid gap-6 p-5 md:grid-cols-[12rem_1fr] md:p-7">
          <div className="pending-fill aspect-[1/1.414] w-full max-w-[12rem] border border-dashed border-muted/60" aria-hidden />
          <div className="space-y-2 self-end">
            <PendingBadge>Awaiting upload</PendingBadge>
            {item.redacted && (
              <p className="text-sm text-ink-soft">Will be published in redacted form.</p>
            )}
          </div>
        </div>
      </article>
    );
  }

  const isPdf = item.src.toLowerCase().endsWith(".pdf");

  return (
    <article className="min-w-0 border border-line">
      {header}
      <div className="bg-paper p-3 md:p-5">
        {isPdf ? (
          <object data={`${item.src}#view=FitH`} type="application/pdf" className="h-[32rem] w-full bg-ivory" aria-label={item.title}>
            <p className="p-6 text-sm text-ink-soft">
              This browser can&apos;t show the PDF inline.{" "}
              <a href={item.src} className="text-link">
                Open the PDF
              </a>
              .
            </p>
          </object>
        ) : item.width && item.height ? (
          <Image
            src={item.src}
            alt={`${item.title}. ${item.description}`}
            width={item.width}
            height={item.height}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="mx-auto h-auto max-h-[40rem] w-auto"
          />
        ) : (
          <div className="relative aspect-[4/3]">
            <Image src={item.src} alt={`${item.title}. ${item.description}`} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-contain" />
          </div>
        )}
      </div>
      <div className="flex gap-5 px-5 py-4 text-sm md:px-7">
        <a href={item.src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-forest">
          Open full size <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a href={item.src} download className="text-ink-soft hover:text-ink">
          Download
        </a>
      </div>
    </article>
  );
}
