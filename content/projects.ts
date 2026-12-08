/**
 * Project case studies.
 *
 * `myRole` lists what Misturat personally did. `teamNote` makes clear
 * what was done by others, so nothing reads as a solo effort when it wasn't.
 */

export type FactItem = {
  label: string;
  value: string;
  /** Short qualifier shown under the value, e.g. "Estimate, not a verified count". */
  note?: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  kicker: string;
  summary: string;
  year: string | null;
  facts: FactItem[];
  overview: string[];
  teamNote: string;
  myRole: string[];
  demonstrates: string[];
  /** Evidence category id, used to pull related items from content/evidence.ts */
  evidenceCategory: "gbaja" | "nvidia";
  /** Optional per-project extra section */
  schools?: string[];
};

export const projects: Project[] = [
  {
    slug: "gbaja-summer-code-camp",
    number: "01",
    title: "Gbaja 2022 Summer Code Camp",
    shortTitle: "Gbaja Summer Code Camp",
    kicker: "Multi-school programme delivery",
    summary:
      "A summer learning programme run across five schools. I taught sessions and kept each day's movement, connectivity and schedule on track.",
    year: "2022",
    facts: [
      { label: "Delivered with", value: "Pearls Africa Foundation" },
      { label: "Schools", value: "5" },
      { label: "Per school", value: "About 30 students" },
      {
        label: "Combined reach",
        value: "About 150 students",
      },
      { label: "Year", value: "2022" },
    ],
    overview: [
      "The Gbaja 2022 Summer Code Camp, delivered with Pearls Africa Foundation, brought coding classes to students in the Surulere 1 Federal Constituency across five schools. Sessions took place at the schools themselves, so the same programme had to be set up and delivered well in several different places, on different days.",
      "That made the work as much about logistics as teaching: getting to the right school at the right time, making sure each venue had working Wi-Fi, and keeping the day on schedule so students got the full session.",
    ],
    teamNote:
      "The camp was organised and delivered by a team. The responsibilities below are the ones I carried myself.",
    myRole: [
      "Took an active part in organising and delivering the programme.",
      "Facilitated and taught learning activities.",
      "Coordinated daily movement between the participating schools.",
      "Made sure Wi-Fi was available at each school before sessions began.",
      "Kept activities and daily arrangements on schedule.",
      "Attended to students' needs during sessions.",
      "Supported repeat delivery of the programme across different locations and days.",
    ],
    demonstrates: [
      "Multi-location coordination",
      "Logistics management",
      "Schedule management",
      "Resource readiness",
      "Teaching and facilitation",
      "Participant support",
      "Programme execution",
    ],
    evidenceCategory: "gbaja",
    schools: [
      "Murtala Animashaun Community School",
      "Ajigbeda Girls Senior Secondary School",
      "Ansarudeen Senior High School",
      "Iponri High School, Iponri, Surulere",
      "Onitolo Senior Secondary School",
    ],
  },
  {
    slug: "building-ai-you-can-trust",
    number: "02",
    title: "From Africa to the World: Building AI You Can Trust",
    shortTitle: "Building AI You Can Trust",
    kicker: "Event coordination and participant engagement",
    summary:
      "A free online AI training run by Pearls Africa Foundation with NVIDIA, featuring Michael Boone. I worked on the organising side: registration, documentation, participant engagement and session support.",
    year: "2026",
    facts: [
      { label: "Date", value: "13 November 2026", note: "5:00 PM WAT" },
      { label: "Format", value: "Free training, live on Zoom" },
      { label: "Organised by", value: "Pearls Africa Foundation with NVIDIA" },
      {
        label: "Featured speaker",
        value: "Michael Boone",
        note: "Manager, Trustworthy AI Product, NVIDIA",
      },
      { label: "My part", value: "Organisation and coordination" },
    ],
    overview: [
      "From Africa to the World: Building AI You Can Trust was a free training organised by Pearls Africa Foundation with NVIDIA and held live on Zoom on 13 November 2026. The speaker was Michael Boone, Manager of Trustworthy AI Product at NVIDIA, and the session covered privacy, safety and security, transparency and nondiscrimination in AI.",
      "Sessions like this depend on work that happens well before anyone joins the call: clear application materials, a simple way to register, reminders, and someone making sure participants actually get in and take part.",
    ],
    teamNote:
      "The technical session was presented by Michael Boone of NVIDIA. My contribution was planning, documentation and coordination around it, alongside the wider Pearls Africa team.",
    myRole: [
      "Helped plan and organise AI training initiatives.",
      "Created the registration and application form.",
      "Kept the participant information sheet in Excel.",
      "Created the programme agenda and the participant feedback document.",
      "Guided participants through applying and joining.",
      "Encouraged participation and coordinated engagement.",
      "Supported the facilitation and delivery of the session.",
      "Supported wider AI learning and alumni engagement activities.",
    ],
    demonstrates: [
      "Programme coordination",
      "Participant engagement",
      "Documentation",
      "Stakeholder communication",
      "Event administration",
      "Industry engagement",
    ],
    evidenceCategory: "nvidia",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
