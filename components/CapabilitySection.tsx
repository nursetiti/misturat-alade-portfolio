import Link from "next/link";
import type { Capability } from "@/content/capabilities";

/**
 * Capability ↔ demonstrated-experience table.
 * Each row links to where the capability was actually used.
 */
export function CapabilitySection({ capabilities }: { capabilities: Capability[] }) {
  return (
    <div>
      <div className="hidden grid-cols-12 gap-8 border-b border-ink pb-3 md:grid">
        <p className="eyebrow col-span-3">Capability</p>
        <p className="eyebrow col-span-6">Demonstrated experience</p>
        <p className="eyebrow col-span-3 text-right">Where to see it</p>
      </div>
      <ol className="border-t border-ink md:border-t-0">
        {capabilities.map((c, i) => (
          <li key={c.name} className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8">
            <div className="flex items-baseline gap-3 md:col-span-3">
              <span className="font-serif text-sm text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-serif text-xl leading-tight text-ink">{c.name}</h3>
            </div>
            <p className="leading-relaxed text-ink md:col-span-6">{c.demonstrated}</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm md:col-span-3 md:flex-col md:items-end md:text-right">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
