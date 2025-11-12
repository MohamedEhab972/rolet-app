"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Coin } from "@/lib/Types/slotTypes";

interface SlotReelProps {
  symbol: string;
  winner?: Coin | null;
}

export default function SlotReel({ symbol, winner }: SlotReelProps) {
  const [currentSymbol, setCurrentSymbol] = useState(symbol);

  useEffect(() => {
    setCurrentSymbol(symbol);
  }, [symbol]);

  return (
    <div className="relative py-10 w-40 h-60 bg-gradient-to-b from-gray-900 to-black border-4 border-yellow-500 rounded-2xl flex flex-col items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(255,215,0,0.5)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSymbol}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="mb-10 flex justify-center items-center"
        >
          {currentSymbol.endsWith(".jpg") ||
          currentSymbol.endsWith(".png") ||
          currentSymbol.endsWith(".jpeg") ? (
            <Image
              src={
                currentSymbol.startsWith("http")
                  ? currentSymbol
                  : `${currentSymbol}`
              }
              alt="Gift"
              width={100}
              height={100}
              className="object-cover h-28 w-10/12 rounded-xl border-2 border-yellow-400"
            />
          ) : (
            <span className="text-7xl font-bold">{currentSymbol}</span>
          )}
        </motion.div>
      </AnimatePresence>

      {winner && (
        <div className="absolute mb-4 w-7/12 bottom-1 px-4 py-2 rounded-full bg-yellow-600 hover:bg-yellow-700 text-white font-medium shadow-lg transition">
          #{winner.id}
        </div>
      )}
    </div>
  );
}
