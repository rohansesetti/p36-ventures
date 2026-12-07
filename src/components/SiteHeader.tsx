"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { WhatWeDoMenu } from "@/components/nav/WhatWeDoMenu";

const navLinks = [
  { href: "/what-we-do", label: "What we do" },
  { href: "/studio", label: "Capabilities" },
  { href: "/portfolio", label: "Work" },
  { href: "/team", label: "Team" },
  { href: "/investors", label: "Investors" },
  { href: "/opportunities", label: "Careers" },
  { href: "/about", label: "Firm" },
  { href: "/contact", label: "Contact" },
] as const;

const desktopLinks = navLinks.filter(
  (l) => l.href !== "/contact" && l.href !== "/what-we-do",
);

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] py-5 transition-colors duration-300 ${
          scrolled
            ? "border-b border-line bg-paper/90 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex items-center justify-between gap-8">
          <Link href="/" className="shrink-0 no-underline" aria-label="P36 Ventures home">
            <BrandMark />
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            <WhatWeDoMenu />
            {desktopLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b pb-0.5 font-sans text-[12px] font-medium tracking-[0.06em] text-ink no-underline transition-opacity hover:opacity-55 ${
                    active ? "border-ink" : "border-transparent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className="cta-solid cta-solid--sm ml-1"
            >
              Request a briefing
            </Link>
          </nav>

          <button
            type="button"
            className="flex cursor-pointer items-center gap-2.5 border-none bg-transparent font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink lg:hidden"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="nav-overlay"
          >
            <span className="flex flex-col gap-1">
              <span className="block h-px w-[22px] bg-ink" />
              <span className="block h-px w-[22px] bg-ink" />
            </span>
            Menu
          </button>
        </div>
      </header>

      <div
        id="nav-overlay"
        className={`fixed inset-0 z-[200] bg-paper text-ink transition-transform duration-[550ms] ease-[cubic-bezier(0.7,0,0.2,1)] ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!open}
      >
        <div className="wrap flex h-full min-h-0 flex-col py-10">
          <div className="flex shrink-0 items-center justify-between">
            <Link
              href="/"
              className="shrink-0 no-underline"
              onClick={() => setOpen(false)}
              aria-label="P36 Ventures home"
            >
              <BrandMark />
            </Link>
            <button
              type="button"
              className="cursor-pointer border-none bg-transparent font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>

          <nav className="flex min-h-0 flex-1 flex-col justify-center py-10" aria-label="Main">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`heading-serif flex items-baseline justify-between border-t border-line py-4 text-[clamp(2rem,5.5vw,3.25rem)] font-light uppercase leading-none tracking-[0.02em] no-underline transition-opacity hover:opacity-55 ${
                    active ? "text-ink" : "text-ink-soft"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  {active ? (
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-pop" />
                  ) : null}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="cta-solid mt-8 self-start"
              onClick={() => setOpen(false)}
            >
              Request a briefing →
            </Link>
          </nav>

          <div className="flex shrink-0 flex-wrap justify-between gap-3 text-xs text-ink-faint">
            <span>New York — Miami — London — Delhi</span>
            <a href="mailto:services@p36ventures.com" className="text-ink-soft no-underline">
              services@p36ventures.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
