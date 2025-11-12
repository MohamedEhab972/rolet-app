"use client";

import { Coin, Gift } from "@/lib/Types/slotTypes";
import React from "react";
import { X } from "lucide-react";
import Image from "next/image";

export default function WinnersModal({
  open,
  onClose,
  winners,
  gifts,
}: {
  open: boolean;
  onClose: () => void;
  winners: (Coin | null)[];
  gifts: (Gift | null)[];
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-[Poppins]">
      {/* 🎄 Snowy backdrop */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0d1b1e]/90 to-[#123524]/90 backdrop-blur-sm animate-pulse"
        onClick={onClose}
      />

      {/* 🎅 Christmas Decorations */}
      <div className="absolute top-10 left-10 text-5xl animate-bounce-slow">
        🎅
      </div>
      <div className="absolute top-14 right-14 text-6xl animate-bounce-slow delay-500">
        🎄
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-7xl animate-pulse">
        🎁
      </div>

      {/* ❄️ Snowflakes animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-white opacity-70 animate-snow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * -50}px`,
              fontSize: `${Math.random() * 16 + 10}px`,
              animationDuration: `${Math.random() * 5 + 5}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            ❄️
          </div>
        ))}
      </div>

      {/* 🎁 Modal content */}
      <div className="relative z-10 w-[90%] max-w-3xl bg-gradient-to-b from-[#1b2e1f] to-[#2b3f23] text-white rounded-2xl shadow-[0_0_40px_gold,0_0_60px_red] border-2 border-green-500 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 border-b border-green-400/40 pb-2">
          <h2 className="text-3xl font-extrabold text-red-400 flex items-center gap-2">
            🎄 Christmas Winners
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 transition-all"
          >
            <X className="w-5 h-5 text-red-300" />
          </button>
        </div>

        {/* Winners list */}
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-red-400 scrollbar-track-transparent">
          {winners.length === 0 || winners.every((w) => w === null) ? (
            <p className="text-center text-gray-300">No winners yet 🎅</p>
          ) : (
            winners.map((w, idx) => {
              const gift = gifts[idx];
              if (!w) {
                return (
                  <div
                    key={idx}
                    className="p-3 bg-[#ffffff0a] rounded-md border border-gray-700"
                  >
                    <div className="text-sm text-gray-300">Slot {idx + 1}</div>
                    <div className="mt-1 text-red-400 font-medium">
                      No winner 😢
                    </div>
                  </div>
                );
              }

              const cleanImage = gift?.image?.replace(/\\/g, "") ?? "";

              return (
                <div
                  key={w.customer_auto_id + "-" + idx}
                  className={`flex gap-4 items-center p-3 rounded-md border transition-all ${
                    w.is_orange === "1"
                      ? "bg-orange-500/10 border-orange-400 shadow-[0_0_20px_orange]"
                      : "bg-[#ffffff0a] border-green-600/40 hover:bg-green-600/10"
                  }`}
                >
                  {/* Gift Image */}
                  <div className="w-16 h-16 flex-none rounded-md overflow-hidden bg-black/40 border border-green-600 relative">
                    {cleanImage ? (
                      <Image
                        src={cleanImage}
                        alt={gift?.name || "gift"}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        🎁
                      </div>
                    )}
                  </div>

                  {/* Winner Info */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-lg font-bold text-green-300 drop-shadow-sm flex items-center gap-1">
                          {w.customer_name}
                          {w.is_orange === "1" && (
                            <span className="text-orange-400 text-xl">🔶</span>
                          )}
                        </div>
                        <div className="text-sm text-gray-300">
                          {w.customer_number}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-sm text-gray-400">Slot</div>
                        <div className="text-xl font-bold text-red-400">
                          {idx + 1}
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 text-sm text-gray-200">
                      Prize:{" "}
                      <span className="font-medium text-yellow-300">
                        {gift?.name ?? "—"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md bg-gradient-to-r from-red-500 to-green-600 font-bold hover:brightness-110 transition-all shadow-[0_0_20px_gold]"
          >
            🎁 Close
          </button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite;
        }

        @keyframes snow {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        .animate-snow {
          animation: snow linear infinite;
        }
      `}</style>
    </div>
  );
}
