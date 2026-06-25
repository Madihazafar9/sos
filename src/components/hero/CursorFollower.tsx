"use client";

import { useEffect, useState } from "react";

export default function CursorFollower() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    });
  }, []);

  return (
    <div
      className="fixed w-32 h-32 rounded-full bg-purple-500/20 blur-3xl pointer-events-none"
      style={{
        left: pos.x - 60,
        top: pos.y - 60,
      }}
    />
  );
}