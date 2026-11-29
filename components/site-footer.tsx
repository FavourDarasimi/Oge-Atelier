"use client";

/* Hallmark · component: footer — @ogeatelier 6-tile strip + mast-headed footer + inline newsletter + meta row · editorial · tokens: Oge Atelier
 * rendered in root layout so it appears on both / and /lookbook; newsletter confirms locally without a backend
 * a11y: semantic footer & nav landmarks, >=44px link/button targets, aria-live newsletter confirmation
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion-primitives";

const IG_TILES = [
  {
    src: "/lookbook/terracotta-satin.jpeg",
    alt: "Terracotta satin midi dress from the Lagos workroom",
  },
  {
    src: "/lookbook/bridal-pearl-train.jpeg",
    alt: "Ivory pearl-back bridal gown with floor-length train",
  },
  {
    src: "/lookbook/aso-oke-gele.jpeg",
    alt: "Hand-woven Aso Oke traditional attire with matching gele",
  },
  {
    src: "/lookbook/kaftan-forest.jpeg",
    alt: "Tailored forest green kaftan in breathable cotton",
  },
  {
    src: "/lookbook/cape-gown.jpeg",
    alt: "Floor-length cape gown finished in Lagos",
  },
  {
    src: "/lookbook/corset-gown.jpeg",
    alt: "Structured corset evening gown from the lookbook",
  },
];

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-hairline bg-paper-deep">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* 6-tile Instagram / lookbook close strip */}
        <div className="pt-14 md:pt-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              From the rail
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
            >
              <span>Follow @ogeatelier</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-4">
            {IG_TILES.map((tile, index) => (
              <Reveal key={tile.src} delay={index * 0.05} y={16}>
                <Link
                  href="/lookbook"
                  className="group relative block aspect-[3/4] overflow-hidden rounded-lg border border-hairline bg-paper transition-colors duration-500 hover:border-accent/50"
                >
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 768px) 16vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Masthead + nav + inline newsletter */}
        <div className="grid gap-10 border-t border-hairline py-14 md:mt-14 md:grid-cols-12 md:items-end md:py-16">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-3xl uppercase tracking-[0.12em] text-ink md:text-4xl"
            >
              Oge Atelier
            </Link>
            <p className="mt-2 text-sm text-ink-muted">
              Bespoke Nigerian fashion, Lagos.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-1 md:col-span-7 md:justify-end"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex min-h-[44px] items-center text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-forest"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Newsletter row */}
        <div className="grid gap-6 border-t border-hairline py-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-accent-text">
              Letters from the Atelier
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Seasonal drops, trunk shows, and private fitting dates in Lagos.
            </p>
          </div>

          <div className="md:col-span-7 md:justify-self-end md:w-full md:max-w-[460px]">
            <form
              onSubmit={handleSubscribe}
              className="flex items-end gap-3 border-b border-ink/25 pb-1 focus-within:border-ink"
            >
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address for Letters from the Atelier
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                className="min-h-[44px] w-full bg-transparent text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to Letters from the Atelier"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center text-sm uppercase tracking-[0.16em] text-ink transition-colors hover:text-forest"
              >
                Join →
              </button>
            </form>
            {subscribed && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2 text-xs text-forest"
              >
                You&apos;re on the list — thank you.
              </p>
            )}
          </div>
        </div>

        {/* Meta row */}
        <div className="flex flex-col gap-4 border-t border-hairline py-8 text-[11px] uppercase tracking-[0.14em] text-ink-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Lekki, Lagos · By appointment</span>
            <span>Prices in ₦ · USD on request</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Paystack · Flutterwave · Bank transfer</span>
            <span>© 2026 Oge Atelier</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
