import type { ReactNode } from "react";

/**
 * Visible marker for content that is waiting on real material.
 * Deliberately obvious so nothing pending can be mistaken for real evidence.
 */
export function PendingBadge({ children = "To be added" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-pending/40 px-1.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-pending">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-pending" />
      {children}
    </span>
  );
}

export function PendingText({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-ink-soft">
      <PendingBadge />
      <span className="text-sm">{children}</span>
    </span>
  );
}
