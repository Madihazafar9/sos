"use client";

import { motion } from "framer-motion";

export default function FlyingBird() {
  return (
    <motion.div
      className="fixed text-5xl z-40"
      animate={{
        x: [-100, 1800],
        y: [100, 250, 100],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      🐦
    </motion.div>
  );
}