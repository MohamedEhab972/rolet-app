"use client";

import { useCallback, useState } from "react";
import type { RamadanCustomer, ReelState } from "../Types/slotTypes";
import {
  REELS_COUNT,
  WINNERS_PER_REEL,
  SPIN_DURATION_MS,
  CUSTOMER_TICK_MS,
  STATIC_CUSTOMERS,
} from "../constants/slotConstants";
import { sleep } from "../utils/slotUtils";
import { generateWinnersExcel } from "../utils/generateWinnersExcel";

const INITIAL_REEL: ReelState = { isSpinning: false, currentCoinId: null, done: false };
const SPINNING_REEL: ReelState = { isSpinning: true,  currentCoinId: null, done: false };
const DONE_REEL:    ReelState = { isSpinning: false, currentCoinId: null, done: true  };

/** Fisher-Yates shuffle — returns a NEW shuffled array */
function shuffled<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function useSlotMachine() {
  const [reelStates, setReelStates] = useState<ReelState[]>(
    Array(REELS_COUNT).fill(INITIAL_REEL),
  );
  const [spinning, setSpinning]           = useState(false);
  const [winners, setWinners]             = useState<RamadanCustomer[][]>(
    Array.from({ length: REELS_COUNT }, () => []),
  );
  const [showWinnersModal, setShowWinnersModal] = useState(false);
  const [showTShirt, setShowTShirt]             = useState(false);

  const spin = useCallback(async () => {
    if (spinning) return;

    setSpinning(true);
    setWinners(Array.from({ length: REELS_COUNT }, () => []));
    setReelStates(Array(REELS_COUNT).fill(SPINNING_REEL));

    // Pick REELS_COUNT × WINNERS_PER_REEL random employees
    const picked = shuffled(STATIC_CUSTOMERS).slice(0, REELS_COUNT * WINNERS_PER_REEL);
    const groups: RamadanCustomer[][] = Array.from(
      { length: REELS_COUNT },
      (_, i) => picked.slice(i * WINNERS_PER_REEL, (i + 1) * WINNERS_PER_REEL),
    );

    await sleep(SPIN_DURATION_MS);

    for (let c = 0; c < WINNERS_PER_REEL; c++) {
      setReelStates((prev) =>
        prev.map((_state, i) => ({
          isSpinning: false,
          currentCoinId: groups[i][c].coin_id,
          done: false,
        })),
      );
      await sleep(CUSTOMER_TICK_MS);
    }

    setWinners(groups);
    setReelStates(Array(REELS_COUNT).fill(DONE_REEL));
    setSpinning(false);
    setShowTShirt(true);
    setTimeout(() => generateWinnersExcel(groups), 5000);
  }, [spinning]);

  const openWinnersModal  = useCallback(() => setShowWinnersModal(true),  []);
  const closeWinnersModal = useCallback(() => setShowWinnersModal(false), []);
  const closeTShirt       = useCallback(() => setShowTShirt(false),       []);

  return {
    reelStates,
    spinning,
    winners,
    showWinnersModal,
    showTShirt,
    spin,
    openWinnersModal,
    closeWinnersModal,
    closeTShirt,
  };
}
