"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  ExternalLink,
  Flame,
  Maximize2,
  Minus,
  MousePointerClick,
  Plus,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { LiveTelemetryState, PROTOCOL_CONFIG } from "@/config/protocol";

interface HeroFaultMapProps {
  telemetry: LiveTelemetryState;
  onUpdateTelemetry: React.Dispatch<React.SetStateAction<LiveTelemetryState>>;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  alpha: number;
  lineWidth: number;
  isQuake?: boolean;
}

interface FloatingTag {
  id: number;
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  color: string;
  life: number;
  maxLife: number;
}

interface TectonicParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSize: number;
  plate: 1 | -1; // upper plate drifts NE, lower plate drifts SW (tectonic shear!)
  energy: number; // 0..1 glow excitation
  hueType: "sulfur" | "quartz" | "crimson";
}

const SAMPLE_WALLETS = [
  "4xKp…9mQa",
  "7vRn…2cWd",
  "9mTx…3eLp",
  "2hBq…8zFs",
  "6Zit…oEma",
  "CLCo…qh3F",
  "5nDr…7kYv",
  "8wJs…4pNx",
  "3gLm…6tRz",
  "Bp9V…1uKe",
];

function randomWallet() {
  return SAMPLE_WALLETS[Math.floor(Math.random() * SAMPLE_WALLETS.length)];
}

export function HeroFaultMap({
  telemetry,
  onUpdateTelemetry,
}: HeroFaultMapProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const zoomRef = useRef(1);
  const [copied, setCopied] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [lastQuakeBanner, setLastQuakeBanner] = useState<string | null>(null);

  // Mutable animation state inside refs for buttery 60fps canvas loop
  const pressureRef = useRef(telemetry.pressurePct);
  const phaseRef = useRef(telemetry.phase);
  const wavesRef = useRef<RippleWave[]>([]);
  const tagsRef = useRef<FloatingTag[]>([]);
  const particlesRef = useRef<TectonicParticle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean; speed: number }>({
    x: -9999,
    y: -9999,
    active: false,
    speed: 0,
  });
  const seismoBufferRef = useRef<number[]>(Array(160).fill(0));
  const seismoEnergyRef = useRef<number>(0.18);
  const shakeImpulseRef = useRef<number>(0);
  const tagIdRef = useRef<number>(1);
  const cooldownTicksRef = useRef<number>(0);
  const canvasSizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 760 });

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    pressureRef.current = telemetry.pressurePct;
    phaseRef.current = telemetry.phase;
  }, [telemetry.pressurePct, telemetry.phase]);

  // Blast particles radially from normalized (nx, ny) epicenter
  const blastParticles = useCallback(
    (nx: number, ny: number, radiusPx: number, force: number) => {
      const { w, h } = canvasSizeRef.current;
      const ex = nx * w;
      const ey = ny * h;
      for (const p of particlesRef.current) {
        const dx = p.x - ex;
        const dy = p.y - ey;
        const dist = Math.hypot(dx, dy);
        if (dist < radiusPx && dist > 1) {
          const strength = (1 - dist / radiusPx) * force;
          p.vx += (dx / dist) * strength;
          p.vy += (dy / dist) * strength;
          p.energy = Math.min(1, p.energy + 0.9);
        }
      }
    },
    []
  );

  const spawnQuakeVisuals = useCallback(
    (solFired: number, burnedTokens: number) => {
      const epicenters = [
        { x: 0.64, y: 0.48 },
        { x: 0.56, y: 0.58 },
        { x: 0.74, y: 0.36 },
      ];
      const main = epicenters[Math.floor(Math.random() * epicenters.length)];

      wavesRef.current.push(
        {
          x: main.x,
          y: main.y,
          radius: 8,
          maxRadius: 420,
          color: "#E2FF32",
          alpha: 0.95,
          lineWidth: 3.0,
          isQuake: true,
        },
        {
          x: main.x,
          y: main.y,
          radius: 4,
          maxRadius: 270,
          color: "#38F2D1",
          alpha: 0.8,
          lineWidth: 2.0,
          isQuake: true,
        }
      );

      // Blast all nearby tectonic particles outward
      blastParticles(main.x, main.y, 480, 9.5);

      const offsets = [
        { dx: -0.09, dy: -0.11, sol: (solFired * 0.14).toFixed(2) },
        { dx: 0.08, dy: -0.07, sol: (solFired * 0.11).toFixed(2) },
        { dx: 0.04, dy: 0.11, sol: (solFired * 0.09).toFixed(2) },
      ];

      offsets.forEach((off) => {
        tagsRef.current.push({
          id: tagIdRef.current++,
          x: Math.min(0.89, Math.max(0.6, main.x + off.dx)),
          y: Math.min(0.76, Math.max(0.18, main.y + off.dy)),
          label: `${randomWallet()} +${off.sol} SOL`,
          sublabel: "AFTERSHOCK",
          color: "#38F2D1",
          life: 0,
          maxLife: 195,
        });
      });

      tagsRef.current.push({
        id: tagIdRef.current++,
        x: main.x,
        y: main.y - 0.02,
        label: `RUPTURE · ${solFired.toFixed(1)} SOL BUYBACK`,
        sublabel: `${(burnedTokens / 1_000_000).toFixed(2)}M $FAULT BURNED`,
        color: "#E2FF32",
        life: 0,
        maxLife: 220,
      });

      seismoEnergyRef.current = 1.0;
      shakeImpulseRef.current = 1.0;
      setShaking(true);
      setLastQuakeBanner(
        `QUAKE FIRED · ${solFired.toFixed(1)} SOL buyback · ${(
          burnedTokens / 1_000_000
        ).toFixed(2)}M burned · 5 dip-holders paid`
      );
      setTimeout(() => setShaking(false), 450);
    },
    [blastParticles]
  );

  const triggerRupture = useCallback(() => {
    onUpdateTelemetry((prev) => {
      const solFired = Math.max(
        3.5,
        Number(
          (
            prev.chamberSol *
            (PROTOCOL_CONFIG.params.maxChamberPerQuakePercent / 100)
          ).toFixed(2)
        )
      );
      const tokensBought = Math.round(solFired * 680_000);
      const burned = Math.round(tokensBought * 0.5);
      const newChamber = Math.max(
        8,
        Number((prev.chamberSol - solFired + 1.8).toFixed(2))
      );
      const newBedrock = Math.round(prev.bedrockVaultUsd + solFired * 42);

      spawnQuakeVisuals(solFired, burned);
      cooldownTicksRef.current = 3;

      return {
        ...prev,
        pressurePct: 16,
        richter: 6.4,
        chamberSol: newChamber,
        quakesFired: prev.quakesFired + 1,
        tokensBurned: prev.tokensBurned + burned,
        aftershocksPaidWallets: prev.aftershocksPaidWallets + 5,
        bedrockVaultUsd: newBedrock,
        phase: "RUPTURE",
      };
    });
  }, [onUpdateTelemetry, spawnQuakeVisuals]);

  const injectSellStress = useCallback(
    (stressDelta = 22, solSize = 8.4) => {
      const px = 0.6 + Math.random() * 0.28;
      const py = 0.24 + Math.random() * 0.44;
      wavesRef.current.push({
        x: px,
        y: py,
        radius: 5,
        maxRadius: 175,
        color: "#FF3B5C",
        alpha: 0.85,
        lineWidth: 2,
      });
      blastParticles(px, py, 200, 4.2);
      tagsRef.current.push({
        id: tagIdRef.current++,
        x: px,
        y: py - 0.03,
        label: `${randomWallet()} -${solSize.toFixed(1)} SOL`,
        sublabel: `+${stressDelta}% STRESS`,
        color: "#FF3B5C",
        life: 0,
        maxLife: 150,
      });
      seismoEnergyRef.current = Math.min(0.88, seismoEnergyRef.current + 0.38);

      let shouldRupture = false;
      onUpdateTelemetry((prev) => {
        const feeSol = Number((solSize * 0.01).toFixed(2));
        const nextChamber = Number((prev.chamberSol + feeSol * 0.65).toFixed(2));
        const nextBedrock = Math.round(
          prev.bedrockVaultUsd + feeSol * 0.35 * PROTOCOL_CONFIG.params.solPriceUsd
        );
        const nextPressure = Math.min(100, prev.pressurePct + stressDelta);

        if (nextPressure >= 100) {
          shouldRupture = true;
          return {
            ...prev,
            pressurePct: 100,
            richter: 5.9,
            chamberSol: nextChamber,
            bedrockVaultUsd: nextBedrock,
            phase: "CRITICAL",
          };
        }

        const nextRichter = Number((1.8 + (nextPressure / 100) * 4.1).toFixed(1));
        return {
          ...prev,
          pressurePct: nextPressure,
          richter: nextRichter,
          chamberSol: nextChamber,
          bedrockVaultUsd: nextBedrock,
          phase: nextPressure >= 80 ? "CRITICAL" : "CHARGING",
        };
      });

      if (shouldRupture) {
        setTimeout(() => triggerRupture(), 260);
      }
    },
    [blastParticles, onUpdateTelemetry, triggerRupture]
  );

  // Mouse pointer handlers on hero section for live particle interaction & click shockwaves
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const dx = nx - mouseRef.current.x;
      const dy = ny - mouseRef.current.y;
      const spd = Math.min(35, Math.hypot(dx, dy));
      mouseRef.current = { x: nx, y: ny, active: true, speed: spd };
      // Fast cursor sweep excites the live seismograph subtly
      if (spd > 10) {
        seismoEnergyRef.current = Math.min(
          0.75,
          seismoEnergyRef.current + spd * 0.004
        );
      }
    },
    []
  );

  const handlePointerLeave = useCallback(() => {
    mouseRef.current.active = false;
  }, []);

  const handleSectionClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      // Only fire interactive pulse if clicking on open background (not buttons/links)
      const target = e.target as HTMLElement;
      if (target.closest("button, a")) return;
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;

      wavesRef.current.push(
        {
          x: rx,
          y: ry,
          radius: 4,
          maxRadius: 210,
          color: "#E2FF32",
          alpha: 0.9,
          lineWidth: 2.2,
          isQuake: true,
        },
        {
          x: rx,
          y: ry,
          radius: 2,
          maxRadius: 130,
          color: "#38F2D1",
          alpha: 0.7,
          lineWidth: 1.4,
        }
      );
      blastParticles(rx, ry, 240, 7.2);
      seismoEnergyRef.current = Math.min(0.95, seismoEnergyRef.current + 0.45);
      shakeImpulseRef.current = Math.max(shakeImpulseRef.current, 0.35);
    },
    [blastParticles]
  );

  // Ambient live trade stream simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (cooldownTicksRef.current > 0) {
        cooldownTicksRef.current -= 1;
        if (cooldownTicksRef.current === 0) {
          onUpdateTelemetry((prev) => ({
            ...prev,
            richter: Number((1.8 + (prev.pressurePct / 100) * 3.8).toFixed(1)),
            phase: prev.pressurePct >= 80 ? "CRITICAL" : "CHARGING",
          }));
        }
        return;
      }

      const roll = Math.random();
      if (roll < 0.56) {
        const delta = Math.floor(4 + Math.random() * 8);
        const solSize = Number((1.2 + Math.random() * 5.8).toFixed(1));
        injectSellStress(delta, solSize);
      } else {
        const px = 0.6 + Math.random() * 0.28;
        const py = 0.24 + Math.random() * 0.46;
        const buySol = Number((0.6 + Math.random() * 4.2).toFixed(1));
        wavesRef.current.push({
          x: px,
          y: py,
          radius: 4,
          maxRadius: 130,
          color: "#E2FF32",
          alpha: 0.65,
          lineWidth: 1.5,
        });
        blastParticles(px, py, 140, 2.8);
        tagsRef.current.push({
          id: tagIdRef.current++,
          x: px,
          y: py - 0.03,
          label: `${randomWallet()} +${buySol} SOL`,
          sublabel: "CHAMBER CHARGED",
          color: "#E2FF32",
          life: 0,
          maxLife: 130,
        });
        seismoEnergyRef.current = Math.min(0.65, seismoEnergyRef.current + 0.16);

        onUpdateTelemetry((prev) => {
          const feeSol = buySol * 0.01;
          const nextPressure = Math.max(12, prev.pressurePct - 2);
          return {
            ...prev,
            pressurePct: nextPressure,
            richter: Number((1.8 + (nextPressure / 100) * 3.9).toFixed(1)),
            chamberSol: Number((prev.chamberSol + feeSol * 0.65).toFixed(2)),
            bedrockVaultUsd: Math.round(
              prev.bedrockVaultUsd +
                feeSol * 0.35 * PROTOCOL_CONFIG.params.solPriceUsd
            ),
            phase: nextPressure >= 80 ? "CRITICAL" : "CHARGING",
          };
        });
      }
    }, 2400);

    return () => clearInterval(interval);
  }, [blastParticles, injectSellStress, onUpdateTelemetry]);

  // High-FPS Interactive HTML5 Canvas Renderer (Tectonic Rift + Mouse Particle Field + Seismograph)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const mainFaultPoints = [
      { x: 0.34, y: 0.88 },
      { x: 0.42, y: 0.75 },
      { x: 0.49, y: 0.69 },
      { x: 0.56, y: 0.58 },
      { x: 0.64, y: 0.48 },
      { x: 0.69, y: 0.43 },
      { x: 0.75, y: 0.34 },
      { x: 0.84, y: 0.25 },
      { x: 0.94, y: 0.14 },
    ];

    const branchA = [
      { x: 0.56, y: 0.58 },
      { x: 0.62, y: 0.64 },
      { x: 0.71, y: 0.67 },
      { x: 0.81, y: 0.74 },
    ];

    const branchB = [
      { x: 0.69, y: 0.43 },
      { x: 0.63, y: 0.32 },
      { x: 0.59, y: 0.21 },
    ];

    const seedParticles = (w: number, h: number) => {
      const count = w < 640 ? 110 : 210;
      const arr: TectonicParticle[] = [];
      for (let i = 0; i < count; i++) {
        const x = Math.random() * w;
        const y = Math.random() * (h - 56);
        // Determine which tectonic plate side of the diagonal fault line the particle belongs to
        const faultLineY = h * (0.98 - (x / Math.max(1, w)) * 0.88);
        const plate: 1 | -1 = y < faultLineY ? 1 : -1;
        const roll = Math.random();
        const hueType =
          roll < 0.56 ? "sulfur" : roll < 0.82 ? "quartz" : "crimson";
        arr.push({
          x,
          y,
          vx: plate * (0.18 + Math.random() * 0.25),
          vy: -plate * (0.14 + Math.random() * 0.2),
          baseSize: 1.1 + Math.random() * 2.1,
          plate,
          energy: Math.random() * 0.25,
          hueType,
        });
      }
      particlesRef.current = arr;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvasSizeRef.current = { w, h };
      if (particlesRef.current.length === 0) {
        seedParticles(w, h);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      time += 0.016;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const z = zoomRef.current;
      const pressure = pressureRef.current;
      const isCritical = pressure >= 80 || phaseRef.current === "CRITICAL";
      const isRupture = phaseRef.current === "RUPTURE";

      ctx.fillStyle = "#07080A";
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.64;
      const cy = h * 0.48;
      const shakeAmt = shakeImpulseRef.current * 7;
      const sx = shakeAmt > 0.1 ? (Math.random() - 0.5) * shakeAmt : 0;
      const sy = shakeAmt > 0.1 ? (Math.random() - 0.5) * shakeAmt : 0;
      shakeImpulseRef.current *= 0.88;

      ctx.save();
      ctx.translate(cx + sx, cy + sy);
      ctx.scale(z, z);
      ctx.translate(-cx, -cy);

      // 1. Tactical coordinate grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.028)";
      ctx.lineWidth = 1;
      const gridStep = 56;
      for (let gx = 0; gx < w; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // 2. Topographic tectonic contours
      const contourCenters = [
        { x: w * 0.64, y: h * 0.48, rings: 7, baseR: 52, step: 44 },
        { x: w * 0.78, y: h * 0.28, rings: 5, baseR: 38, step: 38 },
        { x: w * 0.48, y: h * 0.68, rings: 4, baseR: 40, step: 38 },
      ];

      contourCenters.forEach((cc, idx) => {
        for (let r = 0; r < cc.rings; r++) {
          const rad = cc.baseR + r * cc.step + Math.sin(time * 0.8 + r) * 3;
          ctx.beginPath();
          for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.18) {
            const wobble =
              Math.sin(a * 3 + idx * 1.7 + r * 0.6 + time * 0.25) * 12 +
              Math.cos(a * 5 - idx) * 6;
            const px = cc.x + Math.cos(a) * (rad + wobble);
            const py = cc.y + Math.sin(a) * (rad * 0.76 + wobble);
            if (a === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle =
            r === 0
              ? "rgba(226, 255, 50, 0.13)"
              : "rgba(133, 146, 166, 0.075)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // 3. Ambient stress glow beneath fault epicenter
      const glowRadius = 230 + (pressure / 100) * 140;
      const grad = ctx.createRadialGradient(
        w * 0.64,
        h * 0.48,
        10,
        w * 0.64,
        h * 0.48,
        glowRadius
      );
      if (isRupture) {
        grad.addColorStop(0, "rgba(226, 255, 50, 0.34)");
        grad.addColorStop(0.5, "rgba(56, 242, 209, 0.1)");
        grad.addColorStop(1, "rgba(7, 8, 10, 0)");
      } else if (isCritical) {
        grad.addColorStop(0, "rgba(255, 59, 92, 0.28)");
        grad.addColorStop(0.55, "rgba(255, 59, 92, 0.06)");
        grad.addColorStop(1, "rgba(7, 8, 10, 0)");
      } else {
        grad.addColorStop(0, "rgba(226, 255, 50, 0.15)");
        grad.addColorStop(0.55, "rgba(255, 59, 92, 0.04)");
        grad.addColorStop(1, "rgba(7, 8, 10, 0)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 4. INTERACTIVE MOUSE-REACTIVE TECTONIC PARTICLE & STRESS FILAMENT FIELD
      const mouse = mouseRef.current;
      // Convert mouse screen coords into zoomed world coords
      const worldMx = (mouse.x - cx) / z + cx;
      const worldMy = (mouse.y - cy) / z + cy;
      const interactR = 175;
      const particles = particlesRef.current;
      const energized: TectonicParticle[] = [];

      // Subtle cursor gravity/shear ring when active
      if (mouse.active) {
        const cursorGrad = ctx.createRadialGradient(
          worldMx,
          worldMy,
          4,
          worldMx,
          worldMy,
          interactR
        );
        cursorGrad.addColorStop(
          0,
          isCritical
            ? "rgba(255, 59, 92, 0.14)"
            : "rgba(226, 255, 50, 0.12)"
        );
        cursorGrad.addColorStop(1, "rgba(7, 8, 10, 0)");
        ctx.fillStyle = cursorGrad;
        ctx.beginPath();
        ctx.arc(worldMx, worldMy, interactR, 0, Math.PI * 2);
        ctx.fill();

        // Precision geophysical cursor reticle
        ctx.strokeStyle = isCritical
          ? "rgba(255, 59, 92, 0.32)"
          : "rgba(226, 255, 50, 0.28)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(worldMx, worldMy, 22 + Math.sin(time * 5) * 2.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Tectonic plate natural shear velocity with subtle unique angle offset per particle
        const angleJitter = Math.sin(i * 1.7 + time * 0.35) * 0.14;
        const targetVx = p.plate * (0.22 + (pressure / 100) * 0.28) + angleJitter;
        const targetVy = -p.plate * (0.16 + (pressure / 100) * 0.2) + Math.cos(i * 2.3 + time * 0.3) * 0.12;
        p.vx += (targetVx - p.vx) * 0.04;
        p.vy += (targetVy - p.vy) * 0.04;

        // Mouse tectonic shear + orbital deflection physics
        if (mouse.active) {
          const dx = p.x - worldMx;
          const dy = p.y - worldMy;
          const dist = Math.hypot(dx, dy);
          if (dist < interactR && dist > 1) {
            const norm = 1 - dist / interactR;
            // Repel from core + swirl tangentially like seismic shear waves
            const push = norm * 0.72;
            const swirl = norm * 0.55 * p.plate;
            p.vx += (dx / dist) * push - (dy / dist) * swirl;
            p.vy += (dy / dist) * push + (dx / dist) * swirl;
            p.energy = Math.min(1, p.energy + norm * 0.24);
            if (dist < 135) energized.push(p);
          }
        }

        // Integrate position & wrap cleanly
        p.x += p.vx;
        p.y += p.vy;
        p.energy *= 0.965;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h - 56;
        if (p.y > h - 54) p.y = -10;

        // Draw particle with velocity streak when energized
        const speed = Math.hypot(p.vx, p.vy);
        const radius = p.baseSize + p.energy * 1.9;
        const color =
          p.energy > 0.45
            ? isCritical
              ? "#FF3B5C"
              : "#E2FF32"
            : p.hueType === "sulfur"
              ? "#E2FF32"
              : p.hueType === "quartz"
                ? "#38F2D1"
                : "#FF3B5C";

        const alpha = Math.min(0.95, 0.34 + p.energy * 0.62);

        // Motion tail for blasted / fast particles
        if (speed > 1.8) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 3.2, p.y - p.vy * 3.2);
          ctx.strokeStyle = color;
          ctx.globalAlpha = alpha * 0.45;
          ctx.lineWidth = radius * 0.85;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      // Draw glowing seismic fracture filaments between cursor-energized particles
      ctx.globalAlpha = 1;
      for (let i = 0; i < energized.length; i++) {
        const a = energized[i];
        // Link to mouse cursor
        if (mouse.active) {
          const dm = Math.hypot(a.x - worldMx, a.y - worldMy);
          if (dm < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(worldMx, worldMy);
            ctx.strokeStyle = isCritical
              ? `rgba(255, 59, 92, ${(1 - dm / 120) * 0.35})`
              : `rgba(226, 255, 50, ${(1 - dm / 120) * 0.34})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
        // Link neighboring energized particles
        for (let j = i + 1; j < energized.length; j++) {
          const b = energized[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 92) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(56, 242, 209, ${(1 - d / 92) * 0.32})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // 5. Glowing Tectonic Fault Rift Spine
      const drawFaultPath = (
        pts: { x: number; y: number }[],
        stroke: string,
        width: number,
        glow: string,
        tremorScale: number
      ) => {
        ctx.save();
        ctx.beginPath();
        pts.forEach((pt, i) => {
          const jitterX =
            Math.sin(time * 24 + i * 3.1) * tremorScale * (pressure / 100);
          const jitterY =
            Math.cos(time * 21 + i * 2.4) * tremorScale * (pressure / 100);
          const x = pt.x * w + jitterX;
          const y = pt.y * h + jitterY;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.shadowColor = glow;
        ctx.shadowBlur = isRupture ? 26 : isCritical ? 18 : 12;
        ctx.lineJoin = "miter";
        ctx.stroke();
        ctx.restore();
      };

      const faultColor = isRupture
        ? "#E2FF32"
        : isCritical
          ? "#FF3B5C"
          : "#E2FF32";
      const faultGlow = isRupture
        ? "rgba(226, 255, 50, 0.95)"
        : isCritical
          ? "rgba(255, 59, 92, 0.88)"
          : "rgba(226, 255, 50, 0.68)";

      drawFaultPath(branchA, "rgba(133, 146, 166, 0.4)", 1.2, faultGlow, 1.3);
      drawFaultPath(branchB, "rgba(133, 146, 166, 0.4)", 1.2, faultGlow, 1.3);

      drawFaultPath(
        mainFaultPoints,
        isCritical ? "rgba(255, 59, 92, 0.38)" : "rgba(226, 255, 50, 0.32)",
        isRupture ? 12 : 7,
        faultGlow,
        2.3
      );
      drawFaultPath(
        mainFaultPoints,
        faultColor,
        isRupture ? 3.2 : 2.3,
        faultGlow,
        2.3
      );

      // Seismic sensor nodes along main fault
      mainFaultPoints.forEach((pt, idx) => {
        if (idx % 2 === 1) {
          const nx = pt.x * w;
          const ny = pt.y * h;
          const pulse = 3 + Math.sin(time * 4 + idx) * 1.4;
          ctx.beginPath();
          ctx.arc(nx, ny, pulse, 0, Math.PI * 2);
          ctx.fillStyle = isCritical && idx === 3 ? "#FF3B5C" : "#E2FF32";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(nx, ny, pulse + 7, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(226, 255, 50, 0.28)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // 6. Expanding Seismic Shockwaves
      const nextWaves: RippleWave[] = [];
      for (const wave of wavesRef.current) {
        wave.radius += wave.isQuake ? 5.8 : 2.4;
        const progress = wave.radius / wave.maxRadius;
        const currentAlpha = Math.max(0, wave.alpha * (1 - progress));
        if (progress < 1 && currentAlpha > 0.01) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(wave.x * w, wave.y * h, wave.radius, 0, Math.PI * 2);
          ctx.strokeStyle = wave.color;
          ctx.globalAlpha = currentAlpha;
          ctx.lineWidth = wave.lineWidth * (1 - progress * 0.5);
          ctx.stroke();
          ctx.restore();
          nextWaves.push(wave);
        }
      }
      wavesRef.current = nextWaves;

      // 7. Floating wallet & quake event tags
      const nextTags: FloatingTag[] = [];
      ctx.font = '500 11px "IBM Plex Mono", monospace';
      for (const tag of tagsRef.current) {
        tag.life += 1;
        if (tag.life < tag.maxLife) {
          const fadeIn = Math.min(1, tag.life / 14);
          const fadeOut = Math.min(1, (tag.maxLife - tag.life) / 30);
          const alpha = fadeIn * fadeOut;
          const tx = tag.x * w;
          const ty = tag.y * h - tag.life * 0.14;

          ctx.save();
          ctx.globalAlpha = alpha;
          const textW = Math.max(
            ctx.measureText(tag.label).width,
            tag.sublabel ? ctx.measureText(tag.sublabel).width : 0
          );
          const boxW = textW + 18;
          const boxH = tag.sublabel ? 34 : 22;

          ctx.beginPath();
          ctx.arc(tx, ty + boxH / 2 + 6, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = tag.color;
          ctx.fill();

          ctx.fillStyle = "rgba(10, 12, 16, 0.9)";
          ctx.strokeStyle = tag.color;
          ctx.lineWidth = 1;
          ctx.fillRect(tx - boxW / 2, ty - boxH / 2, boxW, boxH);
          ctx.strokeRect(tx - boxW / 2, ty - boxH / 2, boxW, boxH);

          ctx.fillStyle = "#F3F6FA";
          ctx.textAlign = "center";
          ctx.fillText(tag.label, tx, ty - (tag.sublabel ? 2 : -4));

          if (tag.sublabel) {
            ctx.fillStyle = tag.color;
            ctx.font = '600 9.5px "IBM Plex Mono", monospace';
            ctx.fillText(tag.sublabel, tx, ty + 11);
            ctx.font = '500 11px "IBM Plex Mono", monospace';
          }
          ctx.restore();
          nextTags.push(tag);
        }
      }
      tagsRef.current = nextTags;

      ctx.restore(); // end zoom/shake transform

      // 8. Left-side dark editorial readability vignette
      const leftFade = ctx.createLinearGradient(0, 0, w * 0.58, 0);
      leftFade.addColorStop(0, "rgba(7, 8, 10, 0.92)");
      leftFade.addColorStop(0.62, "rgba(7, 8, 10, 0.65)");
      leftFade.addColorStop(1, "rgba(7, 8, 10, 0)");
      ctx.fillStyle = leftFade;
      ctx.fillRect(0, 0, w * 0.6, h);

      // 9. Live Scrolling Seismograph Strip pinned to bottom
      const stripH = 54;
      const stripY = h - stripH;
      ctx.fillStyle = "rgba(7, 8, 10, 0.86)";
      ctx.fillRect(0, stripY, w, stripH);
      ctx.strokeStyle = "rgba(31, 38, 50, 0.95)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, stripY);
      ctx.lineTo(w, stripY);
      ctx.stroke();

      const baseNoise = 0.07 + (pressure / 100) * 0.24;
      seismoEnergyRef.current = Math.max(
        baseNoise,
        seismoEnergyRef.current * 0.955
      );
      const sample =
        (Math.sin(time * 38) * 0.55 +
          Math.sin(time * 73) * 0.3 +
          (Math.random() - 0.5) * 0.65) *
        seismoEnergyRef.current;

      const buf = seismoBufferRef.current;
      buf.shift();
      buf.push(sample);

      const midY = stripY + stripH / 2;
      ctx.strokeStyle = "rgba(133, 146, 166, 0.16)";
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();

      ctx.beginPath();
      const stepX = w / (buf.length - 1);
      for (let i = 0; i < buf.length; i++) {
        const px = i * stepX;
        const py = midY + buf[i] * (stripH * 0.44);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = isCritical ? "#FF3B5C" : "#E2FF32";
      ctx.lineWidth = 1.7;
      ctx.stroke();

      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = "#8592A6";
      ctx.textAlign = "left";
      ctx.fillText(
        `SEISMOGRAPH // CH-01 SOL // PRESSURE ${Math.round(pressure)}% // ${
          mouse.active ? "CURSOR SHEAR ACTIVE" : "MOVE OR CLICK TO DISTURB FIELD"
        }`,
        16,
        stripY + 16
      );

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleCopyCa = async () => {
    try {
      await navigator.clipboard.writeText(PROTOCOL_CONFIG.contractAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="fault-map"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleSectionClick}
      className={`relative min-h-[85vh] w-full cursor-crosshair overflow-hidden border-b border-[#1F2632] ${
        shaking ? "animate-seismic-shake" : ""
      }`}
    >
      {/* Full-bleed interactive tectonic & particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-label="Live interactive tectonic fault line, particle shear field, and seismograph canvas"
      />

      {/* Foreground Hero Content + Interactive Controls */}
      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-between px-4 pt-12 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Editorial Column with crisp entrance motion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            {/* Status Pill */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded border border-[#1F2632] bg-[#0B0E13]/90 px-3 py-1.5 backdrop-blur-sm">
              <span
                className={`h-2 w-2 rounded-full ${
                  telemetry.phase === "CRITICAL"
                    ? "animate-ping bg-[#FF3B5C]"
                    : "animate-pulse bg-[#E2FF32]"
                }`}
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C6D0DF]">
                {PROTOCOL_CONFIG.isLive
                  ? PROTOCOL_CONFIG.liveLabel
                  : PROTOCOL_CONFIG.launchedLabel}
              </span>
            </div>

            {/* Two-tone Display Headline */}
            <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-[#F3F6FA] sm:text-5xl lg:text-[58px]">
              <span className="block">{PROTOCOL_CONFIG.taglinePrimary}</span>
              <span className="mt-1 block text-[#E2FF32]">
                {PROTOCOL_CONFIG.taglineAccent}
              </span>
            </h1>

            {/* Crisp plain-English pitch */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B2BECE] sm:text-lg">
              {PROTOCOL_CONFIG.description}
            </p>

            {/* Primary CTA + CA Copy Pill */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROTOCOL_CONFIG.links.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#E2FF32] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#07080A] transition-all hover:bg-[#ecff66] hover:shadow-[0_0_26px_rgba(226,255,50,0.45)]"
              >
                Buy {PROTOCOL_CONFIG.ticker}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyCa}
                className="inline-flex items-center gap-2.5 rounded border border-[#273142] bg-[#0B0E13]/90 px-4 py-3 font-mono text-xs text-[#D5DFEC] transition-colors hover:border-[#41516B] hover:text-white cursor-pointer"
              >
                <span className="text-[#78859A]">CA</span>
                <span>{PROTOCOL_CONFIG.contractDisplayShort}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-[#38F2D1]">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#8592A6]">
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </span>
                )}
              </button>

              <a
                href="#simulator"
                className="inline-flex items-center gap-1.5 rounded border border-transparent px-3 py-3 font-mono text-xs uppercase tracking-[0.06em] text-[#8592A6] transition-colors hover:text-[#E2FF32]"
              >
                Try Quake Sim
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>

            {/* Interactive Quick-Play Trigger Bar */}
            <div className="mt-7 max-w-xl rounded border border-[#1F2632] bg-[#0B0E13]/88 p-3.5 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7F8CA1]">
                    Interactive Live Fault Controls
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-[#D5DFEC]">
                    Stress:{" "}
                    <span
                      className={
                        telemetry.pressurePct >= 80
                          ? "font-semibold text-[#FF3B5C]"
                          : "font-semibold text-[#E2FF32]"
                      }
                    >
                      {telemetry.pressurePct}%
                    </span>{" "}
                    · Magnitude{" "}
                    <span className="text-white">
                      M{telemetry.richter.toFixed(1)}
                    </span>{" "}
                    · State{" "}
                    <span className="text-[#38F2D1]">{telemetry.phase}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => injectSellStress(22, 9.5)}
                    className="inline-flex items-center gap-1.5 rounded border border-[#FF3B5C]/50 bg-[#FF3B5C]/12 px-3 py-1.5 font-mono text-[11px] font-medium text-[#FF6B84] transition-colors hover:bg-[#FF3B5C]/25 cursor-pointer"
                  >
                    <Flame className="h-3.5 w-3.5" />
                    Inject Sell
                  </button>
                  <button
                    type="button"
                    onClick={triggerRupture}
                    className="inline-flex items-center gap-1.5 rounded border border-[#E2FF32]/50 bg-[#E2FF32]/12 px-3 py-1.5 font-mono text-[11px] font-medium text-[#E2FF32] transition-colors hover:bg-[#E2FF32]/25 cursor-pointer"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    Trigger Quake
                  </button>
                </div>
              </div>

              {lastQuakeBanner && (
                <div className="mt-2.5 border-t border-[#1F2632] pt-2 font-mono text-[11px] text-[#E2FF32]">
                  &gt; {lastQuakeBanner}
                </div>
              )}
            </div>

            {/* Interactive hint + Pre-launch candor */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[#727F94]">
              <span className="inline-flex items-center gap-1.5 text-[#38F2D1]/90">
                <MousePointerClick className="h-3.5 w-3.5" />
                Move cursor or click map to fire seismic shockwaves
              </span>
              {!PROTOCOL_CONFIG.isLive && (
                <span>· Pre-launch simulation telemetry active.</span>
              )}
            </div>
          </motion.div>

          {/* Right-Edge Tactical Map Controls */}
          <div className="flex justify-end lg:col-span-6">
            <div className="flex flex-row gap-1.5 rounded border border-[#1F2632] bg-[#0A0D12]/85 p-1.5 backdrop-blur-sm lg:flex-col">
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.min(1.65, Number((z + 0.15).toFixed(2))))
                }
                className="flex h-8 w-8 items-center justify-center rounded border border-[#1F2632] bg-[#11151D] text-[#C6D0DF] transition-colors hover:border-[#E2FF32]/60 hover:text-[#E2FF32] cursor-pointer"
                title="Zoom in fault map"
                aria-label="Zoom in fault map"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))
                }
                className="flex h-8 w-8 items-center justify-center rounded border border-[#1F2632] bg-[#11151D] text-[#C6D0DF] transition-colors hover:border-[#E2FF32]/60 hover:text-[#E2FF32] cursor-pointer"
                title="Zoom out fault map"
                aria-label="Zoom out fault map"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="flex h-8 items-center justify-center rounded border border-[#1F2632] bg-[#11151D] px-2 font-mono text-[10px] uppercase text-[#C6D0DF] transition-colors hover:border-[#E2FF32]/60 hover:text-[#E2FF32] cursor-pointer"
                title="Fit fault view"
                aria-label="Reset zoom to fit"
              >
                <Maximize2 className="h-3.5 w-3.5 lg:hidden" />
                <span className="hidden lg:inline">Fit</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
