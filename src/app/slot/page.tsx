import MusicToggle from "./_components/MusicToggle";
import SlotMachine from "./_components/SlotMachine";
import SnowEffect from "./_components/SnowEffect";

export default function SlotPage() {
  // const logos = Array.from({ length: 15 }, () => ({
  //   id: Math.random(),
  //   left: `${Math.random() * 90}%`,
  //   duration: 6 + Math.random() * 10,
  // }));

  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center bg-[url('/bg1.jpg')] bg-cover bg-center bg-no-repeat">
      {/* 🎶 Music Control */}
      <MusicToggle />

      {/* ❄️ Falling decorations
      {logos.map((logo) => (
        <FallingLogo key={logo.id} left={logo.left} duration={logo.duration} />
      ))} */}

      {/* 🎰 Slot Machine */}
      <div className="relative z-20">
        <SlotMachine />
      </div>

      {/* 🌟 Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-green-900/10 pointer-events-none" /> */}

      {/* ❄️ Snow moved here */}
      <SnowEffect />
    </section>
  );
}
