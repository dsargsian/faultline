"use client";

import React from "react";
import { LiveTelemetryState, PROTOCOL_CONFIG } from "@/config/protocol";

interface TelemetryBarProps {
  telemetry: LiveTelemetryState;
}

export function TelemetryBar({ telemetry }: TelemetryBarProps) {
  const circulatingSupply =
    PROTOCOL_CONFIG.params.totalSupply - telemetry.tokensBurned;
  const bedrockPer1M =
    (telemetry.bedrockVaultUsd / Math.max(1, circulatingSupply)) * 1_000_000;

  const stats = [
    {
      label: "FAULT PRESSURE",
      value: `${telemetry.pressurePct}%`,
      sub: `Richter M${telemetry.richter.toFixed(1)} · ${telemetry.phase}`,
      accent:
        telemetry.pressurePct >= 80
          ? "text-[#FF3B5C]"
          : telemetry.phase === "RUPTURE"
            ? "text-[#E2FF32]"
            : "text-[#F3F6FA]",
      barPct: telemetry.pressurePct,
      barColor: telemetry.pressurePct >= 80 ? "bg-[#FF3B5C]" : "bg-[#E2FF32]",
    },
    {
      label: "CHAMBER RESERVE",
      value: `${telemetry.chamberSol.toFixed(2)} SOL`,
      sub: `Max ${PROTOCOL_CONFIG.params.maxChamberPerQuakePercent}% per rupture`,
      accent: "text-[#E2FF32]",
    },
    {
      label: "QUAKES FIRED",
      value: String(telemetry.quakesFired),
      sub: "Atomic buyback sweeps",
      accent: "text-[#F3F6FA]",
    },
    {
      label: "SUPPLY BURNED",
      value: `${(telemetry.tokensBurned / 1_000_000).toFixed(2)}M`,
      sub: `${((telemetry.tokensBurned / PROTOCOL_CONFIG.params.totalSupply) * 100).toFixed(2)}% removed forever`,
      accent: "text-[#FF3B5C]",
    },
    {
      label: "AFTERSHOCKS PAID",
      value: `${telemetry.aftershocksPaidWallets}`,
      sub: "Verified dip-holder wallets",
      accent: "text-[#38F2D1]",
    },
    {
      label: "BEDROCK FLOOR",
      value: `$${bedrockPer1M.toFixed(2)}`,
      sub: `Per 1M ${PROTOCOL_CONFIG.ticker} · $${telemetry.bedrockVaultUsd.toLocaleString("en-US")} vault`,
      accent: "text-[#E2FF32]",
    },
  ];

  return (
    <section className="border-b border-[#1F2632] bg-[#0A0C10]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#8592A6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38F2D1]" />
            <span>
              {PROTOCOL_CONFIG.isLive
                ? "Live Solana On-Chain Telemetry"
                : "Seismic Protocol Telemetry · Interactive Model"}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#637085]">
            65% Fault Chamber · 35% Permanent Bedrock Vault
          </span>
        </div>

        <div className="grid grid-cols-2 border-l border-t border-[#1F2632] sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-r border-[#1F2632] bg-[#0D1016] px-4 py-4 transition-colors hover:bg-[#11151E]"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#78859A]">
                {stat.label}
              </div>
              <div
                className={`mt-1.5 font-display text-2xl font-bold tracking-tight ${stat.accent}`}
              >
                {stat.value}
              </div>
              {typeof stat.barPct === "number" ? (
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-sm bg-[#1A212D]">
                  <div
                    className={`h-full transition-all duration-300 ${stat.barColor}`}
                    style={{ width: `${Math.min(100, stat.barPct)}%` }}
                  />
                </div>
              ) : null}
              <div className="mt-1.5 font-mono text-[10px] text-[#69778D]">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
