import SlotMachine from "./_components/SlotMachine";
import SnowEffect from "./_components/SnowEffect";

export default async function SlotPage() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[url('/backgroudGroup.png')] bg-cover bg-center bg-no-repeat">

      {/* Dark base overlay for depth */}
      <div className="absolute inset-0 bg-black/35 pointer-events-none" />

      {/* Stadium spotlight — top left */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top left, rgba(255,255,255,0.12), transparent 65%)",
        }}
      />
      {/* Stadium spotlight — top right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top right, rgba(255,255,255,0.12), transparent 65%)",
        }}
      />

      {/* Red vignette edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(100,0,0,0.45) 100%)",
        }}
      />

      {/* ⚽ Football particles */}
      <SnowEffect />

      {/* 🎰 Slot Machine */}
      <div className="relative z-20 w-full">
        <SlotMachine />
      </div>
    </section>
  );
}
