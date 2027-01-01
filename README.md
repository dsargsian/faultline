# FAULTLINE (`$FAULT`) — Every Sell Builds Pressure. Every Break Fires Back.

An original Solana tech-coin web experience built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, Motion, and custom interactive HTML5 Canvas physics.

## Core Features

- **Interactive Tectonic Fault & Particle Field (`HeroFaultMap`)**: Full-viewport 60fps HTML5 Canvas with 200+ shearing tectonic plate particles that react to mouse movement (shear/orbital deflection + dynamic energy filaments), click-to-fire radial shockwaves, live P-wave/S-wave trade telemetry, `Inject Sell` / `Trigger Quake` HUD controls, zoom/fit controls, and a scrolling live Seismograph strip.
- **Synchronized 6-Column Seismic Telemetry Bar**: Live readout of Fault Pressure, Chamber SOL, Quakes Fired, Burned Supply, Aftershocks Paid, and Bedrock Floor per 1M `$FAULT`.
- **Interactive Quake Sandbox Simulator**: Dual-line price comparison chart (`With Faultline` vs `Without Engine`) with Chamber presets (`5` / `25` / `100 SOL`), sell/buy/fee/macro-crash actions, circuit-breaker trip logic, and a live decision log.
- **Bedrock Vault vs. Market Hype Calculator**: Interactive split-bar visualizer and volume/days/market-cap sliders modeling permanent floor accumulation and supply burns.
- **Scroll-Driven Tectonic Choreography**: Live crustal depth & scroll-velocity tremor rail (`SeismicScrollTrack`), scroll-drawn glowing tectonic rift dividers (`TectonicRiftDivider`), and staggered plate-lock scroll reveals.

## Quick Launch Switch

Before deploying live on Solana / `pump.fun`, edit one file: [`src/config/protocol.ts`](src/config/protocol.ts)
- Set `isLive: true`
- Paste your live `contractAddress` & `contractDisplayShort`
- Update `links` (`buyUrl`, `dexscreenerUrl`, `solscanChamberUrl`, `twitterUrl`, `telegramUrl`)

## Development & Build

```bash
npm install
npm run dev
```

Production build (Vercel / Node):
```bash
npm run build
```

Static export (GitHub Pages / Cloudflare Pages):
```bash
STATIC_EXPORT=true npm run build
```
