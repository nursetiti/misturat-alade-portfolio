import type { EvidenceItem } from "@/content/evidence";

/**
 * Work record: documents that exist but hold private information
 * (participant details, official letters). Described, never published.
 */
export function WorkSummary({ items }: { items: EvidenceItem[] }) {
  return (
    <div>
      <h3 className="border-b border-ink pb-3 font-serif text-xl text-ink">Work record</h3>
      <ul className="grid sm:grid-cols-2">
        {items.map((item, i) => (
          <li
            key={item.id}
            className={`border-b border-line py-6 sm:pr-8 ${i % 2 === 1 ? "sm:border-l sm:pl-8 sm:pr-0" : ""}`}
          >
            <p className="font-serif text-lg leading-snug text-ink">{item.title}</p>
            <p className="mt-2 text-ink-soft">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
