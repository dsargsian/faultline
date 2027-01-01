"use client";

import React from "react";
import { motion } from "motion/react";
import { PROTOCOL_CONFIG } from "@/config/protocol";

const STEPS = [
  {
    num: "01",
    title: "Every trade splits fees between Chamber & Bedrock",
    body: "Every buy and sell routes trading/creator fees automatically on Solana. 65% charges the Fault Chamber (active buyback fuel). 35% flows permanently into the Bedrock Vault — never spent on quakes, only compounding the hard floor.",
    math: "Example: 100 SOL volume -> 1.0 SOL fee -> 0.65 SOL Chamber + 0.35 SOL Bedrock",
    dotColor: "bg-[#E2FF32]",
  },
  {
    num: "02",
    title: "Red candles build measurable tectonic pressure",
    body: "Normal memecoins bleed out slowly until buyers vanish. On FAULTLINE, every sell injects measurable stress into the live fault gauge. Once drawdown hits -4.0% or net sells cross 15 SOL, the status flips from CHARGING to CRITICAL.",
    math: "Pressure Gauge: 0% (Calm) -> 80% (Critical Alert) -> 100% (Rupture Armed)",
    dotColor: "bg-[#FF3B5C]",
  },
  {
    num: "03",
    title: "The Quake fires an atomic sweep, burns half, pays the rest",
    body: "At 100% pressure, the Fault Chamber ruptures in a single transaction (capped at 35% of chamber SOL so no single whale can drain it). It sweeps $FAULT off the market: 50% goes straight to the burn address forever, and 50% funds Aftershock payouts.",
    math: "Example: 14 SOL Quake -> 7 SOL burned permanently + 7 SOL distributed to dip-holders",
    dotColor: "bg-[#E2FF32]",
  },
  {
    num: "04",
    title: "Holders who stood in the dip collect Aftershocks",
    body: "Aftershock rewards only unlock for wallets that bought (>= 0.15 SOL) or held through the red candle and stayed in for a 60-second seismic stability window. Fresh zero-history Sybil wallets are automatically filtered out.",
    math: "Anti-Sybil Check: Pre-existing wallet history + 60s uninterrupted hold",
    dotColor: "bg-[#38F2D1]",
  },
];

const SPECS = [
  {
    label: "RUPTURE TRIGGER",
    value: `-${PROTOCOL_CONFIG.params.ruptureDrawdownPercent.toFixed(1)}% or ${PROTOCOL_CONFIG.params.ruptureSellStreakSol} SOL`,
    detail: "Local drawdown or net sell streak",
  },
  {
    label: "FEE ROUTING",
    value: `${PROTOCOL_CONFIG.params.chamberSharePercent}% / ${PROTOCOL_CONFIG.params.bedrockSharePercent}%`,
    detail: "Fault Chamber vs. Permanent Bedrock",
  },
  {
    label: "QUAKE OUTPUT",
    value: `${PROTOCOL_CONFIG.params.burnSplitPercent}% Burn / ${PROTOCOL_CONFIG.params.aftershockSplitPercent}% Paid`,
    detail: "Deflationary burn + dip-holder rewards",
  },
  {
    label: "HOLD & ANTI-SYBIL",
    value: `${PROTOCOL_CONFIG.params.holdWindowSeconds} sec · >= ${PROTOCOL_CONFIG.params.minQualifyingBuySol} SOL`,
    detail: "Aged wallet filter required",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-b border-[#1F2632] bg-[#07080A] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#E2FF32]">
            02 // Mechanical Engine
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl">
            How the Faultline loop works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9BA7BA] sm:text-base">
            Four deterministic rules. No vague AI buzzwords, no hidden team
            skims — just creator fees turned into automated seismic pressure and
            verifiable floor backing.
          </p>
        </div>

        {/* 4-Step Wildfire-inspired crisp numbered list with staggered tectonic reveals */}
        <div className="mt-10 divide-y divide-[#1F2632] border-y border-[#1F2632]">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-[#0B0E14]/70 md:grid-cols-12 md:items-start md:px-4"
            >
              <div className="flex items-center gap-3 md:col-span-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${step.dotColor} shadow-[0_0_12px_currentColor]`}
                />
                <span className="font-mono text-sm font-semibold tracking-widest text-[#8592A6]">
                  STEP {step.num}
                </span>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-display text-xl font-semibold text-[#F3F6FA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9BA7BA]">
                  {step.body}
                </p>
              </div>

              <div className="md:col-span-4 md:flex md:justify-end">
                <div className="w-full rounded border border-[#1F2632] bg-[#0D1016] px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-[#C6D0DF] md:max-w-xs">
                  {step.math}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2x2 Parameter Grid (Wildfire-inspired clean spec box) */}
        <div className="mt-10 grid grid-cols-1 border-l border-t border-[#1F2632] sm:grid-cols-2 lg:grid-cols-4">
          {SPECS.map((spec, idx) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-b border-r border-[#1F2632] bg-[#0C0F14] p-5 transition-colors hover:bg-[#10151E]"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78859A]">
                {spec.label}
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-[#E2FF32]">
                {spec.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#8592A6]">
                {spec.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
