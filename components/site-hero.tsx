"use client";

/* Hallmark · component: hero — typographic hero + arched rainbow gallery (featured collections) · editorial · tokens: Oge Atelier
 * staggered editorial entrance on mount; arched tiles cascade into their rainbow curve and lift smoothly on hover
 * a11y: CTAs 48px, single-line labels; arches are links; respects MotionConfig reducedMotion="user"
 */

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { CollectionsDeck } from "@/components/collections-deck";
import { EDITORIAL_EASE } from "@/components/motion-primitives";
import { COLLECTIONS } from "@/lib/collections";

const CENTER = (COLLECTIONS.length - 1) / 2;

export function SiteHero() {
  return (
    <>
      <section
        aria-label="Introduction"
        className="px-5 pb-2 pt-16 text-center md:pt-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: EDITORIAL_EASE }}
          className="text-[11px] uppercase tracking-[0.2em] text-accent-text"
        >
          Lagos · Made-to-Measure
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EDITORIAL_EASE }}
          className="text-balance mx-auto mt-5 max-w-[18ch] font-display text-[clamp(2.75rem,6.5vw,5.75rem)] font-normal leading-[1.04] text-ink"
        >
          Bespoke Nigerian fashion, made to fit you.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26, ease: EDITORIAL_EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          <Link
            href="/#collections"
            className="flex h-12 items-center justify-center bg-ink px-7 text-center text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-forest active:translate-y-px"
          >
            View Collections
          </Link>
          <Link
            href="/#contact"
            className="nav-link inline-flex h-12 items-center justify-center text-[11px] uppercase tracking-[0.16em] text-ink"
          >
            Book a Fitting →
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.38, ease: EDITORIAL_EASE }}
          className="mt-10 text-[11px] uppercase tracking-[0.18em] text-ink-muted"
        >
          Bespoke · Bridal · Aso Oke · Ready-to-Wear · Corporate
        </motion.p>
      </section>

      <section
        id="collections"
        aria-label="Featured collections"
        className="pb-6 md:pb-8"
      >
        <div className="w-full px-5 pb-8 md:px-10 md:pb-12">
          <ul className="mx-auto hidden w-full items-end justify-center gap-4 [--arc:16px] lg:flex lg:[--arc:22px]">
            {COLLECTIONS.map((collection, index) => {
              const dip = Math.abs(index - CENTER) - 0.5;
              return (
                <li
                  key={collection.name}
                  style={{ "--n": dip } as CSSProperties}
                  className="min-w-0 flex-1 lg:max-w-[220px] [transform:translateY(calc(var(--arc)*var(--n)*var(--n)))]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.22 + index * 0.07,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href="/lookbook"
                      aria-label={`${collection.name} — view the collection`}
                      className="group block transition-transform duration-500 ease-out hover:-translate-y-2.5"
                    >
                      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-t-[110px] border border-hairline bg-paper-deep transition-colors duration-500 group-hover:border-accent/60">
                        <Image
                          src={collection.src}
                          alt={collection.alt}
                          fill
                          sizes="(min-width: 1024px) 220px, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                        <span className="absolute inset-x-3 bottom-4 text-center text-[10px] uppercase tracking-[0.18em] text-ink opacity-0 transition-all duration-500 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
                          {collection.name}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </ul>
          <CollectionsDeck />
        </div>
      </section>
    </>
  );
}
