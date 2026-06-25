"use client";

import AnimatedLogo from "./AnimatedLogo";

export default function Navbar() {
  return (
    <nav
    
      className="
      fixed top-0
      w-full z-50
      backdrop-blur-xl
      bg-white/10
      border-b border-white/20
      "
    >
      <div className="container mx-auto px-8 py-4 flex justify-between">
        <AnimatedLogo />

        <div className="flex gap-8 text-white">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </nav>
  );
}