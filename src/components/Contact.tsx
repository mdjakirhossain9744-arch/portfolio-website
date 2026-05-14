"use client";
import { motion } from "framer-motion";
import { Send, Mail, Phone, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Contact() {
  const [info, setInfo] = useState<any>({ email: "Loading...", phone1: "Loading...", phone2: "", status: "Loading..." });
  
  // Message Form States
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  useEffect(() => {
    const fetchInfo = async () => {
      const res = await fetch("/api/contact");
      const result = await res.json();
      if (result.success && result.info) setInfo(result.info);
    };
    fetchInfo();
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "send_message", payload: formData }),
    });

    if (res.ok) {
      setSuccessMsg(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSuccessMsg(false), 5000); // 5 সেকেন্ড পর সাকসেস মেসেজ চলে যাবে
    }
    setLoading(false);
  };

  return (
    <section className="py-24 relative px-4 z-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Dynamic Contact Info */}
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="inline-block bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6">
            🟢 {info.status || "Available For Work"}
          </div>
          <h2 className="text-5xl md:text-7xl font-extrabold text-black dark:text-white mb-6 leading-tight tracking-tighter">
            Let's build <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">the future.</span>
          </h2>

          <div className="flex flex-col gap-6 mt-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center text-blue-500">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">Email</p>
                <p className="text-black dark:text-white font-medium">{info.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center text-blue-500">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">Phone</p>
                <p className="text-black dark:text-white font-medium">
                  {info.phone1} {info.phone2 && <><br/> {info.phone2}</>}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Working Contact Form */}
        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-panel p-8 md:p-10 rounded-[2.5rem]">
          <form onSubmit={handleSendMessage} className="flex flex-col gap-6">
            <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-6 py-4 text-black dark:text-white focus:border-blue-500 transition-all" required />
            <input type="email" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-6 py-4 text-black dark:text-white focus:border-blue-500 transition-all" required />
            <textarea rows={4} placeholder="Project Details or Message..." value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl px-6 py-4 text-black dark:text-white focus:border-blue-500 transition-all resize-none" required />
            
            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all">
              {loading ? "Sending..." : "Send Message"} <ArrowRight size={18} />
            </button>
            
            {successMsg && (
              <p className="text-emerald-500 font-bold text-center mt-2">✅ Message sent successfully!</p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}