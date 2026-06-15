"use client";

import { memo } from "react";
import { motion } from "framer-motion";

function SpinLever({
  spinning,
  onClick,
}: {
  spinning: boolean;
  onClick: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className="relative w-10 h-48 rounded-full bg-gradient-to-b from-[#D4C5A9] to-[#a89878] flex justify-center cursor-pointer origin-top shadow-lg"
        onClick={onClick}
        animate={spinning ? { rotateZ: 35, y: 40 } : { rotateZ: 15, y: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        {/* Lever ball */}
        <motion.div
          className="absolute -top-7 w-16 h-16 rounded-full border-4 border-white overflow-hidden"
          style={{ background: "linear-gradient(to bottom, #CE1126, #7A0011)" }}
          animate={
            spinning
              ? { y: 70, scale: 0.92 }
              : { y: [0, -4, 0], scale: 1 }
          }
          transition={
            spinning
              ? { type: "spring", stiffness: 200 }
              : { y: { duration: 2, repeat: Infinity, ease: "easeInOut" }, scale: {} }
          }
        >
          {/* Inner shine */}
          <div
            className="absolute top-1 left-2 w-5 h-5 rounded-full opacity-30"
            style={{ background: "radial-gradient(circle, white, transparent 70%)" }}
          />
        </motion.div>

        {/* Glow behind ball — breathes when idle, dims when spinning */}
        <motion.div
          className="absolute -top-7 w-16 h-16 rounded-full pointer-events-none"
          style={{
            background: "#CE1126",
            filter: "blur(14px)",
            zIndex: -1,
          }}
          animate={{
            opacity: spinning ? 0.2 : [0.35, 0.8, 0.35],
            scale: spinning ? 1 : [1, 1.25, 1],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* SPIN label */}
      <motion.span
        className="text-xs font-black tracking-[0.3em] text-white/70 select-none"
        animate={{ opacity: spinning ? 0.25 : [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: spinning ? 0 : Infinity }}
      >
        SPIN
      </motion.span>
    </div>
  );
}

export default memo(SpinLever);
