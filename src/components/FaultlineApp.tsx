"use client";

import React, { useState } from "react";
import { LiveTelemetryState, PROTOCOL_CONFIG } from "@/config/protocol";
import { Navbar } from "./Navbar";
import { SeismicScrollTrack } from "./SeismicScrollTrack";
import { HeroFaultMap } from "./HeroFaultMap";
import { TelemetryBar } from "./TelemetryBar";
import { QuakeSimulator } from "./QuakeSimulator";
import { HowItWorks } from "./HowItWorks";
import { BedrockVisualizer } from "./BedrockVisualizer";
import { SafetyAndFooter } from "./SafetyAndFooter";
import { ScrollReveal } from "./ScrollReveal";
import { TectonicRiftDivider } from "./TectonicRiftDivider";

export function FaultlineApp() {
  const [telemetry, setTelemetry] = useState<LiveTelemetryState>({
    pressurePct: PROTOCOL_CONFIG.initialTelemetry.pressurePct,
    richter: PROTOCOL_CONFIG.initialTelemetry.richter,
    chamberSol: PROTOCOL_CONFIG.initialTelemetry.chamberSol,
    quakesFired: PROTOCOL_CONFIG.initialTelemetry.quakesFired,
    tokensBurned: PROTOCOL_CONFIG.initialTelemetry.tokensBurned,
    aftershocksPaidWallets:
      PROTOCOL_CONFIG.initialTelemetry.aftershocksPaidWallets,
    bedrockVaultUsd: PROTOCOL_CONFIG.initialTelemetry.bedrockVaultUsd,
    phase: "CHARGING",
  });

  return (
    <div className="relative min-h-screen bg-[#07080A] text-[#F3F6FA]">
      <SeismicScrollTrack />
      <Navbar />
      <main>
        <HeroFaultMap
          telemetry={telemetry}
          onUpdateTelemetry={setTelemetry}
        />
        <ScrollReveal direction="up">
          <TelemetryBar telemetry={telemetry} />
        </ScrollReveal>
        <TectonicRiftDivider label="STRESS SANDBOX // LIVE SIMULATOR" />
        <ScrollReveal direction="plate">
          <QuakeSimulator />
        </ScrollReveal>
        <TectonicRiftDivider label="TECTONIC ENGINE // 4 RULES" />
        <ScrollReveal direction="up">
          <HowItWorks />
        </ScrollReveal>
        <TectonicRiftDivider label="PERMANENT RESERVE // BEDROCK VAULT" />
        <ScrollReveal direction="plate">
          <BedrockVisualizer />
        </ScrollReveal>
        <TectonicRiftDivider label="CIRCUIT BREAKERS // TRANSPARENCY" />
        <ScrollReveal direction="up">
          <SafetyAndFooter />
        </ScrollReveal>
      </main>
    </div>
  );
}
