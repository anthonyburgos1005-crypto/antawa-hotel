"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Desplazamiento suave respecto al scroll. `fuerza` en píxeles. */
export function Parallax({
  children,
  fuerza = 60,
  className,
}: {
  children: ReactNode;
  fuerza?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reducido ? [0, 0] : [fuerza, -fuerza]);
  return (
    <div ref={ref} className={className}>
      <m.div style={{ y }}>{children}</m.div>
    </div>
  );
}
