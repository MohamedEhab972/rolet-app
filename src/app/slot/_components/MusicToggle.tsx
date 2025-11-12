"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const musicRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    musicRef.current = new Audio("/christmas-music.mp3");
    if (musicRef.current) {
      musicRef.current.loop = true;
      musicRef.current.volume = 0.5;
    }

    return () => {
      if (musicRef.current) {
        musicRef.current.pause();
        musicRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!musicRef.current) return;

    if (isPlaying) {
      musicRef.current.pause();
      setIsPlaying(false);
    } else {
      musicRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => console.warn("Autoplay blocked"));
    }
  };

  return (
    <button
      onClick={toggleMusic}
      className="absolute top-5 right-5 z-30 px-4 py-2 rounded-full bg-red-600/80 hover:bg-red-700 text-white font-medium shadow-lg transition"
    >
      {isPlaying ? "🔇 Stop Music" : "🎵 Play Music"}
    </button>
  );
}
