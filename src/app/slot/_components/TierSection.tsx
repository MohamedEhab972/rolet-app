"use client";

import { memo } from "react";
import type { RamadanCustomer } from "@/lib/Types/slotTypes";
import WinnerCard from "./WinnerCard";

interface TierSectionProps {
  label: string;
  color: string;
  winners: RamadanCustomer[];
}

function TierSection({ label, color, winners }: TierSectionProps) {
  return (
    <div>
      {/* Tier header */}
      <div
        className="flex items-center gap-2 mb-3"
        style={{ borderLeft: `4px solid ${color}`, paddingLeft: "10px" }}
      >
        <span className="font-extrabold text-base uppercase tracking-wider" style={{ color }}>
          {label}
        </span>
        <span className="text-[#1E3A8A]/50 text-sm">
          ({winners.length} winner{winners.length !== 1 ? "s" : ""})
        </span>
      </div>

      {winners.length === 0 ? (
        <p className="text-sm text-[#1E3A8A]/50 pl-3">No winners in this tier</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {winners.map((winner) => (
            <WinnerCard key={winner.coin_id} winner={winner} tierColor={color} />
          ))}
        </div>
      )}
    </div>
  );
}

export default memo(TierSection);
