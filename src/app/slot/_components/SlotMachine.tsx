"use client";

import { useEffect, useState } from "react";
import SlotReel from "./SlotReel";
import SpinLever from "./SpinLever";
import { Coin, Gift, Winner } from "@/lib/Types/slotTypes";
import { fetchCoins, fetchGifts } from "@/lib/apis/slotApi";
import WinnersModal from "./WinnersModal";
import { addWinners } from "@/lib/actions/add-winners";
import Image from "next/image";

export default function SlotMachine() {
  const reelsCount = 5;

  const [reels, setReels] = useState<string[]>(Array(reelsCount).fill("❔"));
  const [spinning, setSpinning] = useState(false);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [winners, setWinners] = useState<(Coin | null)[]>(
    Array(reelsCount).fill(null)
  );
  const [finalGifts, setFinalGifts] = useState<(Gift | null)[]>(
    Array(reelsCount).fill(null)
  );
  const [loading, setLoading] = useState(true);

  // modal state
  const [showWinnersModal, setShowWinnersModal] = useState(false);

  // Fetch data once on mount
  useEffect(() => {
    async function loadData() {
      try {
        const [coinsData, giftsData] = await Promise.all([
          fetchCoins(),
          fetchGifts(),
        ]);
        console.log("loaded:", coinsData.length, giftsData.length);

        setCoins(coinsData);
        setGifts(giftsData);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const spin = async () => {
    if (spinning || coins.length === 0 || gifts.length === 0) return;

    setSpinning(true);
    resetSpinState();

    const audio = playSlotAudio();
    const { pickedCoins, pickedGifts } = prepareSpinData();

    await spinReelsSequentially(pickedCoins, pickedGifts);
    await finalizeSpin(audio, pickedCoins, pickedGifts);
  };

  /* ---------------------- Helper Functions ---------------------- */

  const resetSpinState = () => {
    setReels(Array(reelsCount).fill("❔"));
    setWinners(Array(reelsCount).fill(null));
    setFinalGifts(Array(reelsCount).fill(null));
  };

  const playSlotAudio = () => {
    const audio = new Audio("/slot-machine-coin-payout-1-188227.mp3");
    audio.loop = true;
    audio.play();
    return audio;
  };

  const prepareSpinData = () => {
    let availableCoins = [...coins];
    const pickedCoins: typeof coins = [];

    for (let i = 0; i < reelsCount; i++) {
      if (availableCoins.length === 0) break;

      const gift = gifts[i];
      let filteredCoins = availableCoins;

      if (gift?.is_orange === "1") {
        filteredCoins = availableCoins.filter((c) => c.is_orange === "1");
      } else {
        filteredCoins = availableCoins.filter((c) => c.is_orange === "0");
      }

      if (filteredCoins.length === 0) continue;

      const randomIndex = Math.floor(Math.random() * filteredCoins.length);
      const chosenCoin = filteredCoins[randomIndex];

      if (chosenCoin) {
        pickedCoins.push(chosenCoin);
        availableCoins = availableCoins.filter(
          (c) => c.customer_auto_id !== chosenCoin.customer_auto_id
        );
      }
    }

    const pickedGifts: (Gift | null)[] = gifts
      .slice(0, reelsCount)
      .map((g) => g ?? null);

    return { pickedCoins, pickedGifts };
  };

  const spinReelsSequentially = async (
    pickedCoins: typeof coins,
    pickedGifts: (Gift | null)[]
  ) => {
    for (let i = 0; i < reelsCount; i++) {
      await spinSingleReel(i, pickedGifts[i]);
      updateWinnerAndGift(i, pickedCoins[i], pickedGifts[i]);
      await sleep(2000);
    }
  };

  const spinSingleReel = async (index: number, finalGift: Gift | null) => {
    for (let round = 0; round < 2; round++) {
      for (const gift of gifts) {
        const cleanImage = gift.image.replace(/\\/g, "");
        setReels((prev) => {
          const newReels = [...prev];
          newReels[index] = cleanImage;
          return newReels;
        });
        await sleep(500);
      }
    }

    const finalImage = finalGift?.image?.replace(/\\/g, "") || "❔";
    setReels((prev) => {
      const newReels = [...prev];
      newReels[index] = finalImage;
      return newReels;
    });
  };

  const updateWinnerAndGift = (
    index: number,
    coin: Coin | null,
    gift: Gift | null
  ) => {
    setWinners((prev) => {
      const newWinners = [...prev];
      newWinners[index] = coin || null;
      return newWinners;
    });

    setFinalGifts((prev) => {
      const newF = [...prev];
      newF[index] = gift || null;
      return newF;
    });
  };

  const finalizeSpin = async (
    audio: HTMLAudioElement,
    pickedCoins: typeof coins,
    pickedGifts: (Gift | null)[]
  ) => {
    setTimeout(async () => {
      setSpinning(false);
      audio.pause();
      audio.currentTime = 0;

      try {
        const winnersPayload: Winner[] = pickedCoins.map((coin, index) => ({
          coin_id: Number(coin.id),
          customer_id: Number(coin.customer_auto_id),
          gift_id: Number(pickedGifts[index]?.id ?? 0),
        }));

        console.log("Winners payload:", winnersPayload);

        const response = await addWinners(winnersPayload);
        console.log("Winners saved:", response);

        const refreshedCoins = await fetchCoins();
        console.log("Coins refreshed:", refreshedCoins);

        setCoins(refreshedCoins);
      } catch (error) {
        console.error("Error while saving winners:", error);
      }
    }, 1000);
  };

  // Loading State
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-yellow-400">
        <div className="h-16 w-16 animate-spin mb-4 border-4 border-yellow-400 rounded-full border-t-transparent" />
        <p className="text-2xl font-semibold">Loading data...</p>
      </div>
    );
  }

  return (
    <>
      <div className="relative z-20 flex items-center justify-center gap-32 h-full">
        <div className="text-center flex flex-col justify-center items-center">
          <Image
            src="/fonts-without-bg.png"
            alt="Slot Machine"
            width={650}
            height={650}
          />

          <div className="flex gap-12 items-center h-72  px-6 bg-gradient-to-b from-red-900 to-red-950 border-[10px] border-yellow-600 rounded-3xl shadow-[0_0_30px_gold,inset_0_0_20px_rgba(255,255,255,0.3)]">
            {reels.map((r, idx) => (
              <SlotReel key={idx} symbol={r} winner={winners[idx]} />
            ))}
          </div>

          <button
            onClick={() => setShowWinnersModal(true)}
            className="px-4 py-3 mt-6 rounded-xl bg-white/10 text-white hover:bg-white/20"
          >
            Show Winners
          </button>
        </div>

        <SpinLever spinning={spinning} onClick={spin} />
      </div>

      <WinnersModal
        open={showWinnersModal}
        onClose={() => setShowWinnersModal(false)}
        winners={winners}
        gifts={finalGifts}
      />
    </>
  );
}
