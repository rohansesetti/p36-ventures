import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PersonCard } from "@/components/team/PersonCard";
import { analysts, partners } from "@/data/team";

export const metadata: Metadata = {
  title: "Team | P36 Ventures",
  description:
    "The partners and analysts behind P36 Ventures' capital advisory, venture studio and real assets work.",
};

export default function TeamPage() {
  return (
    <main className="relative flex-1 bg-paper">
      <PageHero
        eyebrow="Team"
        title="The people you work with."
        lead="Partners lead every engagement and sign off every deliverable. Analysts support the work across our capital advisory, venture studio and real assets practices."
      />

      <section className="section-v2">
        <div className="wrap">
          <p className="label-v2 mb-10">Partners</p>
          <ul className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {partners.map((person) => (
              <li key={person.name}>
                <PersonCard person={person} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {analysts.length > 0 ? (
        <section className="section-v2 border-t border-line">
          <div className="wrap">
            <p className="label-v2 mb-10">Analysts</p>
            <ul className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
              {analysts.map((person) => (
                <li key={person.name}>
                  <PersonCard person={person} size="sm" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section-v2 border-t border-line">
        <div className="wrap">
          <p className="heading-serif max-w-[36rem] text-[clamp(1.5rem,2.8vw,2rem)] font-light leading-[1.3]">
            Want to work with us?{" "}
            <span className="text-ink-soft">
              Founders, investors and future analysts all start in the same place.
            </span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-8">
            <Link href="/contact" className="cta-solid">
              Get in touch →
            </Link>
            <Link href="/opportunities" className="cta-link">
              Careers &amp; Fellowship →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
