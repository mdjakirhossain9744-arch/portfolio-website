"use client";
import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "04+", label: "Years Experience" },
    { number: "99%", label: "Success Rate" },
  ];

  return (
    <section className="py-12 relative z-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel text-center py-8 rounded-[2rem]"
          >
            <h3 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500 mb-2">
              {stat.number}
            </h3>
            <p className="text-xs md:text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}