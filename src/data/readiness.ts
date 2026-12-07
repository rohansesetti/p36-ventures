/**
 * Investor Readiness Package (/investor-readiness).
 * Set `price` to show a figure, e.g. "From £2,500". Left empty, the tier shows
 * "Fixed fee, quoted after review".
 */
export type ReadinessTier = {
  name: string;
  price: string;
  for: string;
  includes: string[];
  featured?: boolean;
};

export const readinessTiers: ReadinessTier[] = [
  {
    name: "Readiness Review",
    price: "",
    for: "A partner-led diagnostic for founders who want to know where they stand before they raise.",
    includes: [
      "Review of deck, model and cap table",
      "Investor-readiness scorecard",
      "Written gap analysis and priorities",
      "60-minute debrief with a partner",
    ],
  },
  {
    name: "Readiness Package",
    price: "",
    for: "The full package: everything an investor will ask for, built and checked in four weeks.",
    includes: [
      "Everything in the Readiness Review",
      "Three-statement financial model and use of funds",
      "Investor narrative and pitch deck rewrite",
      "Data room built to diligence standard",
      "Valuation range and round structure paper",
      "Target investor profile and list",
    ],
    featured: true,
  },
  {
    name: "Readiness + Raise Support",
    price: "",
    for: "The package plus ongoing support while you run your round.",
    includes: [
      "Everything in the Readiness Package",
      "Meeting preparation and Q&A rehearsal",
      "Investor update and follow-up materials",
      "Diligence request handling",
    ],
  },
];

export const readinessTimeline = [
  {
    week: "Week 1",
    title: "Diagnose",
    body: "We review your materials, numbers and structure, then agree the gaps that matter most to investors at your stage.",
  },
  {
    week: "Week 2",
    title: "Model and narrative",
    body: "The financial model, use of funds and investor story are rebuilt so the numbers and the pitch say the same thing.",
  },
  {
    week: "Week 3",
    title: "Data room",
    body: "Corporate, financial, commercial and legal documents organised in the order an investor's diligence list asks for them.",
  },
  {
    week: "Week 4",
    title: "Investor-ready review",
    body: "A partner sign-off, a final pass on every document, and a target investor profile so you know who to approach first.",
  },
] as const;

export const readinessFit = [
  "Pre-seed to Series A founders preparing a raise in the next six months",
  "Companies raising under SEIS / EIS that need their materials in order",
  "Founders whose last round was informal and who now face institutional diligence",
] as const;
