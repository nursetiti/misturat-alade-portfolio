/**
 * Current role at Pearls Africa Foundation.
 * Every responsibility here is one Misturat handles personally.
 */

export type ResponsibilityArea = {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
  /** Where a recruiter can see supporting material for this area. */
  evidenceHref: string;
  evidenceLabel: string;
};

export const currentRole = {
  title: "Program Manager",
  organisation: "Pearls Africa Foundation",
  /** Start date not yet supplied. Leave null until confirmed. */
  startDate: "September 2026" as string | null,
  status: "Current role",
  summary:
    "My role combines programme delivery with the day-to-day coordination that keeps the organisation running: the CEO's calendar, school partnerships and the office itself.",
};

export const responsibilityAreas: ResponsibilityArea[] = [
  {
    id: "executive-coordination",
    number: "01",
    title: "Executive Coordination",
    summary: "I manage the CEO's calendar on my own and keep it accurate as plans change.",
    items: [
      "Independently manage and update the CEO's calendar.",
      "Review schedules and identify potential conflicts before they cause problems.",
      "Make sure appointments and commitments are properly organised.",
      "Keep the CEO's schedule up to date.",
    ],
    evidenceHref: "/evidence#operations",
    evidenceLabel: "See the work record",
  },
  {
    id: "programme-operations",
    number: "02",
    title: "Programme Operations",
    summary:
      "I run after-school programmes for girls and handle the approvals and school relationships they depend on.",
    items: [
      "Facilitate after-school programmes for girls.",
      "Coordinate programme activities.",
      "Visit district offices to collect the approval letters schools need before they can take part.",
      "Coordinate with schools and other stakeholders.",
    ],
    evidenceHref: "/evidence#operations",
    evidenceLabel: "See programme photographs",
  },
  {
    id: "office-operations",
    number: "03",
    title: "Administrative and Office Operations",
    summary: "I look after the day-to-day running of the office so the team can get on with its work.",
    items: [
      "Coordinate day-to-day office activities.",
      "Check and coordinate meal arrangements.",
      "Make sure the office is in proper working condition.",
      "Attend to team needs.",
      "Check schedules and help make sure activities do not conflict.",
      "Support the smooth running of daily operations.",
    ],
    evidenceHref: "/evidence#operations",
    evidenceLabel: "See the work record",
  },
];

/**
 * Record shown as a timeline. Dates that have not been confirmed are null
 * and display as "Date to be confirmed".
 */
export type TimelineEntry = {
  date: string | null;
  title: string;
  context: string;
  href?: string;
};

export const record: TimelineEntry[] = [
  {
    date: "Current",
    title: "Program Manager",
    context: "Pearls Africa Foundation",
    href: "/experience",
  },
  {
    date: "Nov 2026",
    title: "From Africa to the World: Building AI You Can Trust",
    context: "Free online AI training by Pearls Africa Foundation with NVIDIA",
    href: "/projects/building-ai-you-can-trust",
  },
  {
    date: "2022",
    title: "Gbaja 2022 Summer Code Camp",
    context: "Five schools, about 150 students",
    href: "/projects/gbaja-summer-code-camp",
  },
  {
    date: "Education",
    title: "B.Sc. Information and Communication Science",
    context: "University of Ilorin. CGPA 4.47/5.00",
    href: "/about#education",
  },
];
