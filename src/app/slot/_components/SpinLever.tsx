"use client";

import { memo } from "react";
import { motion } from "framer-motion";

function SpinLever({
  spinning,
  onClick,
}: {
  spinning: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      className="relative w-10 h-48 mt-16 rounded-full bg-gradient-to-b from-[#D4C5A9] to-[#a89878] flex justify-center cursor-pointer origin-top shadow-lg"
      style={{ transform: "rotateZ(-15deg)" }}
      onClick={onClick}
      animate={spinning ? { rotateZ: 35, y: 40 } : { rotateZ: 15, y: 0 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      <motion.div
        className="absolute -top-7 w-16 h-16 bg-gradient-to-b from-[#2a52b8] to-[#1E3A8A] rounded-full border-4 border-[#D4C5A9]"
        animate={spinning ? { y: 70 } : { y: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
      />
    </motion.div>
  );
}

export default memo(SpinLever);
