"use client";

/* Hallmark · component: services — alternating editorial feature pairs + compact hairline-ruled rows ("What we make.") · editorial · tokens: Oge Atelier
 * two flagship commissions (bespoke, bridal) alternate photo/text with curtain image reveals; three compact rows sit on a Sand inset
 * a11y: >=44px link targets, semantic headings & lists, lazy-loaded below-fold photography
 */

import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import {
  ImageCurtain,
  Reveal,
  SectionRule,
} from "@/components/motion-primitives";
import { waLink } from "@/lib/whatsapp";

const FEATURES = [
  {
    number: "01",
    eyebrow: "Made to measure",
    name: "Bespoke outfits",
    body: "Cut for one body — we draft your pattern from scratch, source or work with your fabric, and fit in the Lekki atelier until the line is yours.",
    src: "/services/bespoke.jpeg",
    alt: "Tailor's hands pinning a calico toile on a dress form in the atelier",
    price: "From ₦180,000",
    timeline: "2–4 weeks",
    fittings: "Included",
    ctaLabel: "Start a bespoke order",
    message: "Hello Oge Atelier, I'd like to start a bespoke / custom outfit.",
  },
  {
    number: "02",
    eyebrow: "Ceremonial & white",
    name: "Bridal & wedding attire",
    body: "Traditional Aso Oke, reception looks, and white wedding gowns — hand-beaded and fitted with you right through to the final week.",
    src: "/services/bridal.jpeg",
    alt: "Beaded wedding gown and veil hanging on a rail in a sunlit atelier",
    price: "From ₦650,000",
    timeline: "6–8 weeks",
    fittings: "Through final week",
    ctaLabel: "Discuss bridal attire",
    message:
      "Hello Oge Atelier, I'd like to talk about bridal & traditional wedding attire.",
  },
];

const COMPACT_SERVICES = [
  {
    number: "03",
    name: "Ready-to-Wear",
    description:
      "Small-run capsule pieces cut in Lagos, finished and ready to ship in 3 working days.",
    rate: "From ₦95,000",
    cta: "Ask on WhatsApp",
    message:
      "Hello Oge Atelier, I'd like to see what is available in Ready-to-Wear.",
  },
  {
    number: "04",
    name: "Aso Ebi group orders",
    description:
      "Coordinated fabric sourcing and tailored fits for families, bridal trains, and milestone celebrations.",
    rate: "From ₦85,000 / head",
    cta: "Ask about your event",
    message:
      "Hello Oge Atelier, I'd like to enquire about an Aso Ebi group order for an upcoming event.",
  },
  {
    number: "05",
    name: "Corporate & uniform wear",
    description:
      "Sharp, breathable tailoring for teams, hospitality hosts, and executive wardrobes.",
    rate: "From ₦120,000",
    cta: "Ask on WhatsApp",
    message:
      "Hello Oge Atelier, I'd like to enquire about corporate or uniform tailoring.",
  },
];

export function SiteServices() {
  return (
    <section id="services" aria-label="Services">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionRule label="What we make." />

        <div className="mx-auto max-w-[1160px] pb-20 pt-10 md:pb-28 md:pt-14">
          {/* Editorial lead */}
          <Reveal className="grid gap-4 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[clamp(2rem,4vw,3.125rem)] leading-[1.06] text-ink md:col-span-7">
              Tailored for the room you are walking into.
            </h2>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-ink-muted md:col-span-5 md:justify-self-end">
              Every commission is cut in Lagos — from single bespoke pieces to
              bridal trousseaus and coordinated family Aso Ebi.
            </p>
          </Reveal>

          {/* Two alternating flagship editorial blocks */}
          <div className="mt-12 space-y-16 md:mt-16 md:space-y-24">
            {FEATURES.map((feature, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={feature.name}
                  className="grid items-center gap-8 md:grid-cols-12 md:gap-14"
                >
                  <ImageCurtain
                    className={`md:col-span-6 ${
                      isReversed ? "md:order-2" : ""
                    }`}
                  >
                    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-hairline bg-paper-deep">
                      <Image
                        src={feature.src}
                        alt={feature.alt}
                        fill
                        sizes="(min-width: 768px) 48vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </ImageCurtain>

                  <Reveal
                    delay={0.1}
                    className={`md:col-span-6 ${
                      isReversed ? "md:order-1" : ""
                    }`}
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-accent-text">
                      <span className="tabular-nums">{feature.number}</span> ·{" "}
                      {feature.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] text-ink">
                      {feature.name}
                    </h3>
                    <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-ink-muted">
                      {feature.body}
                    </p>

                    <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-hairline py-4">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          Starting
                        </dt>
                        <dd className="mt-1 text-sm font-medium tabular-nums text-ink">
                          {feature.price}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          Timeline
                        </dt>
                        <dd className="mt-1 text-sm tabular-nums text-ink">
                          {feature.timeline}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          Fittings
                        </dt>
                        <dd className="mt-1 text-sm text-ink">
                          {feature.fittings}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-7">
                      <a
                        href={waLink(feature.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[48px] items-center gap-2.5 bg-ink px-6 text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-forest active:translate-y-px"
                      >
                        <HugeiconsIcon
                          icon={WhatsappIcon}
                          size={18}
                          strokeWidth={1.8}
                          className="text-wa"
                        />
                        <span>{feature.ctaLabel}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>

          {/* Three compact hairline-ruled rows */}
          <Reveal className="mt-16 rounded-xl border border-hairline bg-paper-deep px-6 py-8 md:mt-24 md:px-10 md:py-10">
            <div className="flex items-center justify-between gap-4 pb-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink">
                Also from the workroom
              </p>
              <span className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Prices in ₦ · USD on request
              </span>
            </div>

            <ul className="divide-y divide-hairline border-t border-hairline">
              {COMPACT_SERVICES.map((item, index) => (
                <li key={item.name}>
                  <Reveal
                    delay={index * 0.07}
                    y={14}
                    className="grid gap-3 py-6 transition-colors duration-300 hover:bg-ink/[0.02] md:grid-cols-12 md:items-center md:gap-6 md:px-2"
                  >
                    <div className="flex items-baseline gap-3 md:col-span-3">
                      <span className="font-display text-sm tabular-nums text-accent-text">
                        {item.number}
                      </span>
                      <h3 className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-[14px] leading-relaxed text-ink-muted md:col-span-5">
                      {item.description}
                    </p>

                    <p className="text-sm tabular-nums text-ink md:col-span-2 md:text-right">
                      {item.rate}
                    </p>

                    <div className="md:col-span-2 md:text-right">
                      <a
                        href={waLink(item.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                      >
                        <span>{item.cta}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
