import Link from "next/link";
import type { EvidenceItem } from "@/content/evidence";
import { PendingBadge } from "./Pending";

/** Renders an approved testimonial, or a pending slot. Never filled with invented text. */
export function Testimonial({ item }: { item: EvidenceItem }) {
  if (!item.quote) {
    return (
      <article className="grid gap-4 border-b border-line py-7 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <p className="eyebrow">Testimonial</p>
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
        <div className="md:col-span-3 md:text-right">
          <PendingBadge>None published yet</PendingBadge>
        </div>
      </article>
    );
  }

  return (
    <figure className="border-b border-line py-10">
      <blockquote className="max-w-3xl font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug text-ink">
        <p>&ldquo;{item.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 text-sm text-ink-soft">
        {item.attribution}.{" "}
        <Link href={item.project.href} className="text-link">
          {item.project.label}
        </Link>
      </figcaption>
    </figure>
  );
}
