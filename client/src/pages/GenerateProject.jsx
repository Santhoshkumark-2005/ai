import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Plus, ArrowRight, Zap, Sparkles, Send, 
  MessageSquare, History, User, Activity, Layout as LayoutIcon,
  Globe, Database, Cpu, Terminal
} from 'lucide-react';

export default function GenerateProject() {
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const navigate = useNavigate();

  const handleBuild = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setGenerating(true);
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.post('http://localhost:5000/api/projects/generate', { prompt }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Slide-up into the Triple-Pane IDE
      setTimeout(() => {
         navigate(`/project/${data.id}`);
      }, 1200);
    } catch (err) {
      console.error('Generation failed', err);
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-bolt flex flex-col items-center justify-center relative overflow-hidden selection:bg-primary-bolt/50">
      
      {/* Background Decor - Bolt Pulse Glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-primary-bolt/5 rounded-full blur-[140px] pointer-events-none"></div>

      {/* 1. Universal Glass Header */}
      <nav className="fixed top-0 inset-x-0 h-14 px-8 flex items-center justify-between border-b border-border-bolt bg-bg-bolt/80 backdrop-blur-3xl z-50">
        <div className="flex items-center space-x-12">
          <div className="flex items-center space-x-2 text-primary-bolt font-black text-xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
            <Zap size={22} fill="currentColor" />
            <span>bolt.ai</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
           <button onClick={() => navigate('/')} className="bolt-btn-secondary py-1 px-4 text-[10px] uppercase font-black tracking-widest"><History size={16} /></button>
           <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-border-bolt flex items-center justify-center text-[10px] font-bold text-text-muted">U</div>
        </div>
      </nav>

      <div className="max-w-4xl w-full px-6 flex flex-col items-center space-y-14 z-10">
        
        {/* 2. Iconic Bolt Hero Section */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           className="text-center space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-primary-bolt/10 text-primary-bolt border border-primary-bolt/20 text-[10px] font-black uppercase tracking-widest mb-6">
             <Terminal size={12} />
             <span>Public Beta v2.4</span>
          </div>
          <h1 className="text-6xl sm:text-7xl font-extrabold text-white tracking-tighter leading-[1.1]">
            What will you <span className="font-serif-italic font-normal text-white/90">build</span> today?
          </h1>
          <p className="text-lg sm:text-xl text-text-dim font-medium max-w-2xl mx-auto">
            Describe a full-stack project, architecture or API — and we'll architect the blueprint in real-time.
          </p>
        </motion.div>

        {/* 3. The Iconic Bolt Prompt Box */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full bg-zinc-900 border border-border-bolt rounded-3xl p-6 pl-10 shadow-3xl flex flex-col space-y-8 focus-within:border-primary-bolt/40 transition-colors group"
        >
          <textarea
            required
            id="prompt-input"
            rows="4"
            placeholder='How can I help you build something today?'
            className="bg-transparent border-none outline-none w-full text-lg font-medium text-white placeholder:text-zinc-700 resize-none"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <div className="flex items-center justify-between border-t border-white/5 pt-6">
             <div className="flex items-center space-x-2">
                <button className="p-2 rounded-xl bg-white/5 text-text-dim hover:text-white transition-all"><Plus size={20} /></button>
                <div className="h-6 w-px bg-white/5 mx-2"></div>
                <div className="flex items-center space-x-4 opacity-50 px-2 group-focus-within:opacity-100 transition-opacity">
                   <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-text-dim hover:text-primary-bolt cursor-pointer"><Database size={12}/> <span>Database</span></div>
                   <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-text-dim hover:text-primary-bolt cursor-pointer"><Globe size={12}/> <span>Web</span></div>
                </div>
             </div>
             
             <button 
                onClick={handleBuild}
                disabled={generating || !prompt.trim()}
                className="bolt-btn-primary h-12 px-8 uppercase font-black text-xs tracking-widest flex items-center space-x-3 shadow-2xl shadow-primary-bolt/20 group"
             >
               {generating ? (
                 <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Architecting...</span>
                 </div>
               ) : (
                 <div className="flex items-center space-x-3">
                    <span>Build Now</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                 </div>
               )}
             </button>
          </div>
        </motion.div>

        {/* 4. Suggestion Architecture Cards */}
        {!generating && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full pt-8">
             {[
               { icon: Globe, text: "Build a modern e-commerce site", tag: "WEB" },
               { icon: Database, text: "Create a CRM for tech startups", tag: "BACKEND" },
               { icon: Cpu, text: "Design a full-stack AI SaaS kit", tag: "FULLSTACK" }
             ].map((s, i) => (
               <button 
                 key={i} 
                 onClick={() => setPrompt(s.text)}
                 className="flex flex-col items-start p-6 rounded-3xl border border-border-bolt bg-white/[0.01] hover:bg-white/[0.03] text-left transition-all group space-y-4"
               >
                 <div className="flex items-center justify-between w-full">
                    <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-text-dim group-hover:text-primary-bolt transition-colors shrink-0"><s.icon size={20}/></div>
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">{s.tag}</span>
                 </div>
                 <span className="text-sm font-bold text-text-muted group-hover:text-white transition-colors leading-relaxed">{s.text}</span>
               </button>
             ))}
          </div>
        )}
      </div>

      {/* Floating Footer Toolbar */}
      {!generating && (
        <div className="absolute bottom-10 left-0 right-0 flex justify-center z-50">
           <div className="bg-zinc-900 border border-white/10 rounded-2xl p-1 shadow-3xl flex items-center gap-1">
              <div className="px-6 py-2.5 rounded-xl bg-primary-bolt text-white text-[11px] font-black uppercase tracking-[0.2em] shadow-xl">New Architectural Plan</div>
              <div className="h-6 w-px bg-white/10 mx-2"></div>
              <div className="flex items-center space-x-6 px-4 text-text-dim hover:text-white font-black text-[10px] uppercase tracking-widest cursor-pointer transition-all">Support</div>
           </div>
        </div>
      )}
    </div>
  );
}
