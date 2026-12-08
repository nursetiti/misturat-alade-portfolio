"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/lib/site";
import { profile } from "@/content/profile";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`);

  // "Home" is listed first so visitors can always get back to the homepage.
  const links = [{ href: "/", label: "Home" }, ...navItems];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-[2px] supports-[backdrop-filter]:bg-ivory/90">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-baseline gap-3" aria-label={`${profile.name}, home`}>
          <span className="font-serif text-[1.35rem] leading-none tracking-tight text-ink">{profile.name}</span>
          <span className="hidden text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink-soft lg:inline">
            {profile.role}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative py-1 text-[0.9rem] transition-colors hover:text-forest ${
                    isActive(item.href)
                      ? "text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-forest"
                      : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-ivory md:hidden">
          <ul className="container-page py-3">
            {links.map((item) => (
              <li key={item.href} className="border-b border-line last:border-b-0">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block py-3.5 font-serif text-2xl ${isActive(item.href) ? "text-forest" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
