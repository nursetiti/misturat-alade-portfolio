import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page grid gap-8 py-24 md:grid-cols-12 md:py-36">
      <div className="md:col-span-3">
        <p className="eyebrow">404</p>
      </div>
      <div className="md:col-span-9">
        <h1 className="text-title text-ink">This page isn&apos;t here.</h1>
        <p className="mt-5 text-lg text-ink-soft">
          It may have moved. The{" "}
          <Link href="/" className="text-link">
            home page
          </Link>{" "}
          or the{" "}
          <Link href="/evidence" className="text-link">
            evidence library
          </Link>{" "}
          are good places to start.
        </p>
      </div>
    </section>
  );
}
