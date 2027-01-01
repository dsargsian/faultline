"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Clock,
  ExternalLink,
  Lock,
  ShieldCheck,
  Sliders,
  UserCheck,
} from "lucide-react";
import { PROTOCOL_CONFIG } from "@/config/protocol";
import { FaultLogo } from "./FaultLogo";

const PILLARS = [
  {
    title: "Sells fuel the bounce instead of killing the chart.",
    body: "On standard coins, every red candle drains morale. On FAULTLINE, sell volume literally fills the Fault Chamber and tightens the rupture trigger — turning dumps into counter-buy energy.",
  },
  {
    title: "Dip-holders get paid. Paperhands & Sybils get filtered.",
    body: "Aftershock rewards aren't random airdrops to bots. Only wallets that bought or held through the red drawdown for at least 60 seconds with prior on-chain history qualify.",
  },
  {
    title: "The hype can leave. The Bedrock stays.",
    body: "Even during quiet weeks, 35% of every fee stays permanently in the Bedrock Vault. Combined with 50% quake burns, each surviving token claims a larger slice over time.",
  },
];

const BREAKERS = [
  {
    icon: Sliders,
    code: "GUARD 01",
    title: "35% Single-Quake Cap",
    desc: "A single rupture can never deploy more than 35% of the Fault Chamber, preventing whales from bait-draining the entire reserve in one move.",
  },
  {
    icon: Clock,
    code: "GUARD 02",
    title: "180s Recharge Cooldown",
    desc: "A mandatory 3-minute seismic cooldown separates major ruptures so MEV bots cannot wash-trade the trigger in back-to-back blocks.",
  },
  {
    icon: ShieldCheck,
    code: "GUARD 03",
    title: "-25% Macro-Crash Brake",
    desc: "If the token drops more than 25% inside one hour during a market-wide panic, active quakes pause automatically to preserve Chamber SOL.",
  },
  {
    icon: UserCheck,
    code: "GUARD 04",
    title: "60s Hold + Aged Wallet",
    desc: "Aftershock rewards verify 60 seconds of uninterrupted holding and pre-launch/aged Solana activity so fresh burner wallets can't farm payouts.",
  },
];

export function SafetyAndFooter() {
  return (
    <>
      {/* Pillars + Hardcoded Circuit Breakers */}
      <section
        id="safety"
        className="border-b border-[#1F2632] bg-[#07080A] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Why It's Different */}
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#E2FF32]">
              04 // Why It&apos;s Different &amp; Safety Rails
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl">
              Built to survive real Solana chaos
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLARS.map((p, idx) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="instrument-panel rounded-md p-6 transition-colors hover:border-[#E2FF32]/45"
              >
                <div className="font-mono text-[11px] text-[#E2FF32]">
                  // 0{idx + 1}
                </div>
                <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#F3F6FA]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9BA7BA]">
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Hardcoded Circuit Breakers */}
          <div className="mt-14">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#C6D0DF]">
                <Lock className="h-4 w-4 text-[#38F2D1]" />
                Hardcoded Circuit Breakers
              </div>
              <span className="font-mono text-[11px] text-[#78859A]">
                Zero silent changes · All vault wallets public on Solscan
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BREAKERS.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={b.code}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -2 }}
                    className="rounded border border-[#1F2632] bg-[#0B0E13] p-5 transition-colors hover:border-[#38F2D1]/45"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-[#38F2D1]">
                        {b.code}
                      </span>
                      <Icon className="h-4 w-4 text-[#8592A6]" />
                    </div>
                    <h4 className="mt-3 font-display text-lg font-semibold text-[#F3F6FA]">
                      {b.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#8E9BAF]">
                      {b.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Radical Transparency Footer */}
      <footer className="bg-[#050608] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-[#1A212C] pb-10 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <FaultLogo className="h-8 w-8" />
              <div>
                <div className="font-display text-lg font-bold tracking-[0.12em] text-[#F3F6FA]">
                  {PROTOCOL_CONFIG.name}{" "}
                  <span className="font-mono text-xs text-[#E2FF32]">
                    {PROTOCOL_CONFIG.ticker}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-[#78859A]">
                  {PROTOCOL_CONFIG.taglinePrimary} {PROTOCOL_CONFIG.taglineAccent}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <a
                href={PROTOCOL_CONFIG.links.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-[#E2FF32] px-4 py-2 font-semibold uppercase tracking-[0.06em] text-[#07080A] transition-colors hover:bg-[#ecff66]"
              >
                Buy on pump.fun
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROTOCOL_CONFIG.links.dexscreenerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#1F2632] bg-[#0D1016] px-3.5 py-2 text-[#C6D0DF] transition-colors hover:border-[#344055] hover:text-white"
              >
                Dexscreener
              </a>
              <a
                href={PROTOCOL_CONFIG.links.solscanChamberUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#1F2632] bg-[#0D1016] px-3.5 py-2 text-[#C6D0DF] transition-colors hover:border-[#344055] hover:text-white"
              >
                Solscan Vault
              </a>
              <a
                href={PROTOCOL_CONFIG.links.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#1F2632] bg-[#0D1016] px-3.5 py-2 text-[#C6D0DF] transition-colors hover:border-[#344055] hover:text-white"
              >
                X / Twitter
              </a>
              <a
                href={PROTOCOL_CONFIG.links.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#1F2632] bg-[#0D1016] px-3.5 py-2 text-[#C6D0DF] transition-colors hover:border-[#344055] hover:text-white"
              >
                Telegram
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 font-mono text-[11px] leading-relaxed text-[#647187] md:flex-row">
            <p className="max-w-3xl">
              <strong className="text-[#8E9BAF]">Plain-English Risk Notice:</strong>{" "}
              {PROTOCOL_CONFIG.ticker} is an experimental Solana token mechanism.
              Nothing on this site is financial advice or a promise of profit,
              price stability, or buyback outcomes. Automated fee engines depend
              strictly on real on-chain trading volume; if volume stops, fees
              stop. Never put in more than you are prepared to lose completely.
            </p>
            <div className="shrink-0 text-[#556175]">
              SOLANA // {PROTOCOL_CONFIG.name}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
