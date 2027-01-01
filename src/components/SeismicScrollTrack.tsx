"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useVelocity } from "motion/react";

export function SeismicScrollTrack() {
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });
  const scrollVelocity = useVelocity(scrollY);

  const [depthKm, setDepthKm] = useState("0.0");
  const [tremorIntensity, setTremorIntensity] = useState(0);

  useEffect(() => {
    const unsubProgress = scrollYProgress.on("change", (v) => {
      setDepthKm((v * 12.4).toFixed(1));
    });
    const unsubVel = scrollVelocity.on("change", (v) => {
      const norm = Math.min(1, Math.abs(v) / 2400);
      setTremorIntensity(norm);
    });
    return () => {
      unsubProgress();
      unsubVel();
    };
  }, [scrollYProgress, scrollVelocity]);

  return (
    <>
      {/* Top hairline seismic progress bar across entire viewport */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#38F2D1] via-[#E2FF32] to-[#FF3B5C] shadow-[0_0_12px_rgba(226,255,50,0.85)]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* Right-edge floating geophysical depth & velocity telemetry rail (xl screens) */}
      <div
        className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded border border-[#1F2632]/80 bg-[#080A0E]/80 px-1.5 py-3 backdrop-blur-sm xl:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#78859A]">
          DEPTH
        </span>
        <span className="font-mono text-[10px] font-semibold text-[#E2FF32]">
          {depthKm}km
        </span>

        {/* Vertical fissure gauge */}
        <div className="relative h-32 w-1 overflow-hidden rounded-full bg-[#1A212D]">
          <motion.div
            className="absolute top-0 left-0 right-0 origin-top rounded-full bg-[#E2FF32] shadow-[0_0_10px_#E2FF32]"
            style={{ height: "100%", scaleY: smoothProgress }}
          />
        </div>

        {/* Live scroll-velocity seismic vibration bars */}
        <div className="mt-1 flex items-end gap-[2px] h-4">
          {[0.55, 1.0, 0.72].map((mult, idx) => {
            const hPct = Math.max(
              18,
              Math.min(100, 20 + tremorIntensity * 80 * mult)
            );
            return (
              <span
                key={idx}
                className={`w-[3px] rounded-xs transition-all duration-100 ${
                  tremorIntensity > 0.45 ? "bg-[#FF3B5C]" : "bg-[#38F2D1]"
                }`}
                style={{ height: `${hPct}%` }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
