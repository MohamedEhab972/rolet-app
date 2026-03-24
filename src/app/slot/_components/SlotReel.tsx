"use client";

import { memo, useEffect, useRef, useState } from "react";
import { randomDigitString } from "@/lib/utils/slotUtils";
import {
  DECODE_FRAMES_PER_CHAR,
  DECODE_INTERVAL_MS,
  SPIN_DISPLAY_INTERVAL_MS,
} from "@/lib/constants/slotConstants";

interface SlotReelProps {
  index: number;
  isSpinning: boolean;
  currentCoinId: string | null;
  done: boolean;
}

function SlotReel({ isSpinning, currentCoinId, done }: SlotReelProps) {
  const [settledIds, setSettledIds] = useState<string[]>([]);
  const [decodingDisplay, setDecodingDisplay] = useState<string | null>(null);
  const [spinDisplay, setSpinDisplay] = useState("-");
  const decodingRef = useRef<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  // Spinning: rapid random numbers + reset accumulated list
  useEffect(() => {
    if (!isSpinning) return;
    setSettledIds([]);
    setDecodingDisplay(null);
    decodingRef.current = null;
    const interval = setInterval(
      () => setSpinDisplay(randomDigitString(5)),
      SPIN_DISPLAY_INTERVAL_MS,
    );
    return () => clearInterval(interval);
  }, [isSpinning]);

  // New coinId arrived → decode character-by-character then settle into the list
  useEffect(() => {
    if (!currentCoinId || isSpinning) return;
    if (decodingRef.current === currentCoinId) return;
    decodingRef.current = currentCoinId;

    const target = currentCoinId;
    let frame = 0;
    const totalFrames = target.length * DECODE_FRAMES_PER_CHAR;

    setDecodingDisplay(randomDigitString(target.length));

    const interval = setInterval(() => {
      frame++;
      const locked = Math.min(Math.floor(frame / DECODE_FRAMES_PER_CHAR), target.length);
      setDecodingDisplay(target.slice(0, locked) + randomDigitString(target.length - locked));

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDecodingDisplay(null);
        setSettledIds((prev) => [...prev, target]);
      }
    }, DECODE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [currentCoinId, isSpinning]);

  // Auto-scroll to bottom whenever the list grows or a new decode is in progress
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [settledIds, decodingDisplay]);

  return (
    <div className="flex flex-col items-center">
      {/* Reel display box */}
      <div className="w-44 h-64 bg-gradient-to-b from-[#162d6e] to-[#0d1a4a] border-4 border-[#D4C5A9] rounded-2xl overflow-hidden shadow-[0_0_18px_rgba(212,197,169,0.4)]">
        {isSpinning ? (
          /* Spinning state: single random number in center */
          <div className="w-full h-full flex items-center justify-center">
            <span
              className="font-mono text-3xl font-bold tracking-widest"
              style={{ color: "#00ff88", textShadow: "0 0 8px #00ff88, 0 0 20px #00cc66" }}
            >
              {spinDisplay}
            </span>
          </div>
        ) : (
          /* Settled state: scrollable list of accumulated coin IDs */
          <div
            ref={listRef}
            className="h-full overflow-y-auto p-2 space-y-0.5"
            style={{ scrollbarWidth: "none" }}
          >
            {settledIds.map((id, i) => (
              <div
                key={i}
                className="font-mono text-center font-bold text-sm py-0.5 border-b border-[#D4C5A9]/15"
                style={{ color: "#FFD700", textShadow: "0 0 6px #FFD70088" }}
              >
                {id}
              </div>
            ))}

            {decodingDisplay !== null && (
              <div
                className="font-mono text-center font-bold text-sm py-0.5"
                style={{ color: "#00ff88", textShadow: "0 0 8px #00ff88" }}
              >
                {decodingDisplay}
              </div>
            )}

            {!done && settledIds.length === 0 && decodingDisplay === null && (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-[#D4C5A9]/40 text-2xl font-bold">-</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(SlotReel);
