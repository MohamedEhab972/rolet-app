"use client";

import { memo, useMemo } from "react";

type Particle = {
  left: string;
  top: string;
  fontSize: string;
  animationDuration: string;
  animationDelay: string;
};

function RamadanEffect() {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 40 }).map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * -120}px`,
        fontSize: `${Math.random() * 16 + 12}px`,
        animationDuration: `${Math.random() * 6 + 6}s`,
        animationDelay: `${Math.random() * 5}s`,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <div key={i} className="absolute animate-fall" style={p}>
          🌙
        </div>
      ))}
    </div>
  );
}

export default memo(RamadanEffect);
