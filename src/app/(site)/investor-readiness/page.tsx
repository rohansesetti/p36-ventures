import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { readinessFit, readinessTiers, readinessTimeline } from "@/data/readiness";

export const metadata: Metadata = {
  title: "Investor Readiness Package | P36 Ventures",
  description:
    "A fixed-scope, four-week package that gets founders investor-ready: model, narrative, data room and investor targeting, signed off by a partner.",
};

const applyHref = "/contact?objective=Investor%20Readiness";

export default function InvestorReadinessPage() {
  return (
    <main className="relative flex-1 bg-paper">
      <PageHero
        eyebrow="Capital advisory"
        title="Investor Readiness Package."
        lead="Most rounds are lost before the first meeting, in a model that cannot be defended or a data room that does not hold up. In four weeks we build what investors will ask for, so diligence becomes a formality."
      >
        <div className="mt-8 flex flex-wrap items-center gap-8">
          <Link href={applyHref} className="cta-solid">
            Apply for the package →
          </Link>
          <a href="#tiers" className="cta-link">
            See the tiers →
          </a>
        </div>
      </PageHero>

      <section className="section-v2">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <p className="heading-serif text-[clamp(1.375rem,2.6vw,1.875rem)] font-light leading-[1.35] lg:col-span-5">
            Who it is for.
          </p>
          <ul className="lg:col-span-7">
            {readinessFit.map((line, i) => (
              <li
                key={line}
                className={`border-t border-line py-4 text-[15px] leading-[1.6] text-ink-soft ${
                  i === readinessFit.length - 1 ? "border-b" : ""
                }`}
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-v2 border-t border-line">
        <div className="wrap">
          <p className="label-v2 mb-5">Timeline</p>
          <p className="heading-serif mb-10 max-w-[36rem] text-[clamp(1.375rem,2.6vw,1.875rem)] font-light leading-[1.35]">
            Four weeks, one partner, a named deliverable each week.
          </p>
          <ol className="grid grid-cols-1 border-y border-line lg:grid-cols-4">
            {readinessTimeline.map((step, i) => (
              <li
                key={step.week}
                className={`py-8 pr-8 lg:py-10 ${
                  i > 0 ? "border-t border-line lg:border-t-0 lg:border-l lg:pl-8" : ""
                }`}
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                  {step.week}
                </p>
                <h3 className="heading-serif mt-3 text-xl font-light">{step.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="tiers" className="section-v2 scroll-mt-28 border-t border-line">
        <div className="wrap">
          <p className="label-v2 mb-5">Tiers</p>
          <p className="heading-serif mb-10 max-w-[36rem] text-[clamp(1.375rem,2.6vw,1.875rem)] font-light leading-[1.35]">
            Fixed scope. Fixed fee.{" "}
            <span className="text-ink-soft">No retainers.</span>
          </p>
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {readinessTiers.map((tier) => (
              <li
                key={tier.name}
                className={`flex flex-col border p-8 ${
                  tier.featured ? "border-ink" : "border-line"
                }`}
              >
                {tier.featured ? (
                  <p className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.14em] text-pop">
                    Most chosen
                  </p>
                ) : null}
                <h3 className="heading-serif text-[1.5rem] font-light">{tier.name}</h3>
                <p className="mt-2 text-[13px] font-medium text-ink">
                  {tier.price || "Fixed fee, quoted after review"}
                </p>
                <p className="mt-4 text-[14px] leading-[1.65] text-ink-soft">{tier.for}</p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-[13.5px] leading-[1.55] text-ink-soft">
                      <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href={applyHref} className={`${tier.featured ? "cta-solid" : "cta-link"} mt-8 self-start`}>
                  Apply →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[46rem] text-[12.5px] leading-[1.65] text-ink-faint">
            The package prepares companies for fundraising. P36 does not arrange,
            negotiate or execute investments on a client&apos;s behalf, and does not
            guarantee that any round will be raised.
          </p>
        </div>
      </section>

      <section className="section-v2 border-t border-line">
        <div className="wrap">
          <p className="heading-serif max-w-[36rem] text-[clamp(1.5rem,2.8vw,2rem)] font-light leading-[1.3]">
            Apply in two minutes.{" "}
            <span className="text-ink-soft">
              A partner reviews every application and replies within two business days.
            </span>
          </p>
          <Link href={applyHref} className="cta-solid mt-8">
            Apply for the package →
          </Link>
        </div>
      </section>
    </main>
  );
}
