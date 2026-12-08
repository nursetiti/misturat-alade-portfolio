/**
 * Evidence library.
 *
 * HOW TO ADD A REAL ITEM
 * 1. Redact it first (student names and faces where consent is unclear,
 *    phone numbers, private messages, real calendar entries).
 * 2. Copy the approved file into /public/evidence/<category>/.
 * 3. Set `src` to its public path, e.g. "/evidence/gbaja/ajibeda-01.jpg",
 *    or to an external URL (set `external: true`).
 * 4. For photos, set `width` and `height` (pixels) so layout doesn't jump.
 *
 * Items without `src` render as clearly marked "awaiting upload"
 * placeholders with no link, so the site never shows a broken link.
 * Never invent evidence or testimonials to fill a gap.
 */

export type EvidenceCategoryId = "gbaja" | "nvidia" | "operations" | "testimonials";

export type EvidenceKind =
  | "photo"
  | "pdf"
  | "external"
  | "certificate"
  | "testimonial"
  | "sample"
  /** A described piece of work whose real document stays private. No file. */
  | "summary";

export type EvidenceItem = {
  id: string;
  title: string;
  description: string;
  category: EvidenceCategoryId;
  kind: EvidenceKind;
  project: { label: string; href: string };
  /** Public path or external URL. Undefined means pending. */
  src?: string;
  external?: boolean;
  width?: number;
  height?: number;
  /** Used as the lead photograph on its project's case study. */
  featured?: boolean;
  /** Gbaja photos are grouped by school. */
  school?: string;
  /** Shown as a badge so viewers know information was removed. */
  redacted?: boolean;
  /** For `sample` items: which built-in demonstration to render. */
  sampleId?: "calendar-review" | "daily-operations";
  /** For testimonials, once supplied and approved by the author. */
  quote?: string;
  attribution?: string;
};

export type EvidenceCategory = {
  id: EvidenceCategoryId;
  number: string;
  title: string;
  description: string;
};

export const evidenceCategories: EvidenceCategory[] = [
  {
    id: "gbaja",
    number: "01",
    title: "Gbaja Summer Code Camp",
    description: "The programme brochure and the public announcement of the summer coding classes.",
  },
  {
    id: "nvidia",
    number: "02",
    title: "NVIDIA AI Training",
    description:
      "The event flyer for From Africa to the World: Building AI You Can Trust (13 November 2026), and the documents I created for it.",
  },
  {
    id: "operations",
    number: "03",
    title: "Pearls Africa Programme Operations",
    description:
      "Sessions with students, and the executive and operational work I handle day to day.",
  },
  {
    id: "testimonials",
    number: "04",
    title: "Testimonials and Recommendations",
    description: "Published only with the author's permission.",
  },
];

const gbaja = { label: "Gbaja Summer Code Camp", href: "/projects/gbaja-summer-code-camp" };
const nvidia = { label: "Building AI You Can Trust", href: "/projects/building-ai-you-can-trust" };
const ops = { label: "Pearls Africa Foundation", href: "/experience" };

export const evidence: EvidenceItem[] = [
  // ── 01 Gbaja ─────────────────────────────────────────────
  {
    id: "gbaja-brochure",
    title: "Page from the programme brochure",
    description:
      "A page from the printed brochure for the summer coding classes, showing sessions across the centres.",
    category: "gbaja",
    kind: "photo",
    project: gbaja,
    src: "/evidence/gbaja/gbaja-brochure-page.jpg",
    width: 650,
    height: 1066,
    featured: true,
  },

  {
    id: "gbaja-public-post",
    title: "Public announcement of the summer coding classes",
    description:
      "Post on the official SpeakerGbaja Facebook page about the summer computer coding classes held at five ICT centres, delivered with Pearls Africa Foundation.",
    category: "gbaja",
    kind: "external",
    external: true,
    src: "https://www.facebook.com/SpeakerGbaja/posts/the-summer-computer-coding-classes-being-held-simultaneously-at-five-ict-centres/618737416284044/",
    project: gbaja,
  },

  // ── 02 NVIDIA AI training ───────────────────────────────
  {
    id: "nvidia-flyer",
    title: "Original event flyer",
    description:
      "The flyer announcing the free training: Friday 13 November 2026, 5:00 PM WAT, live on Zoom.",
    category: "nvidia",
    kind: "photo",
    project: nvidia,
    src: "/evidence/nvidia/building-ai-you-can-trust-flyer.jpg",
    width: 828,
    height: 1028,
    featured: true,
  },

  // NVIDIA work record: described, not published, to protect participants.
  {
    id: "nvidia-registration-form",
    title: "Registration and application form",
    description: "I created the form participants used to register and apply for the training.",
    category: "nvidia",
    kind: "summary",
    project: nvidia,
  },
  {
    id: "nvidia-participant-sheet",
    title: "Participant information sheet",
    description:
      "I kept an Excel sheet of participant information, holding the key details we needed about each participant.",
    category: "nvidia",
    kind: "summary",
    project: nvidia,
  },
  {
    id: "nvidia-agenda",
    title: "Programme agenda",
    description: "I created the agenda that set out the running order of the session.",
    category: "nvidia",
    kind: "summary",
    project: nvidia,
  },
  {
    id: "nvidia-feedback-form",
    title: "Participant feedback document",
    description:
      "I created a feedback document to find out how participants experienced the event and what they learned.",
    category: "nvidia",
    kind: "summary",
    project: nvidia,
  },

  // ── 03 Pearls Africa operations ─────────────────────────
  {
    id: "ops-lagos-city-college",
    title: "With students from Lagos City College",
    description: "Misturat (in black) with students at a Pearls Africa Foundation session for girls.",
    category: "operations",
    kind: "photo",
    project: ops,
    src: "/evidence/operations/girls-session-onike.jpg",
    width: 1280,
    height: 960,
  },
  {
    id: "ops-wesley-girls",
    title: "International Day of the Girl Child, Wesley Girls",
    description:
      "Misturat (centre, in black) with students at a Pearls Africa Foundation session marking the International Day of the Girl Child.",
    category: "operations",
    kind: "photo",
    project: ops,
    src: "/evidence/operations/girl-child-day-wesley-girls.jpg",
    width: 1280,
    height: 960,
    redacted: true,
  },

  {
    id: "ops-ceo-calendar",
    title: "CEO's calendar",
    description:
      "I manage and update the CEO's calendar independently, reviewing schedules and flagging potential conflicts so commitments stay organised.",
    category: "operations",
    kind: "summary",
    project: ops,
  },
  {
    id: "ops-office",
    title: "Office operations",
    description:
      "I coordinate daily office activities and meal arrangements, attend to team needs and keep the office in proper working condition.",
    category: "operations",
    kind: "summary",
    project: ops,
  },
  {
    id: "ops-approval-letters",
    title: "District office approval letters",
    description:
      "I visit district offices to collect the approval letters schools need before they can take part in our programmes.",
    category: "operations",
    kind: "summary",
    project: ops,
  },

  // ── 04 Testimonials ─────────────────────────────────────
  {
    id: "testimonial-reference",
    title: "Professional recommendation",
    description: "A recommendation from someone I have worked with, published with their permission.",
    category: "testimonials",
    kind: "testimonial",
    project: ops,
  },
];

export function evidenceFor(category: EvidenceCategoryId) {
  return evidence.filter((e) => e.category === category);
}

export function isPending(item: EvidenceItem) {
  if (item.kind === "sample" || item.kind === "summary") return false;
  if (item.kind === "testimonial") return !item.quote;
  return !item.src;
}

export const evidenceStats = () => {
  const total = evidence.length;
  const pending = evidence.filter(isPending).length;
  return { total, pending, published: total - pending };
};
