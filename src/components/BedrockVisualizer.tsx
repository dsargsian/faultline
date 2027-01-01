"use client";

import React, { useMemo, useState } from "react";
import { PROTOCOL_CONFIG } from "@/config/protocol";

export function BedrockVisualizer() {
  const [dailyVolumeUsd, setDailyVolumeUsd] = useState(350_000);
  const [daysActive, setDaysActive] = useState(21);
  const [marketCapUsd, setMarketCapUsd] = useState(400_000);

  const model = useMemo(() => {
    const feeRate = PROTOCOL_CONFIG.params.feeRatePercent / 100;
    const totalVolume = dailyVolumeUsd * daysActive;
    const totalFeesUsd = totalVolume * feeRate;

    const bedrockUsd =
      totalFeesUsd * (PROTOCOL_CONFIG.params.bedrockSharePercent / 100);
    const chamberUsd =
      totalFeesUsd * (PROTOCOL_CONFIG.params.chamberSharePercent / 100);

    // Estimate tokens burned assuming average mcap around current slider
    const avgTokenPrice = marketCapUsd / PROTOCOL_CONFIG.params.totalSupply;
    const burnedValueUsd = chamberUsd * 0.5;
    const estBurnedTokens = Math.min(
      PROTOCOL_CONFIG.params.totalSupply * 0.45,
      burnedValueUsd / Math.max(0.0000001, avgTokenPrice)
    );
    const circulating = PROTOCOL_CONFIG.params.totalSupply - estBurnedTokens;

    const bedrockPer1M = (bedrockUsd / Math.max(1, circulating)) * 1_000_000;
    const floorPct = Math.min(92, (bedrockUsd / Math.max(1, marketCapUsd)) * 100);
    const hypePct = Math.max(8, 100 - floorPct);
    const chamberSol = chamberUsd / PROTOCOL_CONFIG.params.solPriceUsd;
    const estQuakes = Math.max(1, Math.round(chamberSol / 7.5));

    return {
      totalFeesUsd,
      bedrockUsd,
      chamberUsd,
      chamberSol,
      estBurnedPct: (estBurnedTokens / PROTOCOL_CONFIG.params.totalSupply) * 100,
      bedrockPer1M,
      floorPct,
      hypePct,
      estQuakes,
    };
  }, [dailyVolumeUsd, daysActive, marketCapUsd]);

  return (
    <section
      id="bedrock"
      className="seismic-grid-bg border-b border-[#1F2632] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#E2FF32]">
            03 // Bedrock Vault vs. Market Hype
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl">
            The hype can leave. The Bedrock stays.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9BA7BA] sm:text-base">
            Active buybacks defend momentum today, while 35% of every fee locks
            permanently into the Bedrock Vault (SOL + hard-asset reserve). Drag
            the sliders below to model how volume turns into permanent backing
            per 1M {PROTOCOL_CONFIG.ticker}.
          </p>
        </div>

        {/* Accrete-inspired Split Bar Visualizer */}
        <div className="instrument-panel mt-9 rounded-md p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8592A6]">
                Example Market Cap Breakdown
              </div>
              <div className="mt-1 font-display text-3xl font-bold text-[#F3F6FA]">
                ${marketCapUsd.toLocaleString("en-US")}{" "}
                <span className="font-mono text-sm font-normal text-[#8592A6]">
                  total valuation
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-xs bg-[#E2FF32]" />
                <span className="text-[#F3F6FA]">
                  Bedrock Vault ({model.floorPct.toFixed(1)}%)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="hype-hatch h-3.5 w-3.5 rounded-xs border border-[#344055]" />
                <span className="text-[#9BA7BA]">
                  Market Hype ({model.hypePct.toFixed(1)}%)
                </span>
              </div>
            </div>
          </div>

          {/* Solid Sulfur vs Hatched Hype Split Bar */}
          <div className="mt-5 flex h-16 w-full overflow-hidden rounded border border-[#2A3343] bg-[#0B0E13]">
            <div
              className="flex items-center justify-center bg-[#E2FF32] px-2 font-mono text-xs font-bold text-[#07080A] transition-all duration-200"
              style={{ width: `${Math.max(6, model.floorPct)}%` }}
            >
              {model.floorPct >= 14
                ? `BEDROCK $${Math.round(model.bedrockUsd).toLocaleString("en-US")}`
                : ""}
            </div>
            <div
              className="hype-hatch flex items-center justify-center px-3 font-mono text-xs text-[#C6D0DF] transition-all duration-200"
              style={{ width: `${Math.min(94, model.hypePct)}%` }}
            >
              {model.hypePct >= 18 ? "SPECULATIVE HYPE LAYER" : ""}
            </div>
          </div>

          {/* Interactive Sliders + Outputs */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sliders */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#9BA7BA]">Avg. 24h Trading Volume</span>
                  <span className="font-semibold text-[#E2FF32]">
                    ${dailyVolumeUsd.toLocaleString("en-US")} / day
                  </span>
                </div>
                <input
                  type="range"
                  min={50_000}
                  max={3_000_000}
                  step={50_000}
                  value={dailyVolumeUsd}
                  onChange={(e) => setDailyVolumeUsd(Number(e.target.value))}
                  className="seismic-slider mt-2.5 w-full"
                  aria-label="Average 24h trading volume"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#637085]">
                  <span>$50K</span>
                  <span>$1.5M</span>
                  <span>$3.0M</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#9BA7BA]">Days Active</span>
                  <span className="font-semibold text-[#E2FF32]">
                    {daysActive} days
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={90}
                  step={1}
                  value={daysActive}
                  onChange={(e) => setDaysActive(Number(e.target.value))}
                  className="seismic-slider mt-2.5 w-full"
                  aria-label="Days active"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#637085]">
                  <span>Day 1</span>
                  <span>Day 45</span>
                  <span>Day 90</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#9BA7BA]">Reference Market Cap</span>
                  <span className="font-semibold text-[#F3F6FA]">
                    ${marketCapUsd.toLocaleString("en-US")}
                  </span>
                </div>
                <input
                  type="range"
                  min={100_000}
                  max={5_000_000}
                  step={50_000}
                  value={marketCapUsd}
                  onChange={(e) => setMarketCapUsd(Number(e.target.value))}
                  className="seismic-slider mt-2.5 w-full"
                  aria-label="Reference market cap"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#637085]">
                  <span>$100K</span>
                  <span>$2.5M</span>
                  <span>$5.0M</span>
                </div>
              </div>
            </div>

            {/* Computed Model Outputs */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <div className="rounded border border-[#1F2632] bg-[#080A0E] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#78859A]">
                  Bedrock Vault Value
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#E2FF32]">
                  ${Math.round(model.bedrockUsd).toLocaleString("en-US")}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#69778D]">
                  35% of ${Math.round(model.totalFeesUsd).toLocaleString("en-US")} fees
                </div>
              </div>

              <div className="rounded border border-[#1F2632] bg-[#080A0E] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#78859A]">
                  Floor per 1M {PROTOCOL_CONFIG.ticker}
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#F3F6FA]">
                  ${model.bedrockPer1M.toFixed(2)}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#69778D]">
                  Rises further as supply burns
                </div>
              </div>

              <div className="rounded border border-[#1F2632] bg-[#080A0E] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#78859A]">
                  Active Chamber Fuel
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#38F2D1]">
                  {model.chamberSol.toFixed(1)} SOL
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#69778D]">
                  ~{model.estQuakes} automatic quakes funded
                </div>
              </div>

              <div className="rounded border border-[#1F2632] bg-[#080A0E] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#78859A]">
                  Est. Supply Burned
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#FF3B5C]">
                  {model.estBurnedPct.toFixed(2)}%
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#69778D]">
                  50% of quake sweeps burned
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-[#1F2632] pt-4 font-mono text-[11px] text-[#69778D]">
            Model note: Made-up projection assuming constant daily volume and
            average market cap at 1.0% effective fee routing. Real Solana volume
            is volatile — this illustrates the fee math, not a promised floor.
          </p>
        </div>
      </div>
    </section>
  );
}
