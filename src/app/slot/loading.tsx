"use client";

export default function SlotLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-yellow-400 bg-[url('/bg1.jpg')] bg-cover bg-center bg-no-repeat">
      <div className="h-16 w-16 animate-spin mb-4 border-4 border-yellow-400 rounded-full border-t-transparent" />
      <p className="text-2xl font-semibold">Loading data...</p>
    </div>
  );
}
