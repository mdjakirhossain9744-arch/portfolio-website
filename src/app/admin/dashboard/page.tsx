"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LogOut, Plus, Trash2, Activity, User, Briefcase, Star, Save, Upload, Image as ImageIcon, MessageSquare, Mail } from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("reviews"); 
  const IMGBB_API_KEY = "362b9ed9e8d7fc17cd628afa072b06ba";

  // --- Profile State ---
  const [profileForm, setProfileForm] = useState({ name: "", title: "", heroBio: "", aboutText: "", imageUrl: "", cvUrl: "" });
  const [profileLoading, setProfileLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // --- Skills State ---
  const [skills, setSkills] = useState<any[]>([]);
  const [skillName, setSkillName] = useState("");
  const [skillPercentage, setSkillPercentage] = useState("");
  const [skillLoading, setSkillLoading] = useState(false);

  // --- Projects State ---
  const [projects, setProjects] = useState<any[]>([]);
  const [projectForm, setProjectForm] = useState({ title: "", description: "", imageUrl: "", liveLink: "", techStack: "" });
  const [projectLoading, setProjectLoading] = useState(false);
  const [projectUploadingImage, setProjectUploadingImage] = useState(false);

  // --- Reviews State ---
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewForm, setReviewForm] = useState({ clientName: "", company: "", text: "", rating: 5 });

  // --- Contact & Messages State ---
  const [contactInfo, setContactInfo] = useState({ email: "", phone1: "", phone2: "", status: "" });
  const [messages, setMessages] = useState<any[]>([]);
  const [contactLoading, setContactLoading] = useState(false);

  useEffect(() => {
    fetchProfile(); fetchSkills(); fetchProjects(); fetchReviews(); fetchContactData();
  }, []);

  // ================= FETCH FUNCTIONS =================
  const fetchProfile = async () => { const res = await fetch("/api/profile"); const result = await res.json(); if (result.success && result.data) setProfileForm(result.data); };
  const fetchSkills = async () => { const res = await fetch("/api/skills"); const result = await res.json(); if (result.success) setSkills(result.data); };
  const fetchProjects = async () => { const res = await fetch("/api/projects"); const result = await res.json(); if (result.success) setProjects(result.data); };
  const fetchReviews = async () => { const res = await fetch("/api/reviews"); const result = await res.json(); if (result.success) setReviews(result.data); };
  const fetchContactData = async () => { const res = await fetch("/api/contact"); const result = await res.json(); if (result.success) { if(result.info) setContactInfo(result.info); if(result.messages) setMessages(result.messages); } };

  // ================= PROFILE HANDLERS =================
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return; setUploadingImage(true);
    const formData = new FormData(); formData.append("image", file);
    try { const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, { method: "POST", body: formData }); const data = await response.json(); if (data.success) { setProfileForm({ ...profileForm, imageUrl: data.data.url }); alert("✅ Profile Image Uploaded!"); } } catch (error) { alert("❌ Upload failed."); } setUploadingImage(false);
  };
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault(); setProfileLoading(true); await fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(profileForm) }); alert("✅ Profile Updated!"); setProfileLoading(false);
  };

  // ================= SKILLS HANDLERS =================
  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault(); setSkillLoading(true); await fetch("/api/skills", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: skillName, percentage: Number(skillPercentage) }) }); setSkillName(""); setSkillPercentage(""); fetchSkills(); setSkillLoading(false);
  };
  const handleDeleteSkill = async (id: string) => { alert("API will be connected soon!"); };

  // ================= PROJECTS HANDLERS =================
  const handleProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return; setProjectUploadingImage(true);
    const formData = new FormData(); formData.append("image", file);
    try {
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, { method: "POST", body: formData });
      const data = await response.json();
      if (data.success) { setProjectForm({ ...projectForm, imageUrl: data.data.url }); alert("✅ Project Image Uploaded!"); }
    } catch (error) { alert("❌ Upload failed."); }
    setProjectUploadingImage(false);
  };
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault(); setProjectLoading(true);
    const res = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(projectForm) });
    if (res.ok) { setProjectForm({ title: "", description: "", imageUrl: "", liveLink: "", techStack: "" }); fetchProjects(); alert("✅ Project Added!"); }
    setProjectLoading(false);
  };
  const handleDeleteProject = async (id: string) => {
    if(!confirm("Delete this project?")) return;
    const res = await fetch("/api/projects", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (res.ok) fetchProjects();
  };

  // ================= REVIEWS HANDLERS =================
  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(reviewForm) });
    if(res.ok) { setReviewForm({ clientName: "", company: "", text: "", rating: 5 }); fetchReviews(); alert("✅ Review Added!"); }
  };
  const handleDeleteReview = async (id: string) => {
    if(!confirm("Delete this review?")) return;
    const res = await fetch("/api/reviews", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (res.ok) fetchReviews();
  };

  // ================= CONTACT HANDLERS =================
  const handleUpdateContactInfo = async (e: React.FormEvent) => {
    e.preventDefault(); setContactLoading(true); await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "update_info", payload: contactInfo }) }); alert("✅ Contact Info Updated!"); setContactLoading(false);
  };
  const handleDeleteMessage = async (id: string) => {
    if(!confirm("Delete this message?")) return; const res = await fetch("/api/contact", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); if (res.ok) fetchContactData();
  };

  const handleLogout = () => { document.cookie = "admin_token=; Max-Age=0; path=/;"; window.location.href = "/"; };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-8 pt-24 md:pt-8"> 
      <div className="max-w-7xl mx-auto">
        
        {/* TOP NAVIGATION */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 glass-panel p-6 rounded-3xl gap-4 border-b border-blue-500/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]"><Activity size={24} /></div>
            <div><h1 className="text-xl font-bold tracking-widest uppercase">Admin Panel</h1><p className="text-xs text-gray-500 tracking-widest">Master Control Room</p></div>
          </div>
          <div className="flex gap-4">
            <a href="/" target="_blank" className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-bold text-sm tracking-widest transition-all">Live Site</a>
            <button onClick={handleLogout} className="flex items-center gap-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-xl transition-all font-bold text-sm tracking-widest"><LogOut size={16} /> Logout</button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* SIDEBAR MENU */}
          <div className="w-full md:w-64 flex flex-col gap-2">
            {[
              { id: "profile", icon: User, label: "Profile & Text" },
              { id: "skills", icon: Activity, label: "Manage Skills" },
              { id: "projects", icon: Briefcase, label: "Projects & Stats" },
              { id: "reviews", icon: Star, label: "Client Reviews" },
              { id: "contact", icon: Mail, label: "Contact & Inbox" },
            ].map((tab) => (
              <button 
                key={tab.id} onClick={() => setActiveTab(tab.id)} 
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold tracking-wider transition-all ${activeTab === tab.id ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]" : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"}`}
              >
                <tab.icon size={18} /> {tab.label}
              </button>
            ))}
          </div>

          {/* MAIN CONTENT AREA */}
          <div className="flex-1">
            
            {/* 🟢 1. PROFILE TAB */}
            {activeTab === "profile" && (
              <div className="glass-panel p-8 rounded-[2rem]">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-blue-400"><User /> Edit Profile & Main Text</h2>
                <form onSubmit={handleUpdateProfile} className="flex flex-col gap-6">
                  <div className="flex flex-col md:flex-row gap-6 items-center bg-black/50 p-6 rounded-2xl border border-white/10">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-blue-500 flex items-center justify-center bg-white/5">
                      {profileForm.imageUrl ? <img src={profileForm.imageUrl} alt="Profile" className="w-full h-full object-cover" /> : <ImageIcon size={32} className="text-gray-500" />}
                    </div>
                    <div className="flex-1 w-full">
                      <label className="text-sm text-gray-400 mb-2 block">Upload Profile Picture</label>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="profileImageUpload" />
                      <label htmlFor="profileImageUpload" className="cursor-pointer bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all w-fit"><Upload size={18} /> {uploadingImage ? "Uploading..." : "Select Image from PC"}</label>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6 mt-4">
                    <div><label className="text-sm text-gray-400 mb-2 block">Full Name</label><input type="text" value={profileForm.name} onChange={(e) => setProfileForm({...profileForm, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" required /></div>
                    <div><label className="text-sm text-gray-400 mb-2 block">Profession / Title</label><input type="text" value={profileForm.title} onChange={(e) => setProfileForm({...profileForm, title: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" required /></div>
                  </div>
                  <div><label className="text-sm text-gray-400 mb-2 block">Hero Section Bio</label><textarea rows={3} value={profileForm.heroBio} onChange={(e) => setProfileForm({...profileForm, heroBio: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 resize-none" required /></div>
                  <div><label className="text-sm text-gray-400 mb-2 block">About Me Text (My Expertise)</label><textarea rows={4} value={profileForm.aboutText} onChange={(e) => setProfileForm({...profileForm, aboutText: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 resize-none" required /></div>
                  <div><label className="text-sm text-gray-400 mb-2 block">Download CV Link</label><input type="url" value={profileForm.cvUrl} onChange={(e) => setProfileForm({...profileForm, cvUrl: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" required /></div>
                  <button type="submit" disabled={profileLoading || uploadingImage} className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2"><Save size={20} /> {profileLoading ? "Saving..." : "Save Changes to Live Site"}</button>
                </form>
              </div>
            )}

            {/* 🟢 2. SKILLS TAB */}
            {activeTab === "skills" && (
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="glass-panel p-8 rounded-[2rem] h-fit">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-400"><Plus /> Add Skill</h2>
                  <form onSubmit={handleAddSkill} className="flex flex-col gap-4">
                    <input type="text" placeholder="Skill Name" value={skillName} onChange={(e) => setSkillName(e.target.value)} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-blue-500" />
                    <input type="number" placeholder="Percentage (0-100)" min="1" max="100" value={skillPercentage} onChange={(e) => setSkillPercentage(e.target.value)} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-blue-500" />
                    <button type="submit" disabled={skillLoading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl">{skillLoading ? "Adding..." : "Save Skill"}</button>
                  </form>
                </div>
                <div className="glass-panel p-8 rounded-[2rem]">
                  <h2 className="text-xl font-bold mb-6 text-gray-200">Live Skills</h2>
                  <div className="flex flex-col gap-3">
                    {skills.map((skill) => (
                      <div key={skill._id} className="bg-white/5 border border-white/10 p-4 rounded-xl flex justify-between items-center group">
                        <div><h4 className="font-bold">{skill.name}</h4><p className="text-blue-500 font-extrabold text-sm">{skill.percentage}%</p></div>
                        <button onClick={() => handleDeleteSkill(skill._id)} className="text-red-500 hover:bg-red-500 hover:text-white p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"><Trash2 size={16} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 🟢 3. PROJECTS TAB */}
            {activeTab === "projects" && (
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="glass-panel p-8 rounded-[2rem] h-fit">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-400"><Plus /> Add New Project</h2>
                  <form onSubmit={handleAddProject} className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 bg-black/50 p-4 rounded-2xl border border-white/10">
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-blue-500 flex items-center justify-center bg-white/5">
                        {projectForm.imageUrl ? <img src={projectForm.imageUrl} alt="Project" className="w-full h-full object-cover" /> : <ImageIcon size={24} className="text-gray-500" />}
                      </div>
                      <div className="flex-1">
                        <input type="file" accept="image/*" onChange={handleProjectImageUpload} className="hidden" id="projectImageUpload" />
                        <label htmlFor="projectImageUpload" className="cursor-pointer bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 w-fit"><Upload size={16} /> {projectUploadingImage ? "Uploading..." : "Upload Image"}</label>
                      </div>
                    </div>
                    <input type="text" placeholder="Project Title" value={projectForm.title} onChange={(e) => setProjectForm({...projectForm, title: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" />
                    <textarea rows={3} placeholder="Project Description" value={projectForm.description} onChange={(e) => setProjectForm({...projectForm, description: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 resize-none" />
                    <input type="text" placeholder="Technologies (e.g. Next.js, Figma)" value={projectForm.techStack} onChange={(e) => setProjectForm({...projectForm, techStack: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" />
                    <input type="url" placeholder="Live Link (Optional)" value={projectForm.liveLink} onChange={(e) => setProjectForm({...projectForm, liveLink: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" />
                    <button type="submit" disabled={projectLoading || projectUploadingImage} className="w-full mt-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl">{projectLoading ? "Saving..." : "Save Project"}</button>
                  </form>
                </div>
                <div className="glass-panel p-8 rounded-[2rem] h-[700px] overflow-y-auto hide-scrollbar">
                  <h2 className="text-xl font-bold mb-6 text-gray-200">Live Projects ({projects.length})</h2>
                  <div className="flex flex-col gap-4">
                    {projects.length === 0 ? <p className="text-gray-500 italic">No projects yet.</p> : 
                      projects.map((proj) => (
                        <div key={proj._id} className="bg-white/5 border border-white/10 p-4 rounded-2xl relative group flex gap-4 items-center">
                          <img src={proj.imageUrl} alt={proj.title} className="w-20 h-20 rounded-xl object-cover" />
                          <div className="flex-1"><h4 className="font-bold text-blue-400">{proj.title}</h4><p className="text-xs text-gray-400 mt-1 line-clamp-2">{proj.description}</p></div>
                          <button onClick={() => handleDeleteProject(proj._id)} className="text-red-500/50 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all absolute top-4 right-4"><Trash2 size={18} /></button>
                        </div>
                      ))
                    }
                  </div>
                </div>
              </div>
            )}

            {/* 🟢 4. REVIEWS TAB */}
            {activeTab === "reviews" && (
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="glass-panel p-8 rounded-[2rem] h-fit">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-400"><Plus /> Add Client Review</h2>
                  <form onSubmit={handleAddReview} className="flex flex-col gap-4">
                    <input type="text" placeholder="Client Name" value={reviewForm.clientName} onChange={(e) => setReviewForm({...reviewForm, clientName: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" />
                    <input type="text" placeholder="Company / Position" value={reviewForm.company} onChange={(e) => setReviewForm({...reviewForm, company: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" />
                    <textarea rows={4} placeholder="Review Text..." value={reviewForm.text} onChange={(e) => setReviewForm({...reviewForm, text: e.target.value})} required className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 resize-none" />
                    <button type="submit" className="w-full mt-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl">Save Review</button>
                  </form>
                </div>
                <div className="glass-panel p-8 rounded-[2rem] h-[600px] overflow-y-auto hide-scrollbar">
                  <h2 className="text-xl font-bold mb-6 text-gray-200">Live Reviews ({reviews.length})</h2>
                  <div className="flex flex-col gap-4">
                    {reviews.map((rev) => (
                      <div key={rev._id} className="bg-white/5 border border-white/10 p-4 rounded-2xl relative group">
                        <h4 className="font-bold text-blue-400">{rev.clientName}</h4>
                        <p className="text-xs text-gray-400 mb-2">{rev.company}</p>
                        <p className="text-sm text-gray-300 italic">"{rev.text}"</p>
                        <button onClick={() => handleDeleteReview(rev._id)} className="text-red-500/50 hover:text-red-500 opacity-0 group-hover:opacity-100 absolute top-4 right-4"><Trash2 size={18} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 🟢 5. CONTACT & INBOX TAB */}
            {activeTab === "contact" && (
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="glass-panel p-8 rounded-[2rem] h-fit">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-blue-400"><Mail /> Contact Info</h2>
                  <form onSubmit={handleUpdateContactInfo} className="flex flex-col gap-4">
                    <div><label className="text-xs text-gray-400">Primary Email</label><input type="email" value={contactInfo.email} onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" required /></div>
                    <div><label className="text-xs text-gray-400">Phone 1</label><input type="text" value={contactInfo.phone1} onChange={(e) => setContactInfo({...contactInfo, phone1: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" required /></div>
                    <div><label className="text-xs text-gray-400">Phone 2 (Optional)</label><input type="text" value={contactInfo.phone2} onChange={(e) => setContactInfo({...contactInfo, phone2: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" /></div>
                    <div><label className="text-xs text-gray-400">Status</label><input type="text" value={contactInfo.status} onChange={(e) => setContactInfo({...contactInfo, status: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500" required /></div>
                    <button type="submit" disabled={contactLoading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl mt-2">{contactLoading ? "Saving..." : "Save to Live Site"}</button>
                  </form>
                </div>
                <div className="glass-panel p-8 rounded-[2rem] h-[600px] overflow-y-auto hide-scrollbar">
                  <h2 className="text-xl font-bold mb-6 text-gray-200 flex items-center gap-2"><MessageSquare /> Inbox ({messages.length})</h2>
                  <div className="flex flex-col gap-4">
                    {messages.length === 0 ? <p className="text-gray-500 italic">No messages yet.</p> : 
                      messages.map((msg) => (
                        <div key={msg._id} className="bg-white/5 border border-white/10 p-5 rounded-2xl relative group">
                          <button onClick={() => handleDeleteMessage(msg._id)} className="absolute top-4 right-4 text-red-500/50 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16} /></button>
                          <h4 className="font-bold text-blue-400">{msg.name}</h4>
                          <a href={`mailto:${msg.email}`} className="text-xs text-gray-400 hover:text-white underline mb-3 block">{msg.email}</a>
                          <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                          <p className="text-[10px] text-gray-500 mt-4">{new Date(msg.createdAt).toLocaleString()}</p>
                        </div>
                      ))
                    }
                  </div>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}