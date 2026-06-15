"use client";

import { memo } from "react";
import { X } from "lucide-react";
import type { RamadanCustomer } from "@/lib/Types/slotTypes";
import WinnerCard from "./WinnerCard";

interface WinnersModalProps {
  open: boolean;
  onClose: () => void;
  winners: RamadanCustomer[][];
}

function WinnersModal({ open, onClose, winners }: WinnersModalProps) {
  if (!open) return null;

  const allWinners = winners.flat();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-[Poppins]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Egyptian flag decorations */}
      <div className="absolute top-8 left-10 text-5xl animate-bounce-slow">🦅</div>
      <div className="absolute top-12 right-12 text-5xl animate-bounce-slow" style={{ animationDelay: "0.5s" }}>⚽</div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-6xl animate-pulse">🏆</div>

      {/* Modal panel */}
      <div className="relative z-10 w-[92%] max-w-4xl bg-white text-[#CE1126] rounded-2xl shadow-[0_0_50px_rgba(206,17,38,0.4),0_8px_32px_#0005] border-2 border-[#CE1126] p-6">

        {/* Egyptian flag stripe at top of modal */}
        <div className="absolute top-0 left-0 right-0 h-2 rounded-t-2xl flex overflow-hidden">
          <div className="flex-1 bg-[#CE1126]" />
          <div className="flex-1 bg-white border-y border-gray-200" />
          <div className="flex-1 bg-black" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-5 border-b border-[#CE1126]/30 pb-3 pt-1">
          <h2 className="text-2xl font-extrabold text-[#CE1126] flex items-center gap-2">
            🦅 منتخب مصر — الفايزين
          </h2>
          <span className="text-sm text-[#CE1126]/60 font-medium">
            {allWinners.length} winner{allWinners.length !== 1 ? "s" : ""}
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#CE1126]/10 hover:bg-[#CE1126]/20 transition-all"
            aria-label="Close winners modal"
          >
            <X className="w-5 h-5 text-[#CE1126]" />
          </button>
        </div>

        {allWinners.length === 0 ? (
          <p className="text-center text-[#CE1126]/70 py-8">
            No winners yet 🦅
          </p>
        ) : (
          <div className="max-h-[65vh] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-[#CE1126] scrollbar-track-transparent">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allWinners.map((winner) => (
                <WinnerCard key={winner.coin_id} winner={winner} tierColor="#FFD700" />
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md bg-[#CE1126] text-white font-bold hover:bg-[#a00d1e] transition-all shadow-[0_0_16px_rgba(206,17,38,0.5)]"
          >
            🦅 Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(WinnersModal);
