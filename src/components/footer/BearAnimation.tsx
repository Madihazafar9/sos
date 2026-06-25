"use client";

import { motion } from "framer-motion";

export default function BearAnimation() {
  return (
    <div className="relative h-60 flex justify-center items-end">
      <motion.div
        animate={{
          x: [-50, 0, -50],
          rotate: [-5, 5, -5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="text-8xl"
      >
        🐻
      </motion.div>

      <motion.div
        animate={{
          x: [50, 0, 50],
          rotate: [5, -5, 5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="text-8xl"
      >
        🐻
      </motion.div>

      <motion.div
        animate={{
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-20 text-4xl"
      >
        🍯
      </motion.div>
    </div>
  );
}