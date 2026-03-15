// import FallingLogo from "./_components/FallingLogo";
import Image from "next/image";
import MusicToggle from "./_components/MusicToggle";
import SlotMachine from "./_components/SlotMachine";
import SnowEffect from "./_components/SnowEffect";
import { fetchCoins, fetchGifts } from "@/lib/apis/slotApi";

export default async function SlotPage() {
  const [coins, gifts] = await Promise.all([fetchCoins(), fetchGifts()]);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[url('/bg1.jpg')] bg-cover bg-center bg-no-repeat">
      {/* 🎶 Music Control */}
      <MusicToggle />

      {/* 🎰 Slot Machine */}
      <div className="relative z-20">
        <SlotMachine initialCoins={coins} initialGifts={gifts} />
      </div>

      {/* ❄️ Snow */}
      <SnowEffect />

      {/* 🍊 Powered By Orange */}
      <div className="absolute bottom-0 w-full flex items-center justify-between px-28 gap-5 mb-4 z-1">
        <Image
          src="/Orange 2.png"
          alt="Orange"
          width={430}
          height={300}
          priority
        />
        <Image src="/02.png" alt="Orange" width={600} height={300} priority />
      </div>
    </section>
  );
}
