import Link from "next/link";
import type { TimelineEntry } from "@/content/experience";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="border-t border-ink">
      {entries.map((entry) => {
        const body = (
          <>
            <div className="text-sm sm:col-span-3">
              {entry.date && <span className="font-serif text-lg text-accent">{entry.date}</span>}
            </div>
            <div className="sm:col-span-9">
              <p className="font-serif text-xl leading-snug text-ink transition-colors group-hover:text-forest">
                {entry.title}
              </p>
              <p className="mt-1 text-[0.95rem] text-ink-soft">{entry.context}</p>
            </div>
          </>
        );
        return (
          <li key={entry.title} className="border-b border-line">
            {entry.href ? (
              <Link href={entry.href} className="group grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                {body}
              </Link>
            ) : (
              <div className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
