"use client";

import { memo, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SlotReel from "./SlotReel";
import SpinLever from "./SpinLever";
import WinnersModal from "./WinnersModal";
import TShirtReveal from "./TShirtReveal";
import { useSlotMachine } from "@/lib/hooks/useSlotMachine";
import { getTodayLabel } from "@/lib/utils/slotUtils";

/* Light rays behind the reel box — pure CSS, no JS cost */
const RAY_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

function SlotMachine() {
  const {
    reelStates,
    spinning,
    winners,
    showWinnersModal,
    showTShirt,
    spin,
    openWinnersModal,
    closeWinnersModal,
    closeTShirt,
  } = useSlotMachine();

  const dateLabel = useMemo(() => getTodayLabel(), []);

  return (
    <>
      <div className="z-20 py-3 flex items-center justify-center w-full">
        <div className="text-center flex flex-col items-center">

          {/* Logo — floats gently */}
          <div className="animate-float">
            <Image src="/logo.png" alt="Logo" width={300} height={400} priority />
          </div>

          {/* Title */}
          <p className="font-museo-sans text-[#FFD700] text-2xl mt-6 font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Win Your T-shirt! 🦅⚽
          </p>

          {/* Live / idle status badge */}
          <div className={`mt-3 flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all duration-500 ${
            spinning
              ? "bg-[#CE1126] border-white/30 shadow-[0_0_20px_rgba(206,17,38,0.8)]"
              : "bg-white/10 border-white/20"
          }`}>
            <div className="relative w-2.5 h-2.5 flex items-center justify-center">
              {spinning && (
                <span className="absolute inset-0 rounded-full bg-white animate-live-ping" />
              )}
              <span className={`relative w-2.5 h-2.5 rounded-full ${spinning ? "bg-white" : "bg-white/40"}`} />
            </div>
            <span className="text-white text-xs font-bold tracking-widest">
              {spinning ? "LIVE DRAW" : "PULL TO SPIN"}
            </span>
          </div>

          <div className="flex my-8 flex-col items-center">
            {/* Date */}
            <p className="text-[#FFD700] font-bold text-xl mb-5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
              {dateLabel}
            </p>

            {/* Reel box + lever row */}
            <div className="flex items-center gap-24">

              {/* Reel container with animated glow backdrop */}
              <div className="relative">

                {/* Pulsing glow backdrop — GPU (opacity + transform only) */}
                <motion.div
                  className="absolute -inset-6 rounded-3xl pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse, rgba(206,17,38,0.7) 0%, transparent 70%)",
                    filter: "blur(24px)",
                  }}
                  animate={{ opacity: spinning ? [0.6, 1, 0.6] : 0.35, scale: spinning ? [1, 1.06, 1] : 1 }}
                  transition={{ duration: 1.4, repeat: spinning ? Infinity : 0, ease: "easeInOut" }}
                />

                {/* Gold corner accent dots */}
                {(["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"] as const).map((pos, i) => (
                  <div
                    key={i}
                    className={`absolute -m-2 w-4 h-4 rounded-full bg-[#FFD700] z-10 ${pos}`}
                    style={{ filter: "blur(3px)", opacity: 0.8 }}
                  />
                ))}

                {/* Light rays — visible only when spinning */}
                {spinning && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden rounded-3xl">
                    {RAY_ANGLES.map((angle, i) => (
                      <div
                        key={i}
                        className="absolute w-0.5 h-48 origin-bottom opacity-0 animate-border-spin"
                        style={{
                          background: "linear-gradient(to top, rgba(255,215,0,0.4), transparent)",
                          transform: `rotate(${angle}deg) translateY(-50%)`,
                          animationDelay: `${i * 0.12}s`,
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* The actual reel frame */}
                <div
                  className={`relative flex gap-12 items-end px-6 pb-6 pt-4 bg-gradient-to-b from-[#CE1126] to-[#7A0011] border-[10px] rounded-3xl transition-all duration-700 ${
                    spinning
                      ? "border-[#FFD700] shadow-[0_0_60px_rgba(206,17,38,0.8),0_0_120px_rgba(206,17,38,0.3)]"
                      : "border-white shadow-[0_0_40px_rgba(206,17,38,0.4)]"
                  }`}
                >
                  {reelStates.map((state, idx) => (
                    <SlotReel
                      key={idx}
                      index={idx}
                      isSpinning={state.isSpinning}
                      currentCoinId={state.currentCoinId}
                      done={state.done}
                    />
                  ))}
                </div>
              </div>

              <SpinLever spinning={spinning} onClick={spin} />
            </div>
          </div>

          {/* Show Winners button */}
          <motion.button
            onClick={openWinnersModal}
            className="px-8 py-3 rounded-xl bg-[#CE1126] text-white font-bold text-base tracking-wide border border-white/40"
            whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(206,17,38,0.9)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            🦅 Show Winners
          </motion.button>
        </div>
      </div>

      <WinnersModal
        open={showWinnersModal}
        onClose={closeWinnersModal}
        winners={winners}
      />

      <TShirtReveal show={showTShirt} onClose={closeTShirt} />
    </>
  );
}

export default memo(SlotMachine);
