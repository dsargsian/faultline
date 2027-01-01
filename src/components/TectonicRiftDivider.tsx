"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface TectonicRiftDividerProps {
  label?: string;
}

export function TectonicRiftDivider({ label }: TectonicRiftDividerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0.05, 0.58], [0, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0.05, 0.5, 0.9], [0.2, 1, 0.45]);

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden bg-[#07080A] py-2"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 28"
        fill="none"
        preserveAspectRatio="none"
        className="h-7 w-full"
      >
        {/* Base subtle fracture line */}
        <path
          d="M0 14 L220 14 L245 8 L280 20 L315 11 L345 14 L680 14 L710 6 L742 22 L778 9 L805 14 L1120 14 L1150 9 L1185 19 L1215 14 L1440 14"
          stroke="#1C232F"
          strokeWidth="1.2"
        />
        {/* Scroll-drawn luminous tectonic crack */}
        <motion.path
          d="M0 14 L220 14 L245 8 L280 20 L315 11 L345 14 L680 14 L710 6 L742 22 L778 9 L805 14 L1120 14 L1150 9 L1185 19 L1215 14 L1440 14"
          stroke="#E2FF32"
          strokeWidth="1.8"
          strokeLinecap="square"
          style={{ pathLength, opacity: glowOpacity }}
        />
      </svg>
      {label && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded border border-[#1F2632] bg-[#07080A] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#78859A]">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
