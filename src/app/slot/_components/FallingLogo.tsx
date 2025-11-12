// "use client";

// import { useEffect } from "react";
// import { motion, useAnimation } from "framer-motion";
// import Image from "next/image";

// export default function FallingLogo({
//   left,
//   duration,
// }: {
//   left: string;
//   duration: number;
// }) {
//   const controls = useAnimation();

//   useEffect(() => {
//     async function loop() {
//       while (true) {
//         await controls.start({
//           y: ["-150%", "100%"],
//           transition: { duration, ease: "linear" },
//         });
//         controls.set({ y: "-150%" });
//       }
//     }
//     loop();
//   }, [controls, duration]);

//   return (
//     <motion.div
//       animate={controls}
//       className="absolute w-32 h-32 select-none"
//       style={{ left }}
//     >
//       <Image
//         src="/logo_white.png"
//         alt="Logo"
//         width={128}
//         height={128}
//         draggable={false}
//         style={{ pointerEvents: "none" }}
//       />
//     </motion.div>
//   );
// }
