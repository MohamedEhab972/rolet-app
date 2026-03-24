import type { RamadanCoinsData } from "../Types/slotTypes";

// Reel configuration
export const REELS_COUNT = 4;
export const COIN_COUNTS = [1, 2, 3, 4] as const;
export const GROUP_KEYS: (keyof RamadanCoinsData)[] = [
  "has_1_coin",
  "has_2_coins",
  "has_3_coins",
  "has_4_coins",
];

// Winners modal display
export const TIER_LABELS = ["1 Coin", "2 Coins", "3 Coins", "4 Coins"] as const;
export const TIER_COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171"] as const;

// Timing (ms)
export const SPIN_DURATION_MS = 3000;
export const CUSTOMER_TICK_MS = 750;
export const DECODE_INTERVAL_MS = 40;
export const SPIN_DISPLAY_INTERVAL_MS = 80;
export const DECODE_FRAMES_PER_CHAR = 3;
