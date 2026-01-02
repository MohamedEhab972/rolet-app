"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Coin, Gift } from "@/lib/Types/slotTypes";

interface SlotReelProps {
  symbol: string;
  winner?: Coin | null;
  gifts?: Gift | null;
}

export default function SlotReel({ symbol, winner, gifts }: SlotReelProps) {
  const [currentSymbol, setCurrentSymbol] = useState(symbol);

  useEffect(() => {
    setCurrentSymbol(symbol);
  }, [symbol]);

  const giftNamePreview = gifts?.name
    ? gifts.name.split(" ").slice(0, 3).join(" ")
    : "";

  return (
    <div className="relative py-8 w-44 h-64 bg-gradient-to-b from-gray-900 to-black border-4 border-yellow-500 rounded-2xl flex flex-col items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(255,215,0,0.5)]">
      {winner && giftNamePreview && (
        <p className="text-yellow-400 font-semibold text-sm text-center">
          {giftNamePreview}
        </p>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSymbol}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="my-4 flex justify-center items-center"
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
              className="object-cover h-28 w-full rounded-xl border-2 border-yellow-400"
            />
          ) : (
            <span className="text-6xl font-bold text-white">
              {currentSymbol}
            </span>
          )}
        </motion.div>
      </AnimatePresence>

      {winner && (
        <div className="my-2 w-7/12 bottom-1 px-4 py-2 rounded-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold text-sm shadow-lg text-center transition">
          #{winner.id}
        </div>
      )}
    </div>
  );
}
