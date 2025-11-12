"use client";

import Image from "next/image";

export default function SnowEffect() {
  return (
    <>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-white opacity-60 animate-snow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * -100}px`,
              fontSize: `${Math.random() * 16 + 12}px`,
              animationDuration: `${Math.random() * 6 + 6}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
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
