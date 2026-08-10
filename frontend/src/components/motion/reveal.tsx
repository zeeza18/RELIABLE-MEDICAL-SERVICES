"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

// Shared timing so every animated element on the site feels like one system rather
// than a grab-bag of different easing/duration choices.
const EASE = [0.16, 1, 0.3, 1] as const; // brisk start, gentle settle — no bounce
const DISTANCE = 16; // px — small enough to read as "settling in", not sliding across the page

const fadeUp: Variants = {
  hidden: { opacity: 0, y: DISTANCE },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/**
 * Fades + slides an element in once, either on mount (for above-the-fold content
 * like the hero) or the first time it scrolls into view. Reduced-motion users get
 * the animation disabled globally via <MotionConfig reducedMotion="user"> in layout.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  onViewport = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** false = animate immediately on mount instead of waiting for scroll (use for hero/above-the-fold content) */
  onViewport?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      variants={fadeUp}
      transition={{ delay }}
      {...(onViewport
        ? { whileInView: "visible", viewport: { once: true, margin: "-80px" } }
        : { animate: "visible" })}
    >
      {children}
    </motion.div>
  );
}

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/** Wraps a group of <StaggerItem> children so they reveal in sequence, not all at once. */
export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
