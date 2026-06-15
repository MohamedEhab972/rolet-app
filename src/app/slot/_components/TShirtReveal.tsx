"use client";

import { memo, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const CONFETTI_EMOJIS = ["⭐", "🏆", "⚽", "🔴", "⚪", "🎉", "✨", "🥇"];

interface TShirtRevealProps {
  show: boolean;
  onClose: () => void;
}

function TShirtReveal({ show, onClose }: TShirtRevealProps) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        emoji: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
        x: (Math.random() - 0.5) * 800,
        y: (Math.random() - 0.5) * 700,
        rotate: Math.random() * 720,
        delay: Math.random() * 0.5,
        size: 18 + Math.random() * 22,
      })),
    [],
  );

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

          {/* Egyptian flag stripe — top */}
          <div className="absolute top-0 left-0 right-0 h-4 flex overflow-hidden">
            <div className="flex-1 bg-[#CE1126]" />
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-black" />
          </div>
          {/* Egyptian flag stripe — bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-4 flex overflow-hidden">
            <div className="flex-1 bg-[#CE1126]" />
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-black" />
          </div>

          {/* Confetti burst from center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {confetti.map((p, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{ fontSize: p.size }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0, rotate: 0 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  opacity: [0, 1, 1, 0],
                  scale: [0, 1.3, 1, 0.4],
                  rotate: p.rotate,
                }}
                transition={{
                  duration: 2.2,
                  delay: 0.35 + p.delay,
                  ease: "easeOut",
                }}
              >
                {p.emoji}
              </motion.div>
            ))}
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center gap-4 px-6 select-none">
            {/* Title */}
            <motion.h2
              className="text-white text-4xl md:text-5xl font-extrabold text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
              initial={{ y: -70, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 16 }}
            >
              🎉 مبروك الفايز! 🎉
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-[#FFD700] text-xl font-bold text-center drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]"
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 180 }}
            >
              هدية تي شيرت منتخب مصر 🦅
            </motion.p>

            {/* T-Shirt */}
            <motion.div
              className="relative mt-2"
              initial={{ scale: 0, rotate: -20, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 140,
                damping: 9,
              }}
            >
              {/* Pulsing red glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-[#CE1126] blur-2xl"
                animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Pulsing gold glow */}
              <motion.div
                className="absolute inset-0 rounded-full bg-[#FFD700] blur-3xl"
                animate={{ scale: [1.15, 0.9, 1.15], opacity: [0.15, 0.35, 0.15] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating T-shirt */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/Egyptian_National_Team_T-Shirt-removebg-preview.png"
                  alt="Egypt National Team T-Shirt"
                  width={340}
                  height={340}
                  className="relative z-10 drop-shadow-[0_0_50px_rgba(206,17,38,0.95)]"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* Close hint */}
            <motion.p
              className="text-white/45 text-sm mt-2 tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              اضغط في أي مكان للإغلاق
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default memo(TShirtReveal);
