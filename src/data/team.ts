/**
 * People shown on the Team page (/team) and the Firm page.
 *
 * - `photo`: a 4:5 portrait in /public/photos/team/, e.g. "/photos/team/rohan.jpg".
 * - `linkedin`: full https:// URL. Titles here should match each person's LinkedIn.
 * - `bio`: two or three sentences. Empty values are simply not shown.
 *
 * Only list people who have agreed to appear, with their photo and name.
 * Fellowship participants belong on the Fellowship page, not here.
 */
export type TeamMember = {
  name: string;
  role: string;
  /** Practice focus, e.g. "Real assets", "Venture", "Capital markets". */
  focus?: string;
  bio?: string;
  linkedin?: string;
  photo?: string;
};

/** Partners: lead the work and sign off every deliverable. */
export const partners: TeamMember[] = [
  {
    name: "Rohan Sesetti",
    role: "Founder & Chief Executive Officer",
    focus: "Capital advisory · Real assets",
    bio: "Rohan founded P36 Ventures and leads its capital advisory and real assets work, from investor readiness for early-stage founders to sourcing and modelling industrial and self-storage acquisitions. He is also Head of Investment at Dealflo.",
    linkedin: "",
    photo: "",
  },
  {
    name: "Matthew Copeland",
    role: "Managing Partner",
    focus: "Venture studio",
    bio: "",
    linkedin: "",
    photo: "",
  },
  {
    name: "Luis Matadoro",
    role: "Venture Partner",
    focus: "Deal sourcing",
    bio: "",
    linkedin: "",
    photo: "",
  },
];

/**
 * Analysts: name, title, focus, photo, LinkedIn. Use accurate titles
 * ("Analyst" / "Investment Analyst") and avoid "employed by" wording unless true.
 * The section is hidden while this list is empty. Example:
 *   { name: "Jane Doe", role: "Investment Analyst", focus: "Real estate",
 *     linkedin: "https://www.linkedin.com/in/...", photo: "/photos/team/jane.jpg" },
 */
export const analysts: TeamMember[] = [];

/** Back-compat: the Firm page lists the partners. */
export const team = partners;
