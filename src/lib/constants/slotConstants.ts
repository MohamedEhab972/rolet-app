import type { RamadanCustomer } from "../Types/slotTypes";

// ── MULTI WINNER MODE ─────────────────────────────────────────────────
export const REELS_COUNT = 6;
export const WINNERS_PER_REEL = 5;

// ── SINGLE WINNER MODE (uncomment to use) ────────────────────────────
// export const REELS_COUNT = 1;
// export const WINNERS_PER_REEL = 1;

// Winners modal display
export const TIER_COLORS = [
  "#60a5fa",
  "#34d399",
  "#fbbf24",
  "#f87171",
  "#a78bfa",
  "#fb923c",
] as const;

// Timing (ms)
export const SPIN_DURATION_MS = 3000;
export const CUSTOMER_TICK_MS = 750;
export const DECODE_INTERVAL_MS = 40;
export const SPIN_DISPLAY_INTERVAL_MS = 80;
export const DECODE_FRAMES_PER_CHAR = 3;

// ── Employee pool — 30 picked randomly each draw ──────────────────────
export const STATIC_CUSTOMERS: RamadanCustomer[] = [
  { coin_id: "1323" },
  { coin_id: "183" },
  { coin_id: "2421" },
  { coin_id: "2235" },
  { coin_id: "591" },
  { coin_id: "3434" },
  { coin_id: "5962" },
  { coin_id: "60" },
  { coin_id: "3251" },
  { coin_id: "100775" },
  { coin_id: "3222" },
  { coin_id: "1113" },
  { coin_id: "1232" },
  { coin_id: "662" },
  { coin_id: "26" },
  { coin_id: "5758" },
  { coin_id: "137" },
  { coin_id: "3177" },
  { coin_id: "518" },
  { coin_id: "6221" },
  { coin_id: "6427" },
  { coin_id: "3605" },
  { coin_id: "5558" },
  { coin_id: "193" },
  { coin_id: "5942" },
  { coin_id: "6383" },
  { coin_id: "188" },
  { coin_id: "6160" },
  { coin_id: "6334" },
  { coin_id: "5851" },
  { coin_id: "384" },
  { coin_id: "4992" },
  { coin_id: "438" },
  { coin_id: "5533" },
  { coin_id: "9999" },
  { coin_id: "762" },
  { coin_id: "6046" },
  { coin_id: "3453" },
  { coin_id: "506" },
  { coin_id: "3617" },
  { coin_id: "2858" },
  { coin_id: "6441" },
  { coin_id: "4485" },
  { coin_id: "6740" },
  { coin_id: "4851" },
  { coin_id: "5948" },
  { coin_id: "6823" },
  { coin_id: "1089" },
  { coin_id: "542" },
  { coin_id: "5902" },
  { coin_id: "6806" },
  { coin_id: "4316" },
  { coin_id: "148" },
  { coin_id: "6527" },
  { coin_id: "1927" },
  { coin_id: "2934" },
  { coin_id: "4649" },
  { coin_id: "53" },
  { coin_id: "319" },
  { coin_id: "3664" },
  { coin_id: "6368" },
  { coin_id: "735" },
  { coin_id: "5120" },
  { coin_id: "2678" },
  { coin_id: "174" },
  { coin_id: "6443" },
  { coin_id: "4412" },
  { coin_id: "6537" },
  { coin_id: "4480" },
  { coin_id: "2409" },
  { coin_id: "2345" },
  { coin_id: "1957" },
  { coin_id: "116" },
  { coin_id: "5082" },
  { coin_id: "6480" },
  { coin_id: "1000007" },
  { coin_id: "6301" },
  { coin_id: "4827" },
  { coin_id: "6655" },
  { coin_id: "49" },
  { coin_id: "181" },
  { coin_id: "5456" },
  { coin_id: "6260" },
  { coin_id: "1810" },
  { coin_id: "4634" },
  { coin_id: "2802" },
  { coin_id: "164" },
];
