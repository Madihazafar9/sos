"use client";

import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
}

export default function Button({ children }: Props) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="
      px-8
      py-4
      rounded-full
      bg-linear-to-r
      from-purple-500
      to-blue-500
      text-white
      font-semibold
      shadow-lg
      "
    >
      {children}
    </motion.button>
  );
}