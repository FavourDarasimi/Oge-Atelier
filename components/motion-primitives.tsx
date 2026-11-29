"use client";

/* Hallmark · component: motion-primitives — luxury editorial scroll & hover motion primitives · tokens: Oge Atelier
 * uses motion/react with MotionConfig reducedMotion="user" in root layout
 * ease: [0.22, 1, 0.36, 1] (quintic-out editorial settle — calm, never bouncy)
 */

import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import type { ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] bg-accent pointer-events-none"
    />
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionRule({
  label,
  className = "pt-20 md:pt-28",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <motion.p
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="text-[11px] uppercase tracking-[0.2em] text-ink"
      >
        {label}
      </motion.p>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
        style={{ transformOrigin: "left" }}
        className="h-px flex-1 bg-hairline"
      />
    </div>
  );
}

export function ImageCurtain({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0%)", scale: 1.04 }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
