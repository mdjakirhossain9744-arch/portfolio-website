"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="relative pointer-events-auto">
        {/* Main Pill */}
        <div className="glass-panel rounded-full px-5 py-2.5 flex items-center justify-between gap-6 md:gap-10 bg-white/70 dark:bg-black/50 backdrop-blur-2xl">
          <div className="font-extrabold text-base tracking-widest cursor-pointer">
            <span className="text-black dark:text-white">SIYAM.</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-gray-500 dark:text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 border-l border-black/10 dark:border-white/10 pl-3 md:pl-6">
            {mounted && (
              <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            )}
            <button className="md:hidden p-1.5 text-gray-500 dark:text-gray-400 hover:text-emerald-500 transition-colors" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Floating Minimal Dropdown for Mobile */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-[60px] right-0 w-48 glass-panel rounded-2xl p-3 flex flex-col gap-1 shadow-2xl bg-white/80 dark:bg-[#0a0a0a]/80"
            >
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 dark:text-gray-300 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-black/5 dark:hover:bg-white/5 px-4 py-3 rounded-xl text-xs font-bold tracking-widest uppercase transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}