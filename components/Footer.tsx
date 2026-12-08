import Link from "next/link";
import { navItems } from "@/lib/site";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-serif text-2xl leading-tight md:text-3xl">{profile.headline}</p>
          <p className="mt-4 text-sm text-[#d6c8cf]">
            {profile.name}. {profile.role}, {profile.organisation}.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="text-[#d6c8cf] transition-colors hover:text-ivory">
                Home
              </Link>
            </li>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[#d6c8cf] transition-colors hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2.5 text-sm md:col-span-3">
          {profile.email && (
            <p>
              <a href={`mailto:${profile.email}`} className="text-[#d6c8cf] transition-colors hover:text-ivory">
                {profile.email}
              </a>
            </p>
          )}
          {profile.linkedin && (
            <p>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#d6c8cf] transition-colors hover:text-ivory">
                LinkedIn
              </a>
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-[#b9a9b2] sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Program Management · Operations · Executive Support · Coordination</p>
        </div>
      </div>
    </footer>
  );
}
