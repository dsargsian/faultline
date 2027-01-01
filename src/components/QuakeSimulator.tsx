"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Flame,
  RotateCcw,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import { EnginePhase, PROTOCOL_CONFIG } from "@/config/protocol";

interface SimPoint {
  step: number;
  withEngine: number;
  withoutEngine: number;
  event?: "QUAKE" | "BREAKER" | "SELL" | "BUY" | "FEE";
}

interface SimLogEntry {
  id: number;
  step: number;
  tag: "QUAKE" | "BREAKER" | "SELL" | "BUY" | "FEE" | "INIT";
  message: string;
}

interface SimState {
  chamberSol: number;
  bedrockUsd: number;
  pressurePct: number;
  phase: EnginePhase;
  burnedTokens: number;
  aftershockSol: number;
  quakesFired: number;
  breakerActive: boolean;
  points: SimPoint[];
  logs: SimLogEntry[];
}

function createInitialSim(chamberSol: number): SimState {
  return {
    chamberSol,
    bedrockUsd: Math.round(chamberSol * 95),
    pressurePct: 30,
    phase: "CHARGING",
    burnedTokens: 0,
    aftershockSol: 0,
    quakesFired: 0,
    breakerActive: false,
    points: [
      { step: 0, withEngine: 100, withoutEngine: 100 },
      { step: 1, withEngine: 102, withoutEngine: 102 },
    ],
    logs: [
      {
        id: 1,
        step: 0,
        tag: "INIT",
        message: `Sandbox armed with ${chamberSol} SOL in the Fault Chamber. Smash sell buttons below to watch the engine counter-fire.`,
      },
    ],
  };
}

export function QuakeSimulator() {
  const [presetSol, setPresetSol] = useState<number>(25);
  const [sim, setSim] = useState<SimState>(() => createInitialSim(25));

  const resetWithPreset = (capital: number) => {
    setPresetSol(capital);
    setSim(createInitialSim(capital));
  };

  const applyAction = (
    type: "SELL_10" | "SELL_45" | "BUY_30" | "FEES_5" | "CRASH_30"
  ) => {
    setSim((prev) => {
      const last = prev.points[prev.points.length - 1];
      const nextStep = last.step + 1;
      let withPrice = last.withEngine;
      let withoutPrice = last.withoutEngine;
      let chamberSol = prev.chamberSol;
      let bedrockUsd = prev.bedrockUsd;
      let pressurePct = prev.pressurePct;
      let burnedTokens = prev.burnedTokens;
      let aftershockSol = prev.aftershockSol;
      let quakesFired = prev.quakesFired;
      let breakerActive = prev.breakerActive;
      let phase: EnginePhase = prev.phase;
      let event: SimPoint["event"] = undefined;
      const newLogs: SimLogEntry[] = [];
      let nextLogId = (prev.logs[0]?.id ?? 1) + 1;

      const pushLog = (tag: SimLogEntry["tag"], message: string) => {
        newLogs.unshift({ id: nextLogId++, step: nextStep, tag, message });
      };

      if (type === "SELL_10") {
        // Moderate sell
        const rawDrop = 0.055;
        withoutPrice = Math.max(12, withoutPrice * (1 - rawDrop));
        withPrice = Math.max(18, withPrice * (1 - rawDrop));
        const feeSol = 0.1;
        chamberSol = Number((chamberSol + feeSol * 0.65).toFixed(2));
        bedrockUsd = Math.round(
          bedrockUsd + feeSol * 0.35 * PROTOCOL_CONFIG.params.solPriceUsd
        );
        pressurePct = Math.min(100, pressurePct + 36);
        event = "SELL";
        pushLog(
          "SELL",
          `10 SOL sell hit the pool (-5.5%). Pressure climbed to ${pressurePct}%. Chamber collected +0.07 SOL.`
        );
      } else if (type === "SELL_45") {
        // Heavy whale sell
        const rawDrop = 0.16;
        withoutPrice = Math.max(10, withoutPrice * (1 - rawDrop));
        withPrice = Math.max(16, withPrice * (1 - rawDrop));
        const feeSol = 0.45;
        chamberSol = Number((chamberSol + feeSol * 0.65).toFixed(2));
        bedrockUsd = Math.round(
          bedrockUsd + feeSol * 0.35 * PROTOCOL_CONFIG.params.solPriceUsd
        );
        pressurePct = 100;
        event = "SELL";
        pushLog(
          "SELL",
          `Whale dumped 45 SOL (-16%). Fault pressure maxed out at 100% — checking rupture conditions.`
        );
      } else if (type === "BUY_30") {
        const lift = 0.11;
        withoutPrice = Math.min(260, withoutPrice * (1 + lift));
        withPrice = Math.min(280, withPrice * (1 + lift * 1.04));
        const feeSol = 0.3;
        chamberSol = Number((chamberSol + feeSol * 0.65).toFixed(2));
        bedrockUsd = Math.round(
          bedrockUsd + feeSol * 0.35 * PROTOCOL_CONFIG.params.solPriceUsd
        );
        pressurePct = Math.max(10, pressurePct - 18);
        breakerActive = false;
        phase = pressurePct >= 80 ? "CRITICAL" : "CHARGING";
        event = "BUY";
        pushLog(
          "BUY",
          `30 SOL buy pushed price +11%, relieved pressure to ${pressurePct}%, and added fees to Chamber & Bedrock.`
        );
      } else if (type === "FEES_5") {
        chamberSol = Number((chamberSol + 3.25).toFixed(2));
        bedrockUsd = Math.round(
          bedrockUsd + 1.75 * PROTOCOL_CONFIG.params.solPriceUsd
        );
        breakerActive = false;
        event = "FEE";
        pushLog(
          "FEE",
          `5.00 SOL creator fees claimed: +3.25 SOL loaded into Fault Chamber, +1.75 SOL permanently locked in Bedrock Vault.`
        );
      } else if (type === "CRASH_30") {
        withoutPrice = Math.max(10, withoutPrice * 0.7);
        withPrice = Math.max(16, withPrice * 0.73);
        pressurePct = 100;
        breakerActive = true;
        phase = "PAUSED";
        event = "BREAKER";
        pushLog(
          "BREAKER",
          `Macro crash (-30%) tripped the -25% 1h Circuit Breaker. Active quakes PAUSED so the Chamber isn't drained catching a falling knife. Buy or claim fees to stabilize.`
        );
      }

      // Check automatic Quake Rupture when pressure hits 100% and breaker is NOT tripped
      if (pressurePct >= 100 && !breakerActive) {
        if (chamberSol >= 1.5) {
          const fireSol = Number(
            (
              chamberSol *
              (PROTOCOL_CONFIG.params.maxChamberPerQuakePercent / 100)
            ).toFixed(2)
          );
          chamberSol = Number((chamberSol - fireSol).toFixed(2));
          // Rebound proportional to fireSol (capped sensibly for clean chart)
          const reboundFactor = Math.min(0.24, 0.045 + fireSol * 0.0085);
          withPrice = Math.min(260, withPrice * (1 + reboundFactor));

          const boughtTokens = Math.round(fireSol * 640_000);
          const burned = Math.round(boughtTokens * 0.5);
          burnedTokens += burned;
          aftershockSol = Number((aftershockSol + fireSol * 0.5).toFixed(2));
          quakesFired += 1;
          pressurePct = 15;
          phase = "RUPTURE";
          event = "QUAKE";

          pushLog(
            "QUAKE",
            `FAULT RUPTURED! Fired ${fireSol} SOL (35% cap) -> bounced chart +${(
              reboundFactor * 100
            ).toFixed(1)}%, burned ${(burned / 1_000_000).toFixed(
              2
            )}M $FAULT, routed ${(fireSol * 0.5).toFixed(
              2
            )} SOL value to dip-buyers.`
          );
        } else {
          phase = "CRITICAL";
          pushLog(
            "BREAKER",
            `Pressure hit 100%, but Chamber is nearly empty (${chamberSol} SOL). Waiting for trading fees to reload.`
          );
        }
      } else if (!breakerActive && type !== "BUY_30") {
        phase = pressurePct >= 80 ? "CRITICAL" : "CHARGING";
      }

      const nextPoints = [
        ...prev.points.slice(-23),
        {
          step: nextStep,
          withEngine: Number(withPrice.toFixed(1)),
          withoutEngine: Number(withoutPrice.toFixed(1)),
          event,
        },
      ];

      return {
        chamberSol,
        bedrockUsd,
        pressurePct,
        phase,
        burnedTokens,
        aftershockSol,
        quakesFired,
        breakerActive,
        points: nextPoints,
        logs: [...newLogs, ...prev.logs].slice(0, 14),
      };
    });
  };

  // SVG chart geometry
  const chart = useMemo(() => {
    const W = 680;
    const H = 260;
    const padL = 44;
    const padR = 20;
    const padT = 22;
    const padB = 30;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const allVals = sim.points.flatMap((p) => [p.withEngine, p.withoutEngine]);
    const minVal = Math.max(0, Math.min(...allVals, 65) - 10);
    const maxVal = Math.max(...allVals, 125) + 12;
    const span = Math.max(10, maxVal - minVal);

    const xOf = (idx: number) =>
      padL +
      (sim.points.length <= 1
        ? 0
        : (idx / (sim.points.length - 1)) * innerW);
    const yOf = (val: number) =>
      padT + innerH - ((val - minVal) / span) * innerH;

    const withPath = sim.points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(p.withEngine).toFixed(1)}`)
      .join(" ");
    const withoutPath = sim.points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(p.withoutEngine).toFixed(1)}`)
      .join(" ");

    const areaPath =
      sim.points.length > 1
        ? `${withPath} L ${xOf(sim.points.length - 1).toFixed(1)} ${(padT + innerH).toFixed(1)} L ${xOf(0).toFixed(1)} ${(padT + innerH).toFixed(1)} Z`
        : "";

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const val = minVal + span * t;
      return { val: Math.round(val), y: yOf(val) };
    });

    return { W, H, padL, padR, padT, padB, innerW, innerH, xOf, yOf, withPath, withoutPath, areaPath, ticks };
  }, [sim.points]);

  const latest = sim.points[sim.points.length - 1];
  const spreadPct = (
    ((latest.withEngine - latest.withoutEngine) /
      Math.max(1, latest.withoutEngine)) *
    100
  ).toFixed(1);

  return (
    <section
      id="simulator"
      className="seismic-grid-bg border-b border-[#1F2632] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#E2FF32]">
              01 // Interactive Quake Sandbox
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl">
              Don&apos;t trust diagrams. Hit it with sells.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9BA7BA] sm:text-base">
              Pick a Fault Chamber reserve and throw real sell waves at the
              engine. Watch how{" "}
              <span className="text-[#E2FF32]">{PROTOCOL_CONFIG.ticker}</span>{" "}
              counters dumps, burns supply, and trips its macro circuit breaker
              compared to an unprotected memecoin.
            </p>
          </div>

          {/* Starting Chamber Capital Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#78859A]">
              Chamber Start:
            </span>
            {[5, 25, 100].map((cap) => (
              <button
                key={cap}
                type="button"
                onClick={() => resetWithPreset(cap)}
                className={`rounded border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  presetSol === cap
                    ? "border-[#E2FF32] bg-[#E2FF32]/15 text-[#E2FF32]"
                    : "border-[#1F2632] bg-[#0E1116] text-[#9BA7BA] hover:border-[#344055] hover:text-white"
                }`}
              >
                {cap} SOL
              </button>
            ))}
          </div>
        </div>

        {/* Simulator Workbench */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Chart & Action Deck */}
          <div className="instrument-panel rounded-md p-5 lg:col-span-8">
            {/* Chart Legend & Live State Badge */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#1F2632] pb-3.5">
              <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#E2FF32]" />
                  <span className="text-[#F3F6FA]">
                    With Faultline ({latest.withEngine.toFixed(1)})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-0.5 w-4 border-t-2 border-dashed border-[#78859A]" />
                  <span className="text-[#8592A6]">
                    Without Engine ({latest.withoutEngine.toFixed(1)})
                  </span>
                </div>
                <span className="rounded bg-[#E2FF32]/12 px-2 py-0.5 text-[11px] font-semibold text-[#E2FF32]">
                  {Number(spreadPct) >= 0 ? `+${spreadPct}%` : `${spreadPct}%`}{" "}
                  edge
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase ${
                  sim.breakerActive
                    ? "border-[#FF3B5C]/60 bg-[#FF3B5C]/15 text-[#FF6B84]"
                    : sim.phase === "RUPTURE"
                      ? "border-[#E2FF32]/60 bg-[#E2FF32]/15 text-[#E2FF32]"
                      : sim.phase === "CRITICAL"
                        ? "border-[#FF3B5C]/40 bg-[#FF3B5C]/10 text-[#FF6B84]"
                        : "border-[#38F2D1]/40 bg-[#38F2D1]/10 text-[#38F2D1]"
                }`}
              >
                <Activity className="h-3.5 w-3.5" />
                STATE: {sim.phase}
              </div>
            </div>

            {/* Dual-Line SVG Price Chart */}
            <div className="w-full overflow-hidden rounded border border-[#19202B] bg-[#080A0E] p-2">
              <svg
                viewBox={`0 0 ${chart.W} ${chart.H}`}
                className="h-auto w-full"
                role="img"
                aria-label="Faultline vs Unprotected Token price simulation chart"
              >
                <defs>
                  <linearGradient
                    id="faultFillGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#E2FF32" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#E2FF32" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid & Y Labels */}
                {chart.ticks.map((t) => (
                  <g key={t.val}>
                    <line
                      x1={chart.padL}
                      y1={t.y}
                      x2={chart.W - chart.padR}
                      y2={t.y}
                      stroke="#18202B"
                      strokeWidth="1"
                    />
                    <text
                      x={chart.padL - 8}
                      y={t.y + 3.5}
                      textAnchor="end"
                      fill="#69778D"
                      fontSize="10"
                      fontFamily="var(--font-ibm-plex-mono), monospace"
                    >
                      {t.val}
                    </text>
                  </g>
                ))}

                {/* Area under Faultline curve */}
                {chart.areaPath && (
                  <path d={chart.areaPath} fill="url(#faultFillGrad)" />
                )}

                {/* Unprotected dashed line */}
                <path
                  d={chart.withoutPath}
                  fill="none"
                  stroke="#6D7A90"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                {/* Faultline solid sulfur line */}
                <path
                  d={chart.withPath}
                  fill="none"
                  stroke="#E2FF32"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />

                {/* Event markers (Quake Ruptures & Breaker Trips) */}
                {sim.points.map((p, idx) => {
                  if (p.event === "QUAKE") {
                    const cx = chart.xOf(idx);
                    const cy = chart.yOf(p.withEngine);
                    return (
                      <g key={p.step}>
                        <line
                          x1={cx}
                          y1={chart.padT}
                          x2={cx}
                          y2={chart.H - chart.padB}
                          stroke="#E2FF32"
                          strokeOpacity="0.22"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx={cx}
                          cy={cy}
                          r="6"
                          fill="#07080A"
                          stroke="#E2FF32"
                          strokeWidth="2.2"
                        />
                        <text
                          x={cx}
                          y={Math.max(chart.padT + 10, cy - 11)}
                          textAnchor="middle"
                          fill="#E2FF32"
                          fontSize="9"
                          fontWeight="600"
                          fontFamily="var(--font-ibm-plex-mono), monospace"
                        >
                          QUAKE
                        </text>
                      </g>
                    );
                  }
                  if (p.event === "BREAKER") {
                    const cx = chart.xOf(idx);
                    const cy = chart.yOf(p.withEngine);
                    return (
                      <g key={p.step}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r="6"
                          fill="#07080A"
                          stroke="#FF3B5C"
                          strokeWidth="2.2"
                        />
                        <text
                          x={cx}
                          y={Math.max(chart.padT + 10, cy - 11)}
                          textAnchor="middle"
                          fill="#FF3B5C"
                          fontSize="9"
                          fontWeight="600"
                          fontFamily="var(--font-ibm-plex-mono), monospace"
                        >
                          BRAKE
                        </text>
                      </g>
                    );
                  }
                  return null;
                })}
              </svg>
            </div>

            {/* Interactive Market Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => applyAction("SELL_10")}
                className="inline-flex items-center gap-1.5 rounded border border-[#FF3B5C]/45 bg-[#FF3B5C]/12 px-3.5 py-2 font-mono text-xs font-medium text-[#FF7B91] transition-colors hover:bg-[#FF3B5C]/24 cursor-pointer"
              >
                <TrendingDown className="h-3.5 w-3.5" />
                Sell 10 SOL
              </button>

              <button
                type="button"
                onClick={() => applyAction("SELL_45")}
                className="inline-flex items-center gap-1.5 rounded border border-[#FF3B5C]/70 bg-[#FF3B5C]/20 px-3.5 py-2 font-mono text-xs font-semibold text-[#FF90A2] transition-colors hover:bg-[#FF3B5C]/32 cursor-pointer"
              >
                <Flame className="h-3.5 w-3.5" />
                Sell 45 SOL (Force Quake)
              </button>

              <button
                type="button"
                onClick={() => applyAction("BUY_30")}
                className="inline-flex items-center gap-1.5 rounded border border-[#38F2D1]/45 bg-[#38F2D1]/12 px-3.5 py-2 font-mono text-xs font-medium text-[#38F2D1] transition-colors hover:bg-[#38F2D1]/22 cursor-pointer"
              >
                <TrendingUp className="h-3.5 w-3.5" />
                Buy 30 SOL
              </button>

              <button
                type="button"
                onClick={() => applyAction("FEES_5")}
                className="inline-flex items-center gap-1.5 rounded border border-[#E2FF32]/45 bg-[#E2FF32]/12 px-3.5 py-2 font-mono text-xs font-medium text-[#E2FF32] transition-colors hover:bg-[#E2FF32]/22 cursor-pointer"
              >
                <Zap className="h-3.5 w-3.5" />
                Fees Arrive (+5 SOL)
              </button>

              <button
                type="button"
                onClick={() => applyAction("CRASH_30")}
                className="inline-flex items-center gap-1.5 rounded border border-[#2A3343] bg-[#141922] px-3.5 py-2 font-mono text-xs text-[#C6D0DF] transition-colors hover:border-[#FF3B5C]/60 hover:text-[#FF7B91] cursor-pointer"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Macro Crash (-30%)
              </button>

              <button
                type="button"
                onClick={() => resetWithPreset(presetSol)}
                className="ml-auto inline-flex items-center gap-1.5 rounded border border-[#1F2632] bg-[#0B0E13] px-3 py-2 font-mono text-xs text-[#8592A6] transition-colors hover:border-[#344055] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Right: Live Chamber Telemetry + Plain-English Engine Log */}
          <div className="instrument-panel flex flex-col justify-between rounded-md p-5 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#1F2632] pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#9BA7BA]">
                  Engine Readout
                </span>
                <span className="font-mono text-[11px] text-[#E2FF32]">
                  {sim.quakesFired} quakes fired
                </span>
              </div>

              {/* Pressure Gauge */}
              <div className="mt-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#8592A6]">Fault Pressure</span>
                  <span
                    className={
                      sim.pressurePct >= 80
                        ? "font-semibold text-[#FF3B5C]"
                        : "font-semibold text-[#E2FF32]"
                    }
                  >
                    {sim.pressurePct}% / 100%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-xs bg-[#18202B]">
                  <div
                    className={`h-full transition-all duration-300 ${
                      sim.breakerActive || sim.pressurePct >= 80
                        ? "bg-[#FF3B5C]"
                        : "bg-[#E2FF32]"
                    }`}
                    style={{ width: `${sim.pressurePct}%` }}
                  />
                </div>
              </div>

              {/* 4 Compact Metric Tiles */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded border border-[#1F2632] bg-[#090B0F] p-3">
                  <div className="font-mono text-[10px] uppercase text-[#78859A]">
                    Chamber SOL
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#E2FF32]">
                    {sim.chamberSol.toFixed(2)}
                  </div>
                </div>
                <div className="rounded border border-[#1F2632] bg-[#090B0F] p-3">
                  <div className="font-mono text-[10px] uppercase text-[#78859A]">
                    Bedrock Vault
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#F3F6FA]">
                    ${sim.bedrockUsd.toLocaleString("en-US")}
                  </div>
                </div>
                <div className="rounded border border-[#1F2632] bg-[#090B0F] p-3">
                  <div className="font-mono text-[10px] uppercase text-[#78859A]">
                    Burned Supply
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#FF3B5C]">
                    {(sim.burnedTokens / 1_000_000).toFixed(2)}M
                  </div>
                </div>
                <div className="rounded border border-[#1F2632] bg-[#090B0F] p-3">
                  <div className="font-mono text-[10px] uppercase text-[#78859A]">
                    Aftershock Paid
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#38F2D1]">
                    {sim.aftershockSol.toFixed(2)} SOL
                  </div>
                </div>
              </div>

              {sim.breakerActive && (
                <div className="mt-3 flex items-start gap-2 rounded border border-[#FF3B5C]/40 bg-[#FF3B5C]/10 p-2.5 font-mono text-[11px] text-[#FF889C]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Circuit Breaker active: Chamber SOL preserved during macro
                    drop.
                  </span>
                </div>
              )}
            </div>

            {/* Scrollable Execution Log */}
            <div className="mt-5 border-t border-[#1F2632] pt-3">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#78859A]">
                Live Decision Log
              </div>
              <div className="telemetry-scroll max-h-44 space-y-2 overflow-y-auto pr-1">
                {sim.logs.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded border border-[#18202B] bg-[#080A0E] px-2.5 py-2 font-mono text-[11px] leading-relaxed"
                  >
                    <span
                      className={`mr-1.5 inline-block rounded px-1.5 py-0.5 text-[9.5px] font-semibold ${
                        entry.tag === "QUAKE"
                          ? "bg-[#E2FF32]/20 text-[#E2FF32]"
                          : entry.tag === "BREAKER"
                            ? "bg-[#FF3B5C]/20 text-[#FF6B84]"
                            : entry.tag === "SELL"
                              ? "bg-[#FF3B5C]/12 text-[#FF889C]"
                              : entry.tag === "BUY"
                                ? "bg-[#38F2D1]/15 text-[#38F2D1]"
                                : "bg-[#232C3B] text-[#C6D0DF]"
                      }`}
                    >
                      {entry.tag}
                    </span>
                    <span className="text-[#B5C0D2]">{entry.message}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
