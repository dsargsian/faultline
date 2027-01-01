# MASTER PROMPT — Coin 2: FAULTLINE (`$FAULT`)

> **Mission:** Build an original, category-defining Solana tech-coin web experience (`FAULTLINE` / `$FAULT`) that synthesizes the highest-converting design, narrative, and interactive mechanics of **accrete.lol**, **snowball.fun**, and **thewildfire.xyz** into one unmistakable, launch-ready product.

---

## 1. Strategic Synthesis from the 3 Reference Sites

| Reference | Core Winning DNA to Absorb | What We Improve / Evolve |
| :--- | :--- | :--- |
| **`thewildfire.xyz`** | 3-second visceral physical hook (*"Every New Buy Spreads Like Wildfire"*), full-viewport dark tactical live `<canvas>`, zoom/fit map controls, live wallet callouts, crisp 6-stat telemetry bar, zero-fluff 4-step breakdown + 2×2 spec grid. | Make the hero canvas **directly playable** (visitors can inject sell pressure and trigger a real-time quake shockwave right on the hero canvas) while keeping the razor-sharp tactical clarity. |
| **`snowball.fun`** | Radical plain-English transparency (anti-BS tone), automated creator-fee counter-buy/burn logic with hardcoded circuit breakers, and an **interactive live market simulator** comparing *"With Engine"* vs *"Without It"*. | Integrate the simulator seamlessly into our dark seismic telemetry design with a dual-line SVG price chart, real-time chamber reserve gauge, state-machine indicator, and readable live execution log. |
| **`accrete.lol`** | Solving the *"what happens when hype leaves?"* problem via a permanent backing vault, crisp visual split diagram (**solid real backing** vs **diagonal-hatched hype**), transparent pre-launch disclaimers, and clean interactive floor math. | Pair the active counter-buy engine with a permanent **Bedrock Vault** (`35%` of all fees) and an interactive **Bedrock Floor vs. Hype Calculator** showing per-1M-token floor compounding over time. |

---

## 2. Core Narrative & Token Engine: FAULTLINE (`$FAULT`)

- **Brand Name:** `FAULTLINE`
- **Ticker:** `$FAULT`
- **Primary Hook (3-Second Read):**
  **Every Sell Builds Pressure.**
  **Every Break Fires Back.**
- **Sub-Hook:** *An autonomous Solana seismic fee engine. Trading fees charge an on-chain Fault Chamber. Red candles build tectonic stress. When the fault snaps, it fires an atomic buyback, burns half, pays dip-buyers the rest, and locks a rising Bedrock floor.*

### The 4-Step Programmatic Engine
1. **Every Trade Charges the Fault (`65% / 35%` Fee Split):**
   Every buy and sell generates creator/protocol fees on Solana. `65%` routes into the **Fault Chamber** (active counter-strike SOL reserve); `35%` routes permanently into the **Bedrock Vault** (immutable floor backing that is never spent on quakes).
2. **Sells Build Tectonic Pressure (`PSI` / Richter Scale):**
   Instead of letting red candles bleed momentum to zero, every qualifying sell adds measurable pressure to the live fault line. As cumulative sell pressure approaches the threshold (`-4.0%` drawdown or `15 SOL` net sell streak), the state escalates from `CHARGING` -> `CRITICAL`.
3. **The Quake — Atomic Rupture (`50%` Burn / `50%` Aftershock):**
   When pressure hits `100%`, the Fault Chamber ruptures in a single atomic sweep (capped at `35%` of chamber per rupture so no whale can drain it in one bait):
   - Executes an instant market buyback of `$FAULT`.
   - **50% of bought tokens are permanently burned** (supply shock).
   - **50% are distributed as Aftershock Rewards** to wallets that bought or held through the drawdown.
4. **Anti-Paperhand & Anti-Sybil Hold Filter + Rising Bedrock:**
   Aftershock rewards only unlock for wallets holding through a **60-second seismic stability window** (`>= 0.15 SOL` qualifying buy or active dip hold) with prior on-chain history (blocking fresh Sybil bots). Meanwhile, the `35%` **Bedrock Vault** accumulates hard backing (`SOL + cbBTC + xStocks` index floor) that stays permanently behind every `$FAULT` token.

### Hardcoded Safety & Circuit Breakers (Plain-English Trust)
- **Single-Quake Cap (`35%`):** No single sell wave can empty the Fault Chamber.
- **Recharge Cooldown (`180 sec`):** Prevents back-to-back wash-trade looping.
- **Macro-Crash Brake (`-25%` 1h):** Automatically pauses active quakes during catastrophic market-wide dumps to preserve chamber SOL until volatility stabilizes.
- **Pre-Launch / Live Honesty:** Clearly displays `SIMULATED TELEMETRY — PRE-LAUNCH` until the real Solana mint address is pasted into `src/config/protocol.ts`, at which point the UI switches cleanly to `LIVE ON SOLANA`.

---

## 3. Unique Visual Identity & Art Direction ("Obsidian Basalt & Tectonic Sulfur")

To stand completely apart from Accrete (cosmic black + gold), Snowball (icy light blue), and Wildfire (charcoal + ember orange), FAULTLINE establishes a razor-sharp **Seismic Instrument / Geophysical Observatory** aesthetic:

- **Color System:**
  - Background Primary (Obsidian Basalt): `#07080A`
  - Surface / Panel (Tectonic Slate): `#0E1116`
  - Elevated Module: `#141922`
  - Hairline Instrument Borders: `#1F2632`
  - Primary Accent (Tectonic Acid-Sulfur): `#E2FF32` — active shockwaves, buybacks, Bedrock floor, primary CTA
  - Stress / Fracture Alert (Seismic Crimson): `#FF3B5C` — sell pressure waves, critical stress peaks
  - Stabilization / Verified Signal (Quartz Cyan): `#38F2D1` — aftershock payouts, verified hold timers
  - Primary Text (Cold Quartz): `#F3F6FA`
  - Muted Telemetry Text: `#8592A6`
- **Typography:**
  - **Display (`Chakra Petch`):** Angular, high-precision technical display headers and KPI counters.
  - **Telemetry & Code (`IBM Plex Mono`):** Live Richter readouts, contract addresses, parameter tables, execution logs.
  - **Body (`Inter`):** Clean, effortless plain-English explanations.
- **Signature Visual Textures:**
  - Faint tectonic elevation/plate grid (`rgba(255,255,255,0.03)`) with subtle coordinate ticks.
  - Diagonal 45-degree technical hatch pattern for the "Market Hype" layer vs. solid `#E2FF32` for the "Bedrock Floor".
  - Real-time pulsing sensor LEDs, crisp 1px instrument corners, zero generic purple gradients, zero bloated blur blobs.

---

## 4. Application Architecture & Interactive Feature Scope

### Navigation & Launch Ergonomics
- Minimal sticky dark telemetry header: geometric Faultline SVG emblem + `FAULTLINE`, section anchors (`Fault Map`, `Simulator`, `How It Works`, `Bedrock`, `Safety`), live/sim mode pill, one-click `Copy CA` button, and high-contrast `Buy $FAULT` button.
- Centralized single-file launch config (`src/config/protocol.ts`) so the founder can drop in the live `pump.fun` Contract Address, Dexscreener/X/Telegram URLs, and toggle `isLive: true` in seconds.

### Section 1: Full-Viewport Interactive Tectonic Fault Hero
- Full-bleed HTML5 `<canvas>` rendering:
  - Tectonic plate contour lines & coordinate reticule.
  - A live jagged glowing fault rift across the viewport whose color and micro-tremor intensify dynamically as pressure rises (`0% -> 100%`).
  - Animated concentric P-wave / S-wave rings for buys (sulfur-green), sells (crimson), and catastrophic **Quake Ruptures** (screen micro-shake + bright sulfur shockwave + floating `4xKp...9mQa aftershock +0.42 SOL` callouts).
  - Live real-time scrolling **Seismograph Waveform Strip** pinned to the bottom of the hero canvas showing real-time Richter magnitude (`M1.2` -> `M6.8`).
  - Interactive HUD controls: `+` Zoom In, `−` Zoom Out, `Fit`, plus instant-play triggers (`Inject Sell`, `Trigger Quake`).
- Left-aligned editorial hero block: Two-tone display headline, 2-sentence plain-English pitch, `Buy $FAULT` CTA, copyable CA pill, and honest status banner.

### Section 2: Synchronized 6-Column Live Telemetry Strip
- Bordered monospace telemetry grid synchronized directly with the live hero simulation:
  `FAULT PRESSURE` | `CHAMBER RESERVE` | `QUAKES FIRED` | `SUPPLY BURNED` | `AFTERSHOCKS PAID` | `BEDROCK FLOOR`

### Section 3: Interactive Quake Sandbox Simulator ("Test the Fault Yourself")
- Hands-on stress-test sandbox modeled after Snowball's proven simulator concept, rebuilt for FAULTLINE's mechanics:
  - Chamber Capital Presets: `5 SOL`, `25 SOL`, `100 SOL`.
  - Action Buttons: `Sell 10 SOL`, `Sell 45 SOL`, `Buy 30 SOL`, `Fees Arrive (+4 SOL)`, `Macro Crash (-30%)`, `Reset`.
  - Live dual-series SVG chart comparing **`$FAULT` (Faultline Active)** vs. **Unprotected Token**, marking exact Quake Rupture points and Circuit Breaker pauses.
  - Live State Machine Badge (`CHARGING`, `CRITICAL`, `RUPTURE`, `BREAKER PAUSED`), live Chamber SOL / Burned `$FAULT` / Aftershocks metrics, and an intelligible event log explaining every action.

### Section 4: How It Works (4-Step Mechanical Breakdown + 2×2 Spec Grid)
- Four crisp numbered rows (`01` to `04`) with glowing seismic step indicators, concrete dollar/SOL math examples, and a clean bordered 2×2 protocol parameter summary grid.

### Section 5: Bedrock Floor vs. Market Hype (Interactive Backing Visualizer)
- Accrete-inspired split visualization showing an example Market Cap divided into **Solid Sulfur Bedrock Floor** vs. **Hatched Market Hype**.
- Interactive sliders for `Daily Volume ($)` and `Active Days` dynamically computing:
  - Cumulative Fees Collected
  - Bedrock Vault Value & Floor per `1M $FAULT`
  - Active Chamber Rupture Budget & Estimated Quakes Fired
  - Clear honest caveat that outputs are mathematical projections, not promises.

### Section 6: Why It's Different + Circuit Breakers Matrix
- Three concise, anti-hype pillars explaining why FAULTLINE outperforms passive memecoins.
- Explicit 4-card Circuit Breaker & Anti-Exploit table (Single-Quake Cap, Cooldown, Macro Crash Pause, Anti-Sybil Hold Window).

### Section 7: Radical Transparency Footer
- Plain-English risk & experimental disclaimer, links (`pump.fun`, `X / Twitter`, `Telegram`, `Solscan Vault`), and clean deployment support for Vercel (`vercel.json`) and static export (`STATIC_EXPORT=true npm run build`).

---

## 5. Engineering & Quality Bar
- **Stack:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Lucide Icons, custom high-FPS HTML5 Canvas (`requestAnimationFrame` with DPR scaling & reduced-motion support).
- **Zero broken buttons, zero dead links, zero layout overflow** on desktop (1440px) and mobile (390px).
- **Verify** with `npm run build` (both standard and static export) and inspect live in the headless browser via the browser subagent to confirm visuals, canvas animation, simulator interactivity, and responsive polish.
