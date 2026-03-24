"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Manages a looping background audio track.
 * Returns play state and a toggle function.
 */
export function useMusicPlayer(src: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  const toggle = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => console.warn("Autoplay blocked"));
    }
  }, [isPlaying]);

  return { isPlaying, toggle };
}
