"use client";

import { memo, useMemo } from "react";

const FOOTBALL_PARTICLES = ["⚽", "🔴", "⚪", "⭐", "🦅", "🏆"];

type Particle = {
  left: string;
  top: string;
  fontSize: string;
  animationDuration: string;
  animationDelay: string;
  emoji: string;
};

function FootballEffect() {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * -120}px`,
        fontSize: `${Math.random() * 16 + 12}px`,
        animationDuration: `${Math.random() * 6 + 6}s`,
        animationDelay: `${Math.random() * 5}s`,
        emoji: FOOTBALL_PARTICLES[i % FOOTBALL_PARTICLES.length],
      })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute animate-fall"
          style={{
            left: p.left,
            top: p.top,
            fontSize: p.fontSize,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}

export default memo(FootballEffect);
