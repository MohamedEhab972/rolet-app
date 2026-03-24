"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RamadanCustomer, ReelState } from "../Types/slotTypes";
import { fetchRamadanCoins } from "../apis/slotApi";
import {
  REELS_COUNT,
  SPIN_DURATION_MS,
  CUSTOMER_TICK_MS,
} from "../constants/slotConstants";
import { sleep } from "../utils/slotUtils";
import { generateWinnersPdf } from "../utils/generateWinnersPdf";

const INITIAL_REEL: ReelState = { isSpinning: false, currentCoinId: null, done: false };
const SPINNING_REEL: ReelState = { isSpinning: true, currentCoinId: null, done: false };
const DONE_REEL: ReelState = { isSpinning: false, currentCoinId: null, done: true };

export function useSlotMachine() {
  const [reelStates, setReelStates] = useState<ReelState[]>(
    Array(REELS_COUNT).fill(INITIAL_REEL),
  );
  const [spinning, setSpinning] = useState(false);
  const [winners, setWinners] = useState<RamadanCustomer[][]>(
    Array(REELS_COUNT).fill([]),
  );
  const [showWinnersModal, setShowWinnersModal] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const playSlotAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    const audio = new Audio("/slot-machine-coin-payout-1-188227.mp3");
    audio.loop = true;
    audio.play();
    audioRef.current = audio;
    return audio;
  }, []);

  const spin = useCallback(async () => {
    if (spinning) return;

    setSpinning(true);
    setWinners(Array(REELS_COUNT).fill([]));
    setReelStates(Array(REELS_COUNT).fill(SPINNING_REEL));

    const audio = playSlotAudio();
    const allCustomers = await fetchRamadanCoins();
    const chunkSize = Math.ceil(allCustomers.length / REELS_COUNT);
    const groups: RamadanCustomer[][] = Array.from({ length: REELS_COUNT }, (_, i) =>
      allCustomers.slice(i * chunkSize, (i + 1) * chunkSize),
    );

    // All reels spin together for SPIN_DURATION_MS
    await sleep(SPIN_DURATION_MS);

    // Cycle through each customer index across all groups simultaneously
    const maxLen = Math.max(...groups.map((g) => g.length), 0);
    for (let c = 0; c < maxLen; c++) {
      setReelStates((prev) =>
        prev.map((state, i) => {
          const customer = groups[i][c];
          return customer
            ? { isSpinning: false, currentCoinId: customer.coin_id, done: false }
            : state;
        }),
      );
      await sleep(CUSTOMER_TICK_MS);
    }

    setWinners(groups);
    setReelStates(Array(REELS_COUNT).fill(DONE_REEL));
    audio.pause();
    audio.currentTime = 0;
    setSpinning(false);
    generateWinnersPdf(groups);
  }, [spinning, playSlotAudio]);

  const openWinnersModal = useCallback(() => setShowWinnersModal(true), []);
  const closeWinnersModal = useCallback(() => setShowWinnersModal(false), []);

  return {
    reelStates,
    spinning,
    winners,
    showWinnersModal,
    spin,
    openWinnersModal,
    closeWinnersModal,
  };
}
