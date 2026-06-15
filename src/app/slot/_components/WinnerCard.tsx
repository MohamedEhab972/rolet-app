"use client";

import { memo } from "react";
import type { RamadanCustomer } from "@/lib/Types/slotTypes";

interface WinnerCardProps {
  winner: RamadanCustomer;
  tierColor: string;
}

function WinnerCard({ winner, tierColor }: WinnerCardProps) {
  return (
    <div className="flex items-center justify-center p-3 rounded-xl border bg-[#CE1126]/5 border-[#CE1126]/25 hover:bg-[#CE1126]/10 transition-all">
      <div
        className="px-5 py-2 rounded-full font-extrabold text-sm tracking-widest"
        style={{ background: "#CE1126", color: tierColor, border: `2px solid ${tierColor}` }}
      >
        {winner.coin_id}
      </div>
    </div>
  );
}

export default memo(WinnerCard);
