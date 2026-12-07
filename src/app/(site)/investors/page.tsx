import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Investors & family offices | P36 Ventures",
  description:
    "The kinds of opportunities P36 Ventures sees, and how professional investors and family offices can request access.",
};

const dealTypes = [
  {
    title: "Venture",
    desc: "Early-stage companies we have prepared for investment or built in our studio, alongside a lead investor.",
  },
  {
    title: "Real assets",
    desc: "Off-market industrial, self-storage and land opportunities, with underwriting and an IC-format memo.",
  },
  {
    title: "Sports & special situations",
    desc: "Minority positions in sports franchises and other access-constrained assets, where available.",
  },
] as const;

const howItWorks = [
  {
    title: "Deal by deal",
    desc: "No blind pool and no commitment. You see each opportunity on its own merits and decide individually.",
  },
  {
    title: "Under NDA",
    desc: "Full materials, model and data room are shared only after an NDA and an eligibility check.",
  },
  {
    title: "Through the right structure",
    desc: "Where a vehicle is needed, investments are made through SPVs administered by appropriately authorised third parties.",
  },
] as const;

const accessHref = "/contact?objective=Investor%20Access";

export default function InvestorsPage() {
  return (
    <main className="relative flex-1 bg-paper">
      <PageHero
        eyebrow="Investors & family offices"
        title="Opportunities we see first."
        lead="Our advisory and sourcing work puts us in front of companies and assets before they reach the wider market. Professional investors and family offices can request access to the opportunities we share."
      >
        <Link href={accessHref} className="cta-solid mt-8">
          Request access →
        </Link>
      </PageHero>

      <section className="section-v2">
        <div className="wrap">
          <p className="label-v2 mb-8">What we bring</p>
          <ul className="grid grid-cols-1 border-y border-line md:grid-cols-3">
            {dealTypes.map((d, i) => (
              <li
                key={d.title}
                className={`py-8 md:py-10 ${
                  i > 0 ? "border-t border-line md:border-t-0 md:border-l md:pl-8" : ""
                } md:pr-8`}
              >
                <h2 className="heading-serif text-[1.5rem] font-light">{d.title}</h2>
                <p className="mt-3 text-[14px] leading-[1.7] text-ink-soft">{d.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-v2 border-t border-line">
        <div className="wrap">
          <p className="heading-serif mb-10 max-w-[36rem] text-[clamp(1.375rem,2.6vw,1.875rem)] font-light leading-[1.35]">
            How co-investing works.
          </p>
          <ul className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {howItWorks.map((h) => (
              <li key={h.title}>
                <h3 className="heading-serif text-xl font-light">{h.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-ink-soft">{h.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-v2 border-t border-line">
        <div className="wrap">
          <p className="heading-serif max-w-[36rem] text-[clamp(1.5rem,2.8vw,2rem)] font-light leading-[1.3]">
            Details are shared privately.{" "}
            <span className="text-ink-soft">Tell us what you invest in.</span>
          </p>
          <Link href={accessHref} className="cta-solid mt-8">
            Request access →
          </Link>
          <p className="mt-10 max-w-[46rem] text-[12.5px] leading-[1.65] text-ink-faint">
            This page is intended only for professional investors, high-net-worth
            individuals and family offices. Nothing on this site is an offer or
            solicitation to buy or sell any security, or investment advice. Access to
            any opportunity is subject to eligibility checks and applicable law.
          </p>
        </div>
      </section>
    </main>
  );
}
