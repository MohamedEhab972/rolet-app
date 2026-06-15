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

const SPIN_COLORS = ["#00ff88", "#FFD700", "#ff6644", "#00ccff", "#ff44aa"];

function SlotReel({ index, isSpinning, currentCoinId, done }: SlotReelProps) {
  const [settledIds, setSettledIds] = useState<string[]>([]);
  const [decodingDisplay, setDecodingDisplay] = useState<string | null>(null);
  const [spinDisplay, setSpinDisplay] = useState("-");
  const [spinColorIdx, setSpinColorIdx] = useState(0);
  const [flash, setFlash] = useState(false);
  const decodingRef = useRef<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  /* Spinning: random numbers + cycling color */
  useEffect(() => {
    if (!isSpinning) return;
    setSettledIds([]);
    setDecodingDisplay(null);
    decodingRef.current = null;

    let colorTick = 0;
    const interval = setInterval(() => {
      setSpinDisplay(randomDigitString(5));
      if (colorTick % 3 === 0) setSpinColorIdx((c) => (c + 1) % SPIN_COLORS.length);
      colorTick++;
    }, SPIN_DISPLAY_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isSpinning]);

  /* New coinId → decode + flash */
  useEffect(() => {
    if (!currentCoinId || isSpinning) return;
    if (decodingRef.current === currentCoinId) return;
    decodingRef.current = currentCoinId;

    setFlash(true);
    const flashTimer = setTimeout(() => setFlash(false), 450);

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

    return () => {
      clearInterval(interval);
      clearTimeout(flashTimer);
    };
  }, [currentCoinId, isSpinning]);

  /* Auto-scroll */
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [settledIds, decodingDisplay]);

  const spinColor = SPIN_COLORS[spinColorIdx];

  return (
    <div className="flex flex-col items-center gap-1">
      {/* Reel number label */}
      <span className="text-[#FFD700]/70 text-xs font-bold tracking-widest">
        REEL {index + 1}
      </span>

      {/* Reel box */}
      <div className="relative w-44 h-64 bg-gradient-to-b from-[#7A0011] to-[#1a0000] border-4 border-white rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(206,17,38,0.5)]">

        {/* Scanline overlay — only while spinning */}
        {isSpinning && (
          <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
            <div
              className="absolute left-0 right-0 h-14 animate-scanline"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%)",
              }}
            />
          </div>
        )}

        {/* Winner flash overlay */}
        {flash && (
          <div
            className="absolute inset-0 pointer-events-none z-10 rounded-2xl animate-winner-flash"
            style={{ background: "rgba(255, 215, 0, 0.4)" }}
          />
        )}

        {isSpinning ? (
          <div className="w-full h-full flex items-center justify-center">
            <span
              className="font-mono text-4xl font-black tracking-widest animate-spin-pulse select-none"
              style={{
                color: spinColor,
                textShadow: `0 0 12px ${spinColor}, 0 0 28px ${spinColor}88`,
              }}
            >
              {spinDisplay}
            </span>
          </div>
        ) : (
          <div
            ref={listRef}
            className="h-full overflow-y-auto p-2 space-y-0.5"
            style={{ scrollbarWidth: "none" }}
          >
            {settledIds.map((id, i) => (
              <div
                key={i}
                className="font-mono text-center font-bold text-sm py-0.5 border-b border-white/15"
                style={{ color: "#FFD700", textShadow: "0 0 6px #FFD70088" }}
              >
                {id}
              </div>
            ))}

            {decodingDisplay !== null && (
              <div
                className="font-mono text-center font-bold text-sm py-0.5"
                style={{ color: "#00ff88", textShadow: "0 0 10px #00ff88" }}
              >
                {decodingDisplay}
              </div>
            )}

            {!done && settledIds.length === 0 && decodingDisplay === null && (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-white/30 text-2xl font-bold select-none">—</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(SlotReel);
