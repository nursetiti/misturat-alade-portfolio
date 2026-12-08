/**
 * Homepage copy.
 *
 * Kept separate from the shared content files so the homepage can be
 * written for a first-time visitor without changing the wording on
 * the Experience, Projects or About pages.
 */

export const home = {
  hero: {
    eyebrow: "Programme Manager, Pearls Africa Foundation",
    positioning: ["Programme Management", "Executive Coordination", "Operations", "Administrative Support"],
    // Headline is profile.headline: "Coordination that keeps things moving."
    lead: "I manage the CEO's calendar, coordinate after-school programmes with schools and Education District IV, and handle the daily operations that keep the office ready for work.",
  },

  currentRoleLabel: "Programme Manager, Pearls Africa Foundation",

  introduction:
    "Most of my work happens before anyone notices it is needed. At Pearls Africa Foundation, that means keeping the CEO's calendar accurate as commitments shift, making sure a programme has its approvals, school contacts and resources in place before it begins, and checking that the office, meals and team are ready each day. The settings differ, but the habit is the same: confirm the details early, spot the clash before it happens, and follow each arrangement through to completion.",

  experience: {
    title: "Programme Manager,",
    lead: "My role covers three distinct areas: the CEO's schedule, our school programmes and the running of the office.",
    areas: {
      "executive-coordination":
        "I manage the CEO's calendar independently. I review upcoming schedules for conflicts, keep appointments and commitments properly organised, and update the calendar as plans change, so it always reflects what is actually happening.",
      "programme-operations":
        "I coordinate after-school programmes for girls. Before a school can take part, I liaise with its administrators and visit Education District IV to collect the approval letters required, then coordinate activities with the school once the programme is under way.",
      "office-operations":
        "I handle the practical requirements of the working day: confirming meal arrangements, making sure the office is in proper working condition, attending to team needs and checking that scheduled activities do not clash.",
    } as Record<string, string>,
  },

  capabilities: {
    title: "What I already do, and where you can see it.",
    items: [
      {
        title: "Executive coordination",
        body: "Calendar work rewards anticipation. Because I review the CEO's schedule ahead of time, conflicts are caught while there is still room to adjust, not on the day itself.",
        href: "/experience#executive-coordination",
      },
      {
        title: "Multi-location logistics",
        body: "The Gbaja Summer Code Camp ran across five schools. Alongside teaching, I coordinated daily movement between them, confirmed Wi-Fi at each school and kept sessions to schedule.",
        href: "/projects/gbaja-summer-code-camp",
      },
      {
        title: "Stakeholder engagement",
        body: "My work involves very different audiences: school administrators, Education District IV, students, and participants in an AI training delivered with NVIDIA. Each needs clear, timely communication.",
        href: "/projects/building-ai-you-can-trust",
      },
      {
        title: "Operational order",
        body: "Whether a working day starts well depends on small things. I check them early, from meals and office readiness to the day's schedule, so issues are resolved before the team meets them.",
        href: "/evidence#operations",
      },
    ],
  },

  projects: {
    "gbaja-summer-code-camp":
      "A summer coding programme run across five schools, with about 30 students at each. I taught sessions and handled the logistics that made repeat delivery possible: moving between schools, confirming connectivity and keeping each day on time.",
    "building-ai-you-can-trust":
      "A free online training on trustworthy AI, organised by Pearls Africa Foundation and featuring Michael Boone, Manager of Trustworthy AI Product at NVIDIA. I prepared the registration and participant documents, encouraged participation and supported the live session.",
  } as Record<string, string>,

  contact: {
    title: "For professional opportunities or collaboration, I would be glad to hear from you.",
  },
};
