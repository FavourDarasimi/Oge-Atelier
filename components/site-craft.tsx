"use client";

/* Hallmark · component: craft — 4-card tactile fabric & craft provenance band ("Material & craft.") · editorial · tokens: Oge Atelier
 * highlights Aso Oke, Hand-Beaded Lace, Adire & Wax Print, and Silk & Satin Drape with curtain reveals and hover callouts
 * a11y: >=44px link targets, semantic headings, reduced-motion safe via MotionConfig
 */

import Image from "next/image";
import Link from "next/link";
import {
  ImageCurtain,
  Reveal,
  SectionRule,
} from "@/components/motion-primitives";

const CRAFTS = [
  {
    number: "01",
    origin: "Loomed in Nigeria",
    title: "Aso Oke",
    note: "Narrow-strip hand-woven cloth with natural weight, crisp structure, and ceremonial presence.",
    src: "/collections/aso-oke.jpeg",
    alt: "Close-up of hand-woven Aso Oke fabric with rich texture",
  },
  {
    number: "02",
    origin: "Lekki workroom",
    title: "Hand-beaded lace",
    note: "Pearls, glass beads, and French lace appliqué placed stitch by stitch on bridal and evening silhouettes.",
    src: "/services/bridal.jpeg",
    alt: "Hand-beaded bridal lace and veil hanging in the atelier",
  },
  {
    number: "03",
    origin: "Dyed & printed",
    title: "Adire & wax print",
    note: "Artisan-dyed indigo and vibrant cotton wax prints, pattern-matched across every seam.",
    src: "/collections/ankara.jpeg",
    alt: "Tailored Ankara and dyed cotton garment showing aligned print motifs",
  },
  {
    number: "04",
    origin: "Bias-cut finish",
    title: "Silk & satin drape",
    note: "Fluid mulberry silk and heavy satin cut on the bias so the fabric moves cleanly with the body.",
    src: "/lookbook/terracotta-satin.jpeg",
    alt: "Terracotta satin midi dress with draped waist detail",
  },
];

export function SiteCraft() {
  return (
    <section id="craft" aria-label="Material and craft">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionRule label="Material & craft." />

        <div className="mx-auto max-w-[1160px] pb-20 pt-10 md:pb-28 md:pt-14">
          <Reveal className="grid gap-4 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[clamp(2rem,4vw,3.125rem)] leading-[1.06] text-ink md:col-span-7">
              The cloth comes first.
            </h2>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-ink-muted md:col-span-5 md:justify-self-end">
              Every piece begins with provenance — hand-loomed Aso Oke, dyed
              cotton, fluid silk, and beadwork finished in Lagos.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
            {CRAFTS.map((craft, index) => (
              <ImageCurtain key={craft.title} delay={index * 0.08}>
                <Link
                  href="/lookbook"
                  aria-label={`${craft.title} — explore in lookbook`}
                  className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl border border-hairline bg-paper-deep transition-colors duration-500 hover:border-accent/60"
                >
                  <Image
                    src={craft.src}
                    alt={craft.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />

                  {/* Deep pitch-black gradient scrim for crisp legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 transition-opacity duration-500 group-hover:from-black/95 group-hover:via-black/60"
                  />

                  {/* Top-left index badge */}
                  <span className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.2em] text-ink/80 tabular-nums">
                    {craft.number}
                  </span>

                  {/* Bottom callout */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-accent-text">
                      {craft.origin}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl text-ink">
                      {craft.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-ink/90">
                      {craft.note}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-forest transition-transform duration-300 group-hover:translate-x-1">
                      <span>Explore pieces</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </ImageCurtain>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
