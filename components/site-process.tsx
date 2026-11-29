"use client";

/* Hallmark · component: process — asymmetric editorial step sequence + atelier terms card ("How it works.") · editorial · tokens: Oge Atelier
 * left column holds a summary card (deposit, timeline, fittings, delivery + WhatsApp CTA); right column holds the 4 cascading steps
 * a11y: ordered list semantics, >=44px CTA target, tabular numerals
 */

import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { Reveal, SectionRule } from "@/components/motion-primitives";
import { waLink } from "@/lib/whatsapp";

const STEPS = [
  {
    tag: "Step 01 · Consultation",
    title: "Choose a style",
    body: "Pick a look from the collections or bring your own reference. We agree on fabric, cut, and a fixed quote before anything is cut.",
  },
  {
    tag: "Step 02 · Sizing",
    title: "Send your measurements",
    body: "Visit the atelier in Lekki for a fitting, or send a current measurement chart. We confirm every number before drafting your pattern.",
  },
  {
    tag: "Step 03 · Booking",
    title: "Pay the 50% deposit",
    body: "We start once the 50% deposit is paid — the balance on delivery. Your slot in the workroom is booked at payment.",
  },
  {
    tag: "Step 04 · Handover",
    title: "Delivery or collection",
    body: "Delivery in Lagos and tracked nationwide or international shipping, or collect from the studio. Fittings are included along the way.",
  },
];

const TERMS = [
  { label: "Deposit", value: "50% to begin · 50% on delivery" },
  { label: "Bespoke lead time", value: "2–4 weeks (6–8 for bridal)" },
  { label: "Fittings", value: "Included · Alterations at handover" },
  { label: "Shipping", value: "Lagos, nationwide & worldwide" },
];

const START_ORDER_URL = waLink(
  "Hello Oge Atelier, I'd like to start a custom order.",
);

export function SiteProcess() {
  return (
    <section id="process" aria-label="How it works">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionRule label="How it works." />

        <div className="mx-auto max-w-[1160px] pb-20 pt-10 md:pb-28 md:pt-14">
          {/* Editorial lead */}
          <Reveal className="grid gap-4 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[clamp(2rem,4vw,3.125rem)] leading-[1.06] text-ink md:col-span-7">
              From first sketch to final fitting.
            </h2>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-ink-muted md:col-span-5 md:justify-self-end">
              Four clear steps from Lagos to wherever you are — with fittings
              and alterations built into every commission.
            </p>
          </Reveal>

          {/* Asymmetric 12-col body: Terms card left, 4 steps right */}
          <div className="mt-12 grid items-start gap-10 md:mt-16 md:grid-cols-12 md:gap-14">
            <Reveal className="md:col-span-5">
              <aside className="rounded-xl border border-hairline bg-paper-deep p-6 md:p-8">
                <p className="text-[11px] uppercase tracking-[0.18em] text-accent-text">
                  Atelier terms
                </p>
                <h3 className="mt-3 font-display text-2xl leading-snug text-ink md:text-[1.75rem]">
                  No guesswork on fit or price.
                </h3>

                <dl className="mt-6 divide-y divide-hairline border-t border-hairline">
                  {TERMS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <dt className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        {item.label}
                      </dt>
                      <dd className="text-right text-sm tabular-nums text-ink">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7">
                  <a
                    href={START_ORDER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-ink px-6 text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-forest active:translate-y-px"
                  >
                    <HugeiconsIcon
                      icon={WhatsappIcon}
                      size={18}
                      strokeWidth={1.8}
                      className="text-wa"
                    />
                    <span>Start your order</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </div>
              </aside>
            </Reveal>

            <ol className="divide-y divide-hairline border-y border-hairline md:col-span-7">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <Reveal
                    delay={index * 0.08}
                    y={16}
                    className="group grid gap-3 py-7 transition-colors duration-300 hover:bg-ink/[0.02] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-2"
                  >
                    <span className="font-display text-2xl tabular-nums text-accent-text transition-transform duration-300 group-hover:translate-x-1 sm:col-span-2">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="sm:col-span-10">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                        {step.tag}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl text-ink md:text-[1.75rem]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 max-w-[54ch] text-[15px] leading-relaxed text-ink-muted">
                        {step.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
