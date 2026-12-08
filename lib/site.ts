export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://misturatalade.vercel.app"
).replace(/\/$/, "");

export const navItems = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/how-i-work", label: "How I Work" },
  { href: "/evidence", label: "Evidence" },
  { href: "/about", label: "About & Contact" },
] as const;
