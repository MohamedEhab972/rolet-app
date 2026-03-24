// import FallingLogo from "./_components/FallingLogo";
import MusicToggle from "./_components/MusicToggle";
import SlotMachine from "./_components/SlotMachine";
import SnowEffect from "./_components/SnowEffect";

export default async function SlotPage() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[url('/backgroudGroup.png')] bg-cover bg-center bg-no-repeat">
      {/* 🎶 Music Control */}
      <MusicToggle />

      {/* 🎰 Slot Machine */}
      <div className="relative z-20 w-full">
        <SlotMachine />
      </div>

      {/* 🌙 Ramadan Effect */}
      <SnowEffect />
    </section>
  );
}
