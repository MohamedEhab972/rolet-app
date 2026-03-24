"use client";

import { memo, useMemo } from "react";
import Image from "next/image";
import SlotReel from "./SlotReel";
import SpinLever from "./SpinLever";
import WinnersModal from "./WinnersModal";
import { useSlotMachine } from "@/lib/hooks/useSlotMachine";
import { getTodayLabel } from "@/lib/utils/slotUtils";

function SlotMachine() {
  const {
    reelStates,
    spinning,
    winners,
    showWinnersModal,
    spin,
    openWinnersModal,
    closeWinnersModal,
  } = useSlotMachine();

  const dateLabel = useMemo(() => getTodayLabel(), []);

  return (
    <>
      <div className="z-20 py-3 flex items-center justify-center gap-10 w-full pr-44">
        {/* Left: Eid brand logo */}
        <div className="flex justify-center items-center">
          <Image
            src="/Eidthegourmetwaywhite.png"
            alt="Eid the Gourmet Way"
            width={300}
            height={300}
            priority
          />
        </div>

        {/* Center: slot UI */}
        <div className="text-center flex flex-col pr-20 items-center">
          <Image src="/logo.png" alt="Logo" width={300} height={400} priority />
          <p className="font-museo-sans text-white text-2xl mt-10">
            Eid the Gourmet Way – Golden Coin Thankyou Draw
          </p>
          <p className="font-museo-sans text-white text-2xl mt-2">
            Every Coin Counts
          </p>

          <div className="flex my-10 flex-col items-center">
            <p className="text-[#D4C5A9] font-bold text-xl mb-5 p-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
              {dateLabel}
            </p>

            <div className="flex gap-12 items-end px-6 pb-6 pt-4 bg-gradient-to-b from-[#1E3A8A] to-[#162d6e] border-[10px] border-[#D4C5A9] rounded-3xl">
              {reelStates.map((state, idx) => (
                <SlotReel
                  key={idx}
                  index={idx}
                  isSpinning={state.isSpinning}
                  currentCoinId={state.currentCoinId}
                  done={state.done}
                />
              ))}
            </div>
          </div>

          <button
            onClick={openWinnersModal}
            className="px-6 py-3 mt-6 rounded-xl bg-[#1E3A8A] text-[#EDE4D4] font-bold text-base tracking-wide hover:bg-[#162d6e] transition shadow-[0_0_16px_rgba(30,58,138,0.6)] border border-[#D4C5A9]/50"
          >
            🌙 Show Winners
          </button>
        </div>

        {/* Right: spin lever */}
        <div className="flex items-center">
          <SpinLever spinning={spinning} onClick={spin} />
        </div>
      </div>

      <WinnersModal
        open={showWinnersModal}
        onClose={closeWinnersModal}
        winners={winners}
      />
    </>
  );
}

export default memo(SlotMachine);
