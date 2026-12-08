/**
 * Capabilities, each tied to where it was actually demonstrated.
 * No ratings, no percentages: the link is the proof.
 */

export type Capability = {
  name: string;
  demonstrated: string;
  links: { href: string; label: string }[];
};

export const capabilities: Capability[] = [
  {
    name: "Calendar management",
    demonstrated: "Independently maintaining the CEO's calendar at Pearls Africa Foundation.",
    links: [{ href: "/experience#executive-coordination", label: "Executive coordination" }],
  },
  {
    name: "Schedule coordination",
    demonstrated: "Checking schedules and identifying potential conflicts, for the CEO and for office activities.",
    links: [
      { href: "/experience#executive-coordination", label: "Executive coordination" },
      { href: "/experience#office-operations", label: "Office operations" },
    ],
  },
  {
    name: "Logistics management",
    demonstrated: "Coordinating daily movement, Wi-Fi and arrangements across five schools.",
    links: [{ href: "/projects/gbaja-summer-code-camp", label: "Gbaja Summer Code Camp" }],
  },
  {
    name: "Stakeholder engagement",
    demonstrated: "Collecting approval letters from district offices and coordinating with schools.",
    links: [{ href: "/experience#programme-operations", label: "Programme operations" }],
  },
  {
    name: "Programme execution",
    demonstrated: "Facilitating after-school programmes for girls and supporting AI training delivery.",
    links: [
      { href: "/experience#programme-operations", label: "Programme operations" },
      { href: "/projects/building-ai-you-can-trust", label: "Building AI You Can Trust" },
    ],
  },
  {
    name: "Documentation",
    demonstrated: "Creating the registration form, participant information sheet, agenda and feedback document for the AI training.",
    links: [{ href: "/projects/building-ai-you-can-trust", label: "Building AI You Can Trust" }],
  },
  {
    name: "Administrative operations",
    demonstrated: "Coordinating meals, office readiness and team needs day to day.",
    links: [{ href: "/experience#office-operations", label: "Office operations" }],
  },
  {
    name: "Follow-through",
    demonstrated: "Making sure activities and arrangements are actually completed, not just planned.",
    links: [
      { href: "/projects/gbaja-summer-code-camp", label: "Gbaja Summer Code Camp" },
      { href: "/experience", label: "Pearls Africa Foundation" },
    ],
  },
];

/** The four shown on the home page. */
export const featuredCapabilities = [
  {
    title: "Executive coordination",
    body: "I manage the CEO's calendar independently: reviewing schedules, catching conflicts and keeping commitments organised.",
    href: "/experience#executive-coordination",
  },
  {
    title: "Multi-location logistics",
    body: "Across five schools in 2022, I coordinated daily movement, connectivity and timing so every session could run.",
    href: "/projects/gbaja-summer-code-camp",
  },
  {
    title: "Stakeholder engagement",
    body: "I visit district offices for approval letters and work with schools so programmes can go ahead.",
    href: "/experience#programme-operations",
  },
  {
    title: "Operational order",
    body: "I keep the office running day to day: meals, readiness, team needs and a schedule without clashes.",
    href: "/experience#office-operations",
  },
];
