import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { CVLink } from "./CVLink";

export function ContactSection({
  id = "contact",
  title = "Happy to talk about how I can support your team.",
}: {
  id?: string;
  title?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t-2 border-accent bg-paper">
      <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <p className="eyebrow">Contact</p>
        </div>
        <div className="md:col-span-8">
          <h2 id={`${id}-title`} className="max-w-2xl text-title text-ink">
            {title}
          </h2>

          <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            <div className="bg-paper p-6">
              <dt className="eyebrow">Email</dt>
              <dd className="mt-3">
                {profile.email ? (
                  <a href={`mailto:${profile.email}`} className="text-link">
                    {profile.email}
                  </a>
                ) : null}
              </dd>
            </div>
            <div className="bg-paper p-6">
              <dt className="eyebrow">LinkedIn</dt>
              <dd className="mt-3">
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link inline-flex items-center gap-1"
                  >
                    View profile <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </dd>
            </div>
          </dl>

          {profile.cv && (
            <div className="mt-10">
              <CVLink />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
