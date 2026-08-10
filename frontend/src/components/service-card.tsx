"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DuotonePhoto } from "@/components/duotone-photo";

// Deliberately more "showy" than the rest of the site's motion (which stays subtle) —
// a bespoke tilt/zoom/glow interaction is the kind of hand-crafted detail generic
// template sites never bother with, which itself helps this grid not read as AI-slop.
const SPRING = { stiffness: 300, damping: 20 };

export function ServiceCard({
  href,
  name,
  shortDescription,
  photoSrc,
  icon,
}: {
  href: string;
  name: string;
  shortDescription: string;
  photoSrc: string;
  /** Pre-rendered icon element (not a component reference — this crosses the
   * server/client boundary from a server-rendered page, and only serialized React
   * elements survive that trip, not raw function/component references). */
  icon: ReactNode;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, SPRING);
  const smoothRotateY = useSpring(rotateY, SPRING);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 12);
    rotateX.set(py * -12);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
    >
      <Link href={href} className="block">
        <motion.div
          style={{ rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: "preserve-3d" }}
          variants={{
            rest: { y: 0, boxShadow: "0 1px 2px color-mix(in oklch, var(--foreground) 6%, transparent)" },
            hover: { y: -10, boxShadow: "0 30px 60px -15px color-mix(in oklch, var(--primary) 45%, transparent)" },
          }}
          transition={SPRING}
          className="overflow-hidden rounded-3xl border border-border bg-card"
        >
          <div className="relative aspect-[3/2] overflow-hidden">
            <motion.div
              variants={{ rest: { scale: 1 }, hover: { scale: 1.18 } }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <DuotonePhoto
                src={photoSrc}
                alt={`${name} (illustrative image)`}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                objectPosition="center 22%"
              />
            </motion.div>
            <motion.div
              variants={{ rest: { opacity: 0 }, hover: { opacity: 0.85 } }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-primary via-primary/10 to-transparent"
              aria-hidden
            />
            <motion.div
              variants={{ rest: { scale: 1, rotate: 0, y: 0 }, hover: { scale: 1.15, rotate: -6, y: -4 } }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              style={{ transform: "translateZ(40px)" }}
              className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-card text-primary shadow-lg"
            >
              {icon}
            </motion.div>
          </div>

          <div className="p-5">
            <h3 className="font-heading text-lg font-semibold">{name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{shortDescription}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Learn more
              <motion.span
                variants={{ rest: { x: 0 }, hover: { x: 6 } }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="inline-flex"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </motion.span>
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
