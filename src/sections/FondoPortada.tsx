"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

export function FondoPortada({ children }: { children: ReactNode }) {
  const reducido = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], reducido ? [0, 0] : [0, 180]);
  return (
    <m.div style={{ y }} className="absolute inset-0">
      {children}
    </m.div>
  );
}
