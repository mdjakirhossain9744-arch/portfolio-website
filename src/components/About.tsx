"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function About() {
  const [skills, setSkills] = useState<any[]>([]);
  const [aboutText, setAboutText] = useState("");

  useEffect(() => {
    // Fetch Skills
    const fetchLiveSkills = async () => {
      try {
        const res = await fetch("/api/skills");
        const result = await res.json();
        if (result.success) setSkills(result.data);
      } catch (error) { console.error("Failed to fetch skills"); }
    };

    // Fetch Profile for About Text
    const fetchProfileData = async () => {
      try {
        const res = await fetch("/api/profile");
        const result = await res.json();
        if (result.success && result.data) setAboutText(result.data.aboutText);
      } catch (error) { console.error("Failed to fetch profile text"); }
    };

    fetchLiveSkills();
    fetchProfileData();
  }, []);

  return (
    <section className="py-24 relative px-4 z-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Dynamic About Text */}
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-panel p-8 md:p-12 rounded-3xl">
          <h3 className="text-2xl font-bold mb-6 text-black dark:text-white">My Expertise</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-line">
            {aboutText || "Loading expertise details..."}
          </p>
        </motion.div>

        {/* Right Side: Live Dynamic Skills */}
        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-panel p-8 md:p-12 rounded-3xl flex flex-col gap-8">
          <h3 className="text-2xl font-bold text-black dark:text-white">Live Skills</h3>
          
          {skills.length === 0 ? (
            <p className="text-gray-500 animate-pulse">Loading skills from database...</p>
          ) : (
            skills.map((skill, index) => (
              <div key={skill._id || index} className="w-full">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{skill.name}</span>
                  <span className="font-bold text-emerald-500">{skill.percentage}%</span>
                </div>
                <div className="h-4 w-full bg-black/5 dark:bg-white/5 rounded-full overflow-hidden border border-black/10 dark:border-white/10 p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 relative flex items-center"
                  >
                    <motion.div 
                      animate={{ x: [0, 8, 0], scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                      className="absolute -right-2 w-5 h-5 bg-white rounded-full shadow-[0_0_15px_#10b981] flex items-center justify-center"
                    >
                      <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            ))
          )}
        </motion.div>

      </div>
    </section>
  );
}