"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";
import { useState, useEffect } from "react";

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects");
        const result = await res.json();
        if (result.success) {
          setProjects(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch projects");
      }
      setLoading(false);
    };
    fetchProjects();
  }, []);

  return (
    <section className="py-24 relative px-4 z-10">
      <div className="max-w-7xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-black dark:text-white mb-4 tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">Projects</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400">Some of my recent creative works</p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 italic">No projects found. Add some from the Admin Dashboard!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }} // একটার পর একটা আসবে
                className="glass-panel rounded-3xl overflow-hidden group flex flex-col cursor-pointer"
              >
                {/* Project Image Area */}
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500 z-10" />
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Tech Stack Overlay (Hover-e vese uthbe) */}
                  <div className="absolute bottom-4 left-4 right-4 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-xs font-bold text-white tracking-widest uppercase bg-blue-600/80 backdrop-blur-md px-3 py-2 rounded-lg inline-block">
                      {project.techStack}
                    </p>
                  </div>
                </div>

                {/* Project Details Area */}
                <div className="p-6 flex flex-col flex-grow bg-white/50 dark:bg-black/20 backdrop-blur-xl">
                  <h3 className="text-xl font-bold text-black dark:text-white mb-3 group-hover:text-blue-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-grow leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-4 mt-auto border-t border-black/10 dark:border-white/10 pt-4">
                    {project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-sm font-bold transition-all shadow-lg"
                      >
                        <ExternalLink size={16} /> Live View
                      </a>
                    ) : (
                      <button disabled className="flex-1 flex items-center justify-center gap-2 bg-gray-300 dark:bg-gray-800 text-gray-500 py-3 rounded-xl text-sm font-bold cursor-not-allowed">
                        <ExternalLink size={16} /> No Link
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}