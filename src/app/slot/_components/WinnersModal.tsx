"use client";

import { memo, useMemo } from "react";
import { X } from "lucide-react";
import type { RamadanCustomer } from "@/lib/Types/slotTypes";
import WinnerCard from "./WinnerCard";

interface WinnersModalProps {
  open: boolean;
  onClose: () => void;
  winners: RamadanCustomer[][];
}

function WinnersModal({ open, onClose, winners }: WinnersModalProps) {
  const allWinners = useMemo(() => winners.flat(), [winners]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-[Poppins]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#D4C5A9]/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Ramadan decorations */}
      <div className="absolute top-10 left-10 text-5xl animate-bounce-slow">
        🌙
      </div>
      <div className="absolute top-14 right-14 text-6xl animate-bounce-slow delay-500">
        🕌
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-7xl animate-pulse">
        🪔
      </div>

      {/* Modal panel */}
      <div className="relative z-10 w-[92%] max-w-4xl bg-[#EDE4D4] text-[#1E3A8A] rounded-2xl shadow-[0_0_40px_#1E3A8A55,0_8px_32px_#0005] border-2 border-[#1E3A8A] p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 border-b border-[#1E3A8A]/30 pb-3">
          <h2 className="text-2xl font-extrabold text-[#1E3A8A] flex items-center gap-2">
            🌙 Ramadan Kareem — Winners
          </h2>
          <span className="text-sm text-[#1E3A8A]/60 font-medium">
            {allWinners.length} winner{allWinners.length !== 1 ? "s" : ""}
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#1E3A8A]/10 hover:bg-[#1E3A8A]/20 transition-all"
            aria-label="Close winners modal"
          >
            <X className="w-5 h-5 text-[#1E3A8A]" />
          </button>
        </div>

        {allWinners.length === 0 ? (
          <p className="text-center text-[#1E3A8A]/70 py-8">
            No winners yet 🌙
          </p>
        ) : (
          <div className="max-h-[65vh] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-[#1E3A8A] scrollbar-track-transparent">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allWinners.map((winner) => (
                <WinnerCard key={winner.coin_id} winner={winner} tierColor="#fbbf24" />
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md bg-[#1E3A8A] text-[#EDE4D4] font-bold hover:bg-[#162d6e] transition-all shadow-[0_0_16px_#1E3A8A66]"
          >
            🌙 Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(WinnersModal);
