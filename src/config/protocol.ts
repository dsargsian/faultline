export const PROTOCOL_CONFIG = {
  name: "FAULTLINE",
  ticker: "$FAULT",
  taglinePrimary: "Every Sell Builds Pressure.",
  taglineAccent: "Every Break Fires Back.",
  description:
    "Trading fees charge an on-chain Fault Chamber. Red candles build tectonic stress until the fault snaps — firing an atomic buyback, burning half, paying dip-buyers the rest, and locking a rising Bedrock floor.",

  /**
   * LAUNCH SWITCH:
   * Paste your real Solana mint address below and set `isLive: true` when launching.
   * Every button, badge, and Solscan link on the site updates automatically.
   */
  isLive: false,
  contractAddress: "FAULt7x9K2mPq8vN4wR3cZ6yB5dH1jL8sT9eXpump",
  contractDisplayShort: "FAULt7…eXpump",
  launchedLabel: "Pre-launch telemetry sandbox · Solana Mainnet ready",
  liveLabel: "Live on pump.fun · Autonomous fee engine active",

  links: {
    buyUrl: "https://pump.fun",
    dexscreenerUrl: "https://dexscreener.com/solana",
    solscanChamberUrl: "https://solscan.io",
    solscanBedrockUrl: "https://solscan.io",
    twitterUrl: "https://x.com",
    telegramUrl: "https://t.me",
  },

  /** Core on-chain parameters (mirrors on-chain spec & UI cards) */
  params: {
    feeRatePercent: 1.0, // 1.0% effective trading/creator fee routed to engine
    chamberSharePercent: 65, // 65% of fees -> Fault Chamber (active quakes)
    bedrockSharePercent: 35, // 35% of fees -> Bedrock Vault (permanent floor)
    burnSplitPercent: 50, // 50% of quake buyback burned forever
    aftershockSplitPercent: 50, // 50% of quake buyback paid to verified dip-holders
    ruptureDrawdownPercent: 4.0, // -4.0% local drawdown triggers rupture
    ruptureSellStreakSol: 15, // or 15 SOL net sell streak
    maxChamberPerQuakePercent: 35, // Anti-drain cap per single quake
    cooldownSeconds: 180, // 3-minute recharge cooldown between major quakes
    macroCrashPausePercent: 25, // -25% 1h macro drawdown pauses active fire
    minQualifyingBuySol: 0.15, // Minimum buy to qualify for Aftershock rewards
    holdWindowSeconds: 60, // Anti-paperhand hold window for Aftershock eligibility
    totalSupply: 1_000_000_000, // 1B standard Solana supply
    solPriceUsd: 180,
  },

  /** Baseline telemetry values for the interactive hero simulation */
  initialTelemetry: {
    pressurePct: 68,
    richter: 4.6,
    chamberSol: 42.8,
    quakesFired: 19,
    tokensBurned: 14_820_000,
    aftershocksPaidWallets: 184,
    aftershocksPaidSol: 31.4,
    bedrockVaultUsd: 18_450,
    marketCapUsd: 264_000,
  },
} as const;

export type EnginePhase = "CHARGING" | "CRITICAL" | "RUPTURE" | "COOLDOWN" | "PAUSED";

export interface LiveTelemetryState {
  pressurePct: number;
  richter: number;
  chamberSol: number;
  quakesFired: number;
  tokensBurned: number;
  aftershocksPaidWallets: number;
  bedrockVaultUsd: number;
  phase: EnginePhase;
}
