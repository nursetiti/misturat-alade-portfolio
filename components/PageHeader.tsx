import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
};

/** Top-of-page header used on every inner page. */
export function PageHeader({ eyebrow, title, intro, aside }: Props) {
  return (
    <header className="container-page grid gap-8 pb-12 pt-12 md:grid-cols-12 md:pb-16 md:pt-20">
      <div className="md:col-span-3">
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <div className="md:col-span-9">
        <h1 className="max-w-4xl text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.06] text-ink">{title}</h1>
        {intro && <div className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-soft">{intro}</div>}
        {aside && <div className="mt-10">{aside}</div>}
      </div>
    </header>
  );
}

/** Numbered section label in the left column of the editorial grid. */
export function SectionLabel({ number, children }: { number?: string; children: ReactNode }) {
  return (
    <p className="eyebrow flex items-baseline gap-3">
      {number && <span className="font-serif text-base normal-case tracking-normal text-accent">{number}</span>}
      <span>{children}</span>
    </p>
  );
}
