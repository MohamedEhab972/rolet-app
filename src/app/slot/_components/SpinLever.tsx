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
      className="relative w-8 h-48 mt-32 rounded-full bg-gradient-to-b from-yellow-400 to-yellow-700 flex justify-center cursor-pointer origin-top shadow-lg"
      style={{ transform: "rotateZ(-15deg)" }}
      onClick={onClick}
      animate={spinning ? { rotateZ: 35, y: 40 } : { rotateZ: 15, y: 0 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      <motion.div
        className="absolute -top-10 w-16 h-16 bg-gradient-to-b from-red-500 to-red-800 rounded-full border-4 border-yellow-600"
        animate={spinning ? { y: 70 } : { y: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
      />
    </motion.div>
  );
}

export default memo(SpinLever);
