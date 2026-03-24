"use client";

import { memo } from "react";
import type { RamadanCustomer } from "@/lib/Types/slotTypes";
import { formatTransactionTime } from "@/lib/utils/slotUtils";

interface WinnerCardProps {
  winner: RamadanCustomer;
  tierColor: string;
}

function WinnerCard({ winner, tierColor }: WinnerCardProps) {
  const transTime = formatTransactionTime(winner.trans_time);

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border bg-[#D4C5A9]/40 border-[#1E3A8A]/20 hover:bg-[#1E3A8A]/10 transition-all">
      {/* Coin badge */}
      <div
        className="flex-none w-12 h-12 rounded-full flex flex-col items-center justify-center shadow border-2"
        style={{ background: "#1E3A8A", borderColor: tierColor }}
      >
        <span className="text-[#D4C5A9] text-[8px] font-semibold uppercase">
          Coin
        </span>
        <span
          className="font-extrabold text-xs leading-tight"
          style={{ color: tierColor }}
        >
          #{winner.coin_id}
        </span>
      </div>

      {/* Customer info */}
      <div className="min-w-0 flex-1">
        <div className="font-bold text-[#1E3A8A] text-sm truncate">
          {winner.customer_name}
        </div>
        <div className="text-xs text-[#1E3A8A]/70 mt-0.5">
          📞 {winner.customer_phone}
        </div>
        <div className="text-xs text-[#1E3A8A]/55 mt-0.5">
          🕒 {transTime} · 🏪 #{winner.store_id.trim()}
        </div>
      </div>
    </div>
  );
}

export default memo(WinnerCard);
