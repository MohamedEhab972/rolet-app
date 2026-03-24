"use client";

import { useMusicPlayer } from "@/lib/hooks/useMusicPlayer";

const MUSIC_SRC = "/the_mountain-ramadan-490601.mp3";

export default function MusicToggle() {
  const { isPlaying, toggle } = useMusicPlayer(MUSIC_SRC);

  return (
    <button
      onClick={toggle}
      className="absolute top-5 right-5 z-30 px-4 py-2 rounded-full bg-[#1E3A8A]/80 hover:bg-[#162d6e] text-[#EDE4D4] font-medium shadow-lg transition"
    >
      {isPlaying ? "🔇 Stop Music" : "🎵 Play Music"}
    </button>
  );
}
