"use client";

import { memo, useMemo } from "react";
import Image from "next/image";

function SnowEffect() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 40 }).map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * -100}px`,
        fontSize: `${Math.random() * 16 + 12}px`,
        animationDuration: `${Math.random() * 6 + 6}s`,
        animationDelay: `${Math.random() * 5}s`,
      })),
    []
  );

  return (
    <>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {flakes.map((style, i) => (
          <div
            key={i}
            className="absolute text-white opacity-60 animate-snow"
            style={style}
          >
            <Image src="/Coin.png" alt="Snowflake" width={70} height={70} />
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes snow {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-snow {
          animation: snow linear infinite;
        }
      `}</style>
    </>
  );
}

export default memo(SnowEffect);
