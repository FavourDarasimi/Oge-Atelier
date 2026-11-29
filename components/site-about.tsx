/* Hallmark · component: about — split editorial diptych + staggered atelier workshop photos · editorial · tokens: Oge Atelier
 * portrait + two-paragraph founder story + sign-off + staggered workshop diptych + Lekki appointment link
 * a11y: semantic section & heading hierarchy, >=44px link target, lazy-loaded below-fold images
 */

import Image from "next/image";
import { waLink } from "@/lib/whatsapp";

const APPOINTMENT_URL = waLink(
  "Hello Oge Atelier, I'd like to book a private appointment at the Lekki studio.",
);

export function SiteAbout() {
  return (
    <section
      id="about"
      aria-label="About the designer"
      className="bg-paper-deep"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex items-center gap-4 pt-20 md:pt-28">
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink">
            The designer.
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
        </div>

        <div className="pb-20 pt-12 md:pb-28 md:pt-16">
          <div className="mx-auto grid max-w-[1160px] items-start gap-10 md:grid-cols-12 md:gap-14">
            {/* Portrait column */}
            <figure className="md:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-paper">
                <Image
                  src="/services/bespoke.jpeg"
                  alt="Hands pinning a calico toile on a dress form inside the Oge Atelier workroom in Lagos"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Inside the Lekki workroom · Calico fitting
              </figcaption>
            </figure>

            {/* Editorial story column */}
            <div className="md:col-span-7 md:pt-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent-text">
                Oge Atelier · Lagos
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.125rem)] leading-[1.08] text-ink">
                Cut by hand, built to fit one body.
              </h2>

              <div className="mt-6 max-w-[58ch] space-y-5 text-[17px] leading-relaxed text-ink">
                <p>
                  I started Oge Atelier in Lagos with a single cutting table and
                  a quiet rule: every garment should honour the person wearing
                  it, not just the occasion. Trained in pattern drafting and
                  traditional Nigerian dressmaking, we work slowly with Aso Oke,
                  silk satin, wax print, and hand-beaded lace.
                </p>
                <p className="text-ink-muted">
                  Nothing leaves the workroom until the line is{" "}
                  <em className="italic text-ink">yours</em>. Whether it is a
                  bridal train fitted over weeks or a tailored two-piece shipped
                  abroad, every seam is drafted to your measurements and
                  finished by hand.
                </p>
              </div>

              {/* Typed sign-off */}
              <div className="mt-8 border-t border-hairline pt-6">
                <p className="font-display text-xl text-ink">
                  Oge — Founder, Lagos
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                    Lekki, Lagos · By appointment
                  </span>
                  <a
                    href={APPOINTMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                  >
                    Book a studio visit
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Staggered atelier workshop diptych */}
          <div className="mx-auto mt-14 grid max-w-[1160px] items-start gap-8 md:mt-20 md:grid-cols-12 md:gap-10">
            <figure className="md:col-span-5 md:col-start-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-paper">
                <Image
                  src="/services/bridal.jpeg"
                  alt="Beaded bridal gown and veil hanging on a rail in the sunlit Lagos studio"
                  fill
                  sizes="(min-width: 768px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>

            <figure className="md:col-span-4 md:mt-14">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-paper">
                <Image
                  src="/collections/aso-oke.jpeg"
                  alt="Hand-woven Aso Oke fabric prepared for bespoke tailoring"
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Hand-woven Aso Oke &amp; beadwork
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
