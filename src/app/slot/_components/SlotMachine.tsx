"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SlotReel from "./SlotReel";
import SpinLever from "./SpinLever";
import { Coin, Gift, Winner } from "@/lib/Types/slotTypes";
import { fetchCoins, fetchGifts } from "@/lib/apis/slotApi";
import WinnersModal from "./WinnersModal";
import { addWinners } from "@/lib/actions/add-winners";
import Image from "next/image";

const EMPTY_SYMBOL = "-";

export default function SlotMachine({
  initialCoins,
  initialGifts,
}: {
  initialCoins: Coin[];
  initialGifts: Gift[];
}) {
  const reelsCount = 5;

  const [reels, setReels] = useState<string[]>(
    Array(reelsCount).fill(EMPTY_SYMBOL)
  );
  const [spinning, setSpinning] = useState(false);
  const [coins, setCoins] = useState<Coin[]>(initialCoins);

  const normalizeImage = useCallback((url?: string) => {
    if (!url) return "";
    return url.replace(/\.jpg$/i, ".jpeg");
  }, []);

  const normalizedInitialGifts = useMemo(
    () =>
      initialGifts.map((g) => ({
        ...g,
        image: normalizeImage(g.image),
      })),
    [initialGifts, normalizeImage]
  );

  const [gifts, setGifts] = useState<Gift[]>(normalizedInitialGifts);
  const [winners, setWinners] = useState<(Coin | null)[]>(
    Array(reelsCount).fill(null)
  );
  const [finalGifts, setFinalGifts] = useState<(Gift | null)[]>(
    Array(reelsCount).fill(null)
  );

  const [showWinnersModal, setShowWinnersModal] = useState(false);
  const openWinnersModal = useCallback(() => setShowWinnersModal(true), []);
  const closeWinnersModal = useCallback(() => setShowWinnersModal(false), []);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const finalizeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ---------------------- Helpers ---------------------- */

  const sleep = useCallback((ms: number) => new Promise((r) => setTimeout(r, ms)), []);

  /* ---------------------- Cleanup ---------------------- */

  useEffect(() => {
    return () => {
      if (finalizeTimerRef.current) {
        clearTimeout(finalizeTimerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  /* ---------------------- Fallback Fetch ---------------------- */

  useEffect(() => {
    if (coins.length > 0 && gifts.length > 0) return;

    let ignore = false;

    async function loadData() {
      try {
        const [coinsData, giftsData] = await Promise.all([
          fetchCoins(),
          fetchGifts(),
        ]);

        if (ignore) return;

        if (coinsData.length > 0) setCoins(coinsData);
        if (giftsData.length > 0) {
          setGifts(
            giftsData.map((g) => ({
              ...g,
              image: normalizeImage(g.image),
            }))
          );
        }
      } catch (error) {
        console.error("Error loading data:", error);
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, [coins.length, gifts.length, normalizeImage, fetchCoins, fetchGifts]);

  /* ---------------------- Spin Logic ---------------------- */

  const resetSpinState = useCallback(() => {
    setReels(Array(reelsCount).fill(EMPTY_SYMBOL));
    setWinners(Array(reelsCount).fill(null));
    setFinalGifts(Array(reelsCount).fill(null));
  }, [reelsCount]);

  const playSlotAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio("/slot-machine-coin-payout-1-188227.mp3");
    audio.loop = true;
    audio.play();
    audioRef.current = audio;
    return audio;
  }, []);

  const prepareSpinData = useCallback(() => {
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
  }, [coins, gifts, reelsCount]);

  const spinSingleReel = useCallback(
    async (index: number, finalGift: Gift | null) => {
      for (let round = 0; round < 2; round++) {
        for (const gift of gifts) {
          const cleanImage = normalizeImage(gift.image.replace(/\\/g, ""));

          setReels((prev) => {
            const newReels = [...prev];
            newReels[index] = cleanImage;
            return newReels;
          });

          await sleep(500);
        }
      }

      const finalImage =
        normalizeImage(finalGift?.image?.replace(/\\/g, "")) || EMPTY_SYMBOL;

      setReels((prev) => {
        const newReels = [...prev];
        newReels[index] = finalImage;
        return newReels;
      });
    },
    [gifts, normalizeImage, sleep]
  );

  const updateWinnerAndGift = useCallback(
    (index: number, coin: Coin | null, gift: Gift | null) => {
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
    },
    []
  );

  const spinReelsSequentially = useCallback(
    async (pickedCoins: typeof coins, pickedGifts: (Gift | null)[]) => {
      for (let i = 0; i < reelsCount; i++) {
        await spinSingleReel(i, pickedGifts[i]);
        updateWinnerAndGift(i, pickedCoins[i], pickedGifts[i]);
        await sleep(2000);
      }
    },
    [reelsCount, spinSingleReel, updateWinnerAndGift, sleep]
  );

  const finalizeSpin = useCallback(
    (audio: HTMLAudioElement, pickedCoins: typeof coins, pickedGifts: (Gift | null)[]) => {
      if (finalizeTimerRef.current) {
        clearTimeout(finalizeTimerRef.current);
      }

      finalizeTimerRef.current = setTimeout(async () => {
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

          await addWinners(winnersPayload);

          const refreshedCoins = await fetchCoins();
          setCoins(refreshedCoins);
        } catch (error) {
          console.error("Error while saving winners:", error);
        }
      }, 1000);
    },
    [addWinners, fetchCoins]
  );

  const spin = useCallback(async () => {
    if (spinning || coins.length === 0 || gifts.length === 0) return;

    setSpinning(true);
    resetSpinState();

    const audio = playSlotAudio();
    const { pickedCoins, pickedGifts } = prepareSpinData();

    await spinReelsSequentially(pickedCoins, pickedGifts);
    finalizeSpin(audio, pickedCoins, pickedGifts);
  }, [spinning, coins.length, gifts.length, resetSpinState, playSlotAudio, prepareSpinData, spinReelsSequentially, finalizeSpin]);

  /* ---------------------- UI ---------------------- */

  const dateLabel = useMemo(
    () =>
      new Date().toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    []
  );

  return (
    <>
      <div className="relative z-20 py-3 flex items-center justify-center gap-32">
        <div className="text-center flex flex-col items-center mb-28">
          <Image src="/logo.png" alt="Logo" width={500} height={650} priority />
          <Image src="/GGM.png" alt="GGM" width={550} height={650} priority />

          <div className="flex my-10 flex-col items-center">
            <p className="text-yellow-300 font-bold text-xl mb-5 p-3">
              {dateLabel}
            </p>

            <div className="flex gap-12 items-center h-80 px-6 bg-gradient-to-b from-red-900 to-red-950 border-[10px] border-yellow-600 rounded-3xl">
              {reels.map((r, idx) => (
                <SlotReel
                  key={idx}
                  symbol={r}
                  winner={winners[idx]}
                  gifts={finalGifts[idx]}
                />
              ))}
            </div>
          </div>

          <button
            onClick={openWinnersModal}
            className="px-4 py-3 mt-6 rounded-xl bg-white/10 text-white"
          >
            Show Winners
          </button>
        </div>

        <SpinLever spinning={spinning} onClick={spin} />
      </div>

      <WinnersModal
        open={showWinnersModal}
        onClose={closeWinnersModal}
        winners={winners}
        gifts={finalGifts}
      />
    </>
  );
}
