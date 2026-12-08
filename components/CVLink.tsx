import { ArrowDown } from "lucide-react";
import { profile } from "@/content/profile";
import { PendingBadge } from "./Pending";

type Props = { variant?: "solid" | "outline" | "light" };

/**
 * CV download. Until a CV file is added (profile.cv), renders a
 * non-interactive placeholder instead of a broken link.
 */
export function CVLink({ variant = "solid" }: Props) {
  const styles = {
    solid: "bg-forest text-ivory hover:bg-forest-deep",
    outline: "border border-ink text-ink hover:bg-ink hover:text-ivory",
    light: "bg-ivory text-ink hover:bg-paper",
  }[variant];

  // Hidden until a CV file is added in content/profile.ts.
  if (!profile.cv) return null;

  return (
    <a
      href={profile.cv}
      download
      className={`group inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium transition-colors ${styles}`}
    >
      Download CV
      <span className="text-xs opacity-70">PDF</span>
      <ArrowDown size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-y-0.5" />
    </a>
  );
}
