/**
 * Profile content.
 *
 * Fields set to `null` are pending. The site shows a clearly marked
 * placeholder instead of a link until a real value is added here.
 * Never fill these with guessed values.
 */

export const profile = {
  name: "Misturat Alade",
  role: "Program Manager",
  organisation: "Pearls Africa Foundation",
  positioning: ["Program Management", "Operations", "Executive Support", "Coordination"],

  headline: "Coordination that keeps things moving.",
  subheading:
    "A record of programme execution, executive coordination, stakeholder engagement and operational management.",

  introduction:
    "I work across people, programmes and daily operations, helping ensure that activities are organised, resources are ready, schedules are aligned and commitments are followed through. My experience spans programme coordination, executive support, stakeholder engagement and administrative operations.",

  /** e.g. "misturat@example.com". Pending: not yet supplied. */
  email: "alademisturat1@gmail.com" as string | null,

  /** Full LinkedIn profile URL. Pending: not yet supplied. */
  linkedin: "https://www.linkedin.com/in/alade-misturaht" as string | null,

  /**
   * Path to the CV inside /public, e.g. "/documents/misturat-alade-cv.pdf".
   * Pending: not yet supplied.
   */
  cv: "/documents/misturat-alade-cv.pdf" as string | null,

  education: {
    degree: "B.Sc. Information and Communication Science",
    institution: "University of Ilorin",
    cgpa: "4.47",
    scale: "5.00",
    classification: "Second Class Upper honours",
  },
} as const;

export type Profile = typeof profile;
