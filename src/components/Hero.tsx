"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile");
        const result = await res.json();
        if (result.success && result.data) {
          setProfile(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch profile");
      }
    };
    fetchProfile();
  }, []);

  if (!profile) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 pt-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        
        {/* Left Side: Dynamic Text Content */}
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="order-2 lg:order-1">
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-lg md:text-xl font-medium text-gray-500 dark:text-gray-400 mb-4 tracking-[0.3em] uppercase">
            Hello, I am
          </motion.h2>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-extrabold mb-4 text-black dark:text-white tracking-tighter leading-[1.1] uppercase">
            {profile.name.split(" ").slice(0, -1).join(" ")} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
              {profile.name.split(" ").slice(-1)}
            </span>
          </h1>
          
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-8 tracking-wide uppercase">
            {profile.title}
          </h3>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-xl leading-relaxed">
            {profile.heroBio}
          </p>
          
          <div className="flex flex-wrap gap-5">
            <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold hover:scale-105 hover:shadow-[0_10px_40px_rgba(59,130,246,0.3)] transition-all duration-300">
              <Download size={20} /> Download CV
            </a>
            <a href="#contact" className="flex items-center gap-2 bg-transparent border-2 border-black/20 dark:border-white/20 text-black dark:text-white px-8 py-4 rounded-full font-bold hover:border-black dark:hover:border-white hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300">
              Contact Me <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Dynamic Image with Reverse Hover & Bigger Frame */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="order-1 lg:order-2 flex justify-center relative w-full">
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-emerald-600/20 rounded-[3rem] rotate-3 scale-110 blur-2xl dark:blur-3xl transition-all" />
          
          {/* Image Container (Bigger max-w-[550px]) */}
          <motion.div whileHover={{ y: -15, scale: 1.02, rotate: -2 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="glass-panel w-full aspect-[4/5] md:aspect-square max-w-[550px] rounded-[3rem] p-3 relative z-10 overflow-hidden cursor-pointer">
            <img 
              src={profile.imageUrl} 
              alt={profile.name} 
              /* Reverse Hover: Normal color -> Grayscale on hover */
              className="w-full h-full object-cover rounded-[2.5rem] filter grayscale-0 hover:grayscale transition-all duration-700"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}