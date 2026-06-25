"use client";

import { motion } from "framer-motion";

export default function AnimatedLogo() {
  const letters = ["N", "I", "M", "I", "E"];

  return (
    <div className="flex items-center gap-2">
      <motion.div
        animate={{
          x: [0, 50, 100, 150, 200],
          y: [0, -20, 0, -20, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="text-4xl"
      >
        🐦
      </motion.div>

      <div className="flex gap-1">
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.5,
              duration: 0.8,
            }}
            className="text-3xl font-bold text-white"
          >
            {letter}
          </motion.span>
        ))}
      </div>
    </div>
  );
}