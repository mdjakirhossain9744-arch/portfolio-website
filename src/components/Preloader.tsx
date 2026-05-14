"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 0 থেকে 100% কাউন্টডাউন
    let count = 0;
    const interval = setInterval(() => {
      count += Math.floor(Math.random() * 10) + 5; // র‍্যান্ডমভাবে বাড়বে
      if (count >= 100) {
        count = 100;
        clearInterval(interval);
        setTimeout(() => setIsLoading(false), 600); // ১০০% হওয়ার পর একটু ওয়েট করে চলে যাবে
      }
      setProgress(count);
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          // পর্দা উঠার মতো স্লাইড আপ অ্যানিমেশন (Premium Exit)
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
        >
          {/* Background Huge Faded Text */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute text-[8rem] md:text-[15rem] font-black text-white/5 pointer-events-none select-none"
          >
            SIYAM
          </motion.div>
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Main Logo Text (No Dot) */}
            <span className="text-4xl md:text-5xl font-extrabold tracking-[0.3em] text-white mb-6 uppercase">
              SIYAM
            </span>
            
            {/* Progress Bar & Percentage */}
            <div className="flex items-center gap-4">
              <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <span className="text-sm font-bold tracking-widest text-blue-500 w-10">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}