"use client";

/* Hallmark · component: contact — split inquiry form + WhatsApp prefill + Lekki studio card & deferred map ("Contact & booking.") · editorial · tokens: Oge Atelier
 * form validates locally and offers instant WhatsApp prefill with the entered fields; map iframe is lazy-loaded and styled grayscale to stay in palette
 * a11y: explicit label/id pairing, >=44px targets, aria-live confirmation region, focus-visible outlines
 */

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { waLink } from "@/lib/whatsapp";

const OUTFIT_TYPES = [
  "Bespoke outfit",
  "Bridal & wedding attire",
  "Ready-to-Wear",
  "Aso Ebi group order",
  "Corporate & uniform wear",
];

const BUDGET_RANGES = [
  "Under ₦100,000",
  "₦100,000 – ₦300,000",
  "₦300,000 – ₦600,000",
  "₦600,000+",
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Pinterest", href: "https://pinterest.com" },
];

export function SiteContact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [outfitType, setOutfitType] = useState(OUTFIT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsAppUrl = () => {
    const parts = [
      `Hello Oge Atelier, I'd like to enquire about ${outfitType}.`,
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      eventDate ? `Event date: ${eventDate}` : null,
      budget ? `Budget: ${budget}` : null,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ].filter(Boolean);

    return waLink(parts.join("\n"));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" aria-label="Contact and booking">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex items-center gap-4 pt-20 md:pt-28">
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink">
            Contact &amp; booking.
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
        </div>

        <div className="mx-auto max-w-[1160px] pb-20 pt-10 md:pb-28 md:pt-14">
          {/* Editorial lead */}
          <div className="grid gap-4 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[clamp(2rem,4vw,3.125rem)] leading-[1.06] text-ink md:col-span-7">
              Book a fitting or start a custom brief.
            </h2>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-ink-muted md:col-span-5 md:justify-self-end">
              Share your event date and what you have in mind — we reply within
              24 hours, and usually much faster on WhatsApp.
            </p>
          </div>

          {/* Split layout: Form left (7 cols), Studio card + map right (5 cols) */}
          <div className="mt-12 grid items-start gap-12 md:mt-16 md:grid-cols-12 md:gap-14">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 md:col-span-7"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Full name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Adaeze Okafor"
                    className="mt-2 w-full border-b border-hairline bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="+234 800 000 0000"
                    className="mt-2 w-full border-b border-hairline bg-transparent py-3 text-[15px] tabular-nums text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full border-b border-hairline bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-date"
                    className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Event date (optional)
                  </label>
                  <input
                    id="contact-date"
                    name="eventDate"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-2 w-full border-b border-hairline bg-transparent py-3 text-[15px] tabular-nums text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-outfit"
                    className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Outfit type
                  </label>
                  <select
                    id="contact-outfit"
                    name="outfitType"
                    value={outfitType}
                    onChange={(e) => setOutfitType(e.target.value)}
                    className="mt-2 w-full border-b border-hairline bg-paper py-3 text-[15px] text-ink focus:border-ink focus:outline-none"
                  >
                    {OUTFIT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Budget range
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-2 w-full border-b border-hairline bg-paper py-3 text-[15px] tabular-nums text-ink focus:border-ink focus:outline-none"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                >
                  Notes &amp; inspiration
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your fabric preference, silhouette, or whether you'd like a Lekki fitting..."
                  className="mt-2 w-full resize-y border-b border-hairline bg-transparent py-3 text-[15px] leading-relaxed text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                />
              </div>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="border-l-2 border-forest bg-paper-deep px-5 py-4 text-[14px] leading-relaxed text-ink"
                >
                  <p className="font-medium text-forest">
                    Thank you — we&apos;ll reply within 24 hours. It&apos;s
                    usually faster.
                  </p>
                  <p className="mt-1 text-ink-muted">
                    Want an immediate response? Send these details straight to
                    our WhatsApp desk below.
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 bg-ink px-7 text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-forest active:translate-y-px"
                >
                  <span>Send inquiry</span>
                  <span aria-hidden="true">→</span>
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-ink/25 bg-transparent px-6 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-forest hover:text-forest"
                >
                  <HugeiconsIcon
                    icon={WhatsappIcon}
                    size={18}
                    strokeWidth={1.8}
                    className="text-wa"
                  />
                  <span>Or continue on WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </form>

            {/* Studio card + deferred grayscale map */}
            <aside className="rounded-xl bg-paper-deep p-6 md:col-span-5 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent-text">
                The studio
              </p>
              <h3 className="mt-3 font-display text-2xl text-ink md:text-[1.75rem]">
                Lekki, Lagos
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                Private fittings and fabric consultations are held by
                appointment.
              </p>

              <dl className="mt-6 divide-y divide-hairline border-t border-hairline">
                <div className="py-3.5">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Address
                  </dt>
                  <dd className="mt-1 flex items-baseline justify-between gap-4 text-sm text-ink">
                    <span>Lekki Phase 1, Lagos</span>
                    <a
                      href="https://maps.google.com/?q=Lekki+Phase+1+Lagos"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] uppercase tracking-[0.14em] text-forest underline decoration-forest/40 underline-offset-4 hover:text-ink"
                    >
                      Maps ↗
                    </a>
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Hours
                  </dt>
                  <dd className="text-right text-sm tabular-nums text-ink">
                    Mon–Sat · 9:00 – 18:00
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    WhatsApp
                  </dt>
                  <dd className="text-right text-sm tabular-nums text-ink">
                    <a
                      href={waLink("Hello Oge Atelier, I'd like to book a fitting.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-forest"
                    >
                      Message the studio ↗
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-5">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-forest transition-colors hover:text-ink"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>

              <div className="mt-5 overflow-hidden rounded-lg border border-hairline bg-paper">
                <iframe
                  title="Oge Atelier Lekki Lagos map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=3.445%2C6.425%2C3.495%2C6.460&layer=mapnik"
                  loading="lazy"
                  className="h-44 w-full border-0 invert-[0.92] hue-rotate-180 grayscale contrast-90 opacity-85"
                />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
