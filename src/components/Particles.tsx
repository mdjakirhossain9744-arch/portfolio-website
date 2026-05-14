"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Particles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // ৩০টি ডিজিটাল কণা তৈরি করা
  const particles = Array.from({ length: 30 });

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 5 + Math.random() * 10;
        
        return (
          <motion.div
            key={i}
            initial={{ y: -100, opacity: 0, x: `${left}vw` }}
            animate={{ 
              y: "120vh", 
              opacity: [0, 1, 0.5, 0],
            }}
            transition={{ 
              duration: duration, 
              repeat: Infinity, 
              delay: delay,
              ease: "linear"
            }}
            className="absolute w-1 h-1 md:w-1.5 md:h-1.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,1)]"
          />
        );
      })}
    </div>
  );
}