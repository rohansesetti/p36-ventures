import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Real assets & infrastructure | P36 Ventures",
  description:
    "Off-market sourcing, acquisition modelling and capital structuring for land, industrial, self-storage and infrastructure assets.",
};

const capabilities = [
  {
    title: "Off-market sourcing",
    desc: "Direct-to-owner origination of industrial, warehouse and self-storage assets, screened against a buyer's criteria before anything reaches their desk.",
  },
  {
    title: "Acquisition modelling",
    desc: "Underwriting models, sensitivity cases and investment committee one-pagers built to institutional format.",
  },
  {
    title: "Capital structuring",
    desc: "Financial architecture and investment memoranda for large land, regeneration and infrastructure programmes.",
  },
] as const;

/**
 * Named projects. Only set `published: true` for work you have permission to name.
 */
const projects = [
  {
    name: "The TERRA Initiative",
    detail: "$200M financial architecture",
    desc: "Lead capital advisor to a regional regeneration programme: financial architecture, investment memorandum and institutional investor relations.",
    published: true,
  },
  {
    name: "Kickapoo Creek Ranch",
    detail: "686 acres",
    desc: "Land asset advisory.",
    published: false,
  },
] as const;

const sectors = ["Industrial & logistics", "Self-storage", "Land & ranch", "Regeneration", "Infrastructure"] as const;

export default function RealAssetsPage() {
  const shown = projects.filter((p) => p.published);
  return (
    <main className="relative flex-1 bg-paper">
      <PageHero
        eyebrow="Real assets & infrastructure"
        title="Hard assets, institutional discipline."
        lead="Alongside our venture work, we source, underwrite and structure real assets for investors and family offices, from off-market self-storage and industrial deals to large-scale land and regeneration programmes."
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {sectors.map((s) => (
            <li
              key={s}
              className="border border-line px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-soft"
            >
              {s}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section-v2">
        <div className="wrap">
          <ul className="grid grid-cols-1 border-y border-line md:grid-cols-3">
            {capabilities.map((c, i) => (
              <li
                key={c.title}
                className={`py-8 md:py-10 ${
                  i > 0 ? "border-t border-line md:border-t-0 md:border-l md:pl-8" : ""
                } md:pr-8`}
              >
                <h2 className="heading-serif text-xl font-light">{c.title}</h2>
                <p className="mt-3 text-[14px] leading-[1.7] text-ink-soft">{c.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {shown.length > 0 ? (
        <section className="section-v2 border-t border-line">
          <div className="wrap">
            <p className="label-v2 mb-8">Selected work</p>
            <ul>
              {shown.map((p, i) => (
                <li
                  key={p.name}
                  className={`grid grid-cols-1 gap-3 border-t border-line py-7 md:grid-cols-12 md:gap-8 ${
                    i === shown.length - 1 ? "border-b" : ""
                  }`}
                >
                  <h3 className="heading-serif text-[1.375rem] font-light md:col-span-4">{p.name}</h3>
                  <p className="text-[14px] leading-[1.7] text-ink-soft md:col-span-6">{p.desc}</p>
                  <p className="heading-serif text-[1.05rem] font-light md:col-span-2 md:text-right">
                    {p.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section-v2 border-t border-line">
        <div className="wrap">
          <p className="heading-serif max-w-[36rem] text-[clamp(1.5rem,2.8vw,2rem)] font-light leading-[1.3]">
            Buying, selling or structuring a real asset?{" "}
            <span className="text-ink-soft">Tell us the mandate.</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-8">
            <Link href="/contact?objective=Real%20Assets" className="cta-solid">
              Discuss a mandate →
            </Link>
            <Link href="/investors" className="cta-link">
              For investors →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
