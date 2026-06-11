import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  File, Folder, Play, Square, Code, Layout as LayoutIcon, 
  Terminal, Search, Settings, Share2, Download, History, 
  Plus, ChevronDown, Monitor, X, Send, Sparkles, Zap, MessageSquare, 
  ChevronLeft, ChevronRight, Activity, Globe, Database, User, ArrowUp, Clock
} from 'lucide-react';

export default function VerticalWorkspace({ children, project, activeFile, onFileSelect, onDownload }) {
  const [showExplorer, setShowExplorer] = useState(false);

  return (
    <div className="min-h-screen bg-paper flex flex-col items-center pt-24 pb-32 selection:bg-primary-accent/10">
      
      {/* 1. Ultra-Minimalist Floating Header */}
      <header className="h-14 fixed top-4 inset-x-8 max-w-[1200px] mx-auto z-50 bg-white/60 backdrop-blur-3xl rounded-2xl border border-border-light flex items-center justify-between px-6 shadow-2xl shadow-black/5">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2 text-text-main font-black text-lg tracking-tighter">
            <Zap size={18} fill="currentColor" className="text-primary-accent" />
            <span>bolt.ai</span>
          </div>
          <div className="h-4 w-px bg-border-light"></div>
          <div className="flex items-center space-x-3 text-text-dim text-[11px] font-bold uppercase tracking-widest font-mono line-clamp-1 max-w-[200px]">
             <span>{project?.project_name || 'Architecting...'}</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
           <div className="hidden sm:flex -space-x-1.5 mr-4 opacity-50 hover:opacity-100 transition-opacity">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full bg-border-light border-2 border-white flex items-center justify-center text-[8px] font-bold">U</div>
              ))}
           </div>
           <button 
             onClick={onDownload}
             className="px-4 py-1.5 rounded-lg border border-border-light bg-white text-text-main text-[11px] font-bold uppercase tracking-widest hover:border-text-main transition-all flex items-center space-x-2"
           >
             <Download size={14} />
             <span className="hidden md:inline">Export Architecture</span>
           </button>
           <button className="px-4 py-1.5 rounded-lg bg-primary-accent text-white text-[11px] font-bold uppercase tracking-widest shadow-xl shadow-primary-accent/20 flex items-center space-x-2">
             <Zap size={14} fill="currentColor" />
             <span className="hidden md:inline">Deploy Live</span>
           </button>
        </div>
      </header>

      {/* 2. Centered Architectural Feed */}
      <div className="max-w-[760px] w-full px-6 flex flex-col space-y-12">
        
        {/* A. The Prompt Vision Card */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           className="glass-card p-10 rounded-[40px] space-y-6 bg-gradient-to-br from-white to-primary-accent/[0.02]"
        >
           <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-white shrink-0">
                 <User size={18} />
              </div>
              <p className="text-xl font-bold tracking-tight text-text-main leading-snug">
                {project?.description || 'Build a modern cloud architecture...'}
              </p>
           </div>
           
           <div className="flex items-center space-x-4 pt-4 border-t border-border-light opacity-30">
              <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-text-dim">
                 <Clock size={12} />
                 <span>Architected {new Date(project?.created_at || Date.now()).toLocaleTimeString()}</span>
              </div>
           </div>
        </motion.div>

        {/* B. The AI Architect Response Card */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="space-y-8 pl-12"
        >
           <div className="flex items-start space-x-6">
              <div className="w-10 h-10 bg-primary-accent rounded-[35%] flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary-accent/30">
                 <Sparkles size={18} />
              </div>
              <div className="space-y-4">
                 <p className="text-lg font-medium text-text-dim leading-relaxed">
                   I have architected a full-stack foundation for your vision. This includes a modular **React** frontend and a performant **Express** backend with **MySQL** data models for persistent state management.
                 </p>
                 <div className="flex flex-wrap gap-3 pt-2">
                    {['React.js', 'Node.js', 'MySQL', 'JWT Auth', 'Framer Motion'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-secondary-accent/10 text-secondary-accent rounded-full text-[10px] font-black uppercase tracking-widest">{tag}</span>
                    ))}
                 </div>
              </div>
           </div>
        </motion.div>

        {/* C. The Core Code "Blueprint" Card (Shared Feed) */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }} 
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.4 }}
           className="flex flex-col space-y-6"
        >
            <div className="flex items-center justify-between px-4">
               <div className="flex items-center space-x-3 text-text-main font-black text-xs uppercase tracking-[0.2em]">
                  <Activity size={16} className="text-primary-accent" />
                  <span>The Blueprint</span>
               </div>
               <button 
                  onClick={() => setShowExplorer(!showExplorer)}
                  className={`text-[10px] font-black uppercase tracking-widest h-8 px-4 rounded-full border transition-all ${showExplorer ? 'bg-text-main text-white' : 'border-border-light text-text-dim hover:border-text-main'}`}
               >
                  Explorer {showExplorer ? 'on' : 'off'}
               </button>
            </div>

            <div className="flex flex-col space-y-4">
               {/* Vertical File Explorer - Only if toggled */}
               {showExplorer && (
                 <motion.div 
                   initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                   className="p-8 border border-border-light rounded-[32px] bg-white flex flex-col space-y-4 shadow-sm"
                 >
                    <div className="flex flex-wrap gap-2">
                       {project?.generated_output?.files?.map((file, idx) => (
                         <button 
                           key={idx}
                           onClick={() => onFileSelect(idx)}
                           className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                             activeFile === idx ? 'bg-primary-accent/5 border-primary-accent/30 text-primary-accent' : 'border-border-light text-text-dim hover:border-text-main'
                           }`}
                         >
                           {file.file_name}
                         </button>
                       ))}
                    </div>
                 </motion.div>
               )}
               
               {/* THE CODE CONTENT */}
               <div className="glass-card rounded-[40px] overflow-hidden overflow-x-auto min-h-[400px]">
                  <div className="h-12 border-b border-border-light px-8 flex items-center justify-between bg-white/40">
                     <span className="text-[10px] font-black uppercase tracking-widest text-text-dim">Code Editor</span>
                     <div className="flex space-x-1.5 grayscale opacity-30">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                     </div>
                  </div>
                  <div className="p-2">
                    {children}
                  </div>
               </div>
            </div>
        </motion.div>

        {/* D. The Live Frame Card */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6 }}
           className="flex flex-col space-y-6"
        >
            <div className="flex items-center space-x-3 text-text-main font-black text-xs uppercase tracking-[0.2em] px-4">
               <Monitor size={16} className="text-secondary-accent" />
               <span>Output Simulation</span>
            </div>

            <div className="glass-card rounded-[48px] h-[600px] overflow-hidden group shadow-2xl shadow-primary-accent/5 relative">
                {/* Browser Sim Toolbar */}
                <div className="h-12 border-b border-border-light bg-border-light/20 flex items-center px-10 gap-6">
                   <div className="bg-white rounded-full h-7 flex-1 border border-border-light flex items-center px-6 text-[10px] font-mono text-text-dim opacity-50">
                      localhost:5173
                   </div>
                </div>
                {/* Mock UI Content */}
                <div className="flex-1 bg-white h-full flex items-center justify-center relative">
                   <div className="w-full h-full p-20 flex flex-col items-center justify-center space-y-12 text-center opacity-80 scale-90 group-hover:scale-100 transition-transform duration-1000">
                      <div className="w-32 h-32 bg-primary-accent/5 rounded-[40%] flex items-center justify-center">
                         <Activity size={64} className="text-primary-accent" />
                      </div>
                      <h2 className="text-5xl font-black tracking-tighter text-text-main">
                        The Architected Vision
                      </h2>
                      <p className="max-w-md text-text-dim leading-relaxed font-medium">
                        This is a high-fidelity rendering managed by the bolt.ai engine. Your architecture is ready for live deployment.
                      </p>
                      <button className="px-12 py-4 bg-slate-900 rounded-3xl text-white font-black text-xs uppercase tracking-[0.3em] shadow-2xl">
                         Explore Project
                      </button>
                   </div>
                   <div className="absolute top-8 right-8 px-4 py-1.5 rounded-full bg-secondary-accent/90 text-white text-[9px] font-black uppercase tracking-widest shadow-xl">
                      Live Mock Preview
                   </div>
                </div>
            </div>
        </motion.div>

        {/* E. Conclusive Action Footer */}
        <motion.div 
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
           className="pt-20 pb-32 text-center space-y-8"
        >
           <h3 className="text-2xl font-black tracking-tight text-text-main">What's next for this blueprint?</h3>
           <div className="flex justify-center flex-wrap gap-4">
              <button className="ghost-btn px-10 border-2">Refine Architecture</button>
              <button onClick={onDownload} className="btn-bolt-primary px-10 py-5 shadow-2xl">Launch Production ZIP</button>
           </div>
        </motion.div>
      </div>

      {/* 3. Re-Architecting Floating Input Bar */}
      <motion.div 
        layoutId="prompt-bar"
        className="fixed bottom-12 max-w-[760px] w-[calc(100%-48px)] z-40 bg-zinc-900/95 backdrop-blur-2xl border border-white/10 rounded-[32px] p-3 pl-8 pr-3 shadow-[0_40px_100px_rgba(0,0,0,0.3)] flex items-center space-x-4 transition-all"
      >
        <MessageSquare size={20} className="text-zinc-500" />
        <input 
          className="flex-1 bg-transparent border-none outline-none text-white py-4 text-sm font-medium placeholder:text-zinc-600"
          placeholder="Suggest a modification to the blueprint..."
        />
        <button className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center hover:scale-105 transition-all shadow-xl">
          <ArrowUp size={24} />
        </button>
      </motion.div>
    </div>
  );
}
