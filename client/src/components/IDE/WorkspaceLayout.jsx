import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  File, Folder, Play, Square, Code, Layout as LayoutIcon, 
  Terminal, Search, Settings, Share2, Download, History, 
  Plus, ChevronDown, Monitor, X, Send, Sparkles, Zap, MessageSquare, 
  ChevronLeft, ChevronRight, Activity, Globe, Database, User
} from 'lucide-react';

export default function WorkspaceLayout({ children, project, activeFile, onFileSelect, onDownload }) {
  const [activeView, setActiveView] = useState('code'); // 'code', 'preview'
  const [showExplorer, setShowExplorer] = useState(true);
  const [showChat, setShowChat] = useState(true);

  return (
    <div className="h-screen w-full bg-bolt flex flex-col overflow-hidden selection:bg-primary-bolt/30">
      
      {/* 1. Dynamic Header */}
      <header className="h-14 bg-bolt border-b border-border-bolt flex items-center justify-between px-6 z-30">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-primary-bolt font-black text-xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
            <Zap size={20} fill="currentColor" />
            <span>bolt.ai</span>
          </div>
          <div className="h-6 w-px bg-border-bolt mx-2"></div>
          <div className="flex items-center space-x-4">
             <div className="bg-slate-800/10 rounded-full h-8 px-4 flex items-center space-x-2 border border-white/5">
                <span className="text-xs font-bold text-white line-clamp-1">{project?.project_name || 'Project'}</span>
             </div>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center space-x-2 bg-slate-900/50 rounded-xl p-1 border border-white/5 shadow-2xl">
           <button 
             onClick={() => setActiveView('code')}
             className={`flex items-center space-x-2 px-6 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'code' ? 'bg-primary-bolt text-white shadow-xl shadow-primary-bolt/20' : 'text-text-muted hover:text-white'}`}
           >
             <Code size={14} />
             <span>Code</span>
           </button>
           <button 
             onClick={() => setActiveView('preview')}
             className={`flex items-center space-x-2 px-6 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'preview' ? 'bg-primary-bolt text-white shadow-xl shadow-primary-bolt/20' : 'text-text-muted hover:text-white'}`}
           >
             <Monitor size={14} />
             <span>Preview</span>
           </button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex -space-x-2 mr-4">
             {[1, 2, 3].map(i => (
               <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-bolt flex items-center justify-center text-[10px] font-bold">U</div>
             ))}
          </div>
          <button className="flex items-center space-x-2 px-5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-bold hover:bg-white/10 transition-all">
            <Share2 size={14} />
            <span>Share</span>
          </button>
          <button 
            onClick={onDownload}
            className="flex items-center space-x-2 px-5 py-1.5 rounded-lg bg-primary-bolt text-white text-xs font-bold shadow-xl shadow-primary-bolt/20"
          >
            <Zap size={14} fill="currentColor" />
            <span>Deploy</span>
          </button>
        </div>
      </header>

      {/* 2. Main Multi-Pane Area */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* A. Chat Sidebar (The AI Brain) - Persistent Bolt behavior */}
        <aside className="w-[420px] bg-bg-sidebar border-r border-border-bolt flex flex-col z-20 shadow-2xl">
          <div className="h-10 flex items-center px-6 border-b border-border-bolt justify-between bg-white/[0.01]">
             <div className="flex items-center space-x-2 text-primary-bolt font-black text-[10px] uppercase tracking-[0.2em]">
                <Activity size={14} />
                <span>AI Architect</span>
             </div>
             <button className="text-text-dim hover:text-white transition-colors"><Search size={14}/></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
             <div className="space-y-4">
                <div className="flex items-start space-x-4">
                   <div className="w-8 h-8 bg-primary-bolt rounded-lg flex items-center justify-center shrink-0">
                      <Sparkles size={16} className="text-white" />
                   </div>
                   <div className="space-y-2 max-w-[85%]">
                      <p className="text-sm text-text-main font-medium leading-relaxed bg-white/[0.03] p-4 rounded-2xl rounded-tl-none border border-white/5">
                        I have initialized the foundation for **{project?.project_name}**. The architecture includes a full React frontend, an Express backend, and MySQL data models. 
                      </p>
                      <p className="text-[10px] text-text-dim font-bold uppercase tracking-widest pl-2">Just now</p>
                   </div>
                </div>

                {/* Progress Visual in Chat */}
                <div className="ml-12 space-y-4 pt-2">
                   {[
                     { label: "Data Modeling", icon: Database, status: "complete" },
                     { label: "API Scaffolding", icon: Globe, status: "complete" },
                     { label: "UI Component Architecture", icon: LayoutIcon, status: "active" }
                   ].map((item, idx) => (
                     <div key={idx} className="flex items-center space-x-4 group">
                        <div className={`p-2 rounded-lg border transition-all ${item.status === 'complete' ? 'bg-accent-bolt/10 border-accent-bolt/20 text-accent-bolt' : 'bg-primary-bolt/5 border-primary-bolt/20 text-primary-bolt animate-pulse'}`}>
                           <item.icon size={14} />
                        </div>
                        <div className="flex-1">
                           <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-white uppercase tracking-wider">{item.label}</span>
                              <span className="text-[10px] text-text-dim uppercase">{item.status}</span>
                           </div>
                           <div className="h-0.5 w-full bg-white/5 mt-2 rounded-full overflow-hidden">
                              <div className={`h-full bg-current ${item.status === 'active' ? 'w-1/2' : 'w-full'}`}></div>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>

          <div className="p-6 border-t border-border-bolt bg-white/[0.01]">
             <div className="h-24 bg-white/[0.03] border border-white/5 rounded-2xl p-4 flex flex-col group focus-within:border-primary-bolt/50 transition-all">
                <textarea 
                  placeholder="Ask for modifications..."
                  className="w-full bg-transparent border-none outline-none resize-none text-sm text-text-main placeholder:text-text-dim font-medium flex-1"
                />
                <div className="flex justify-end pt-2">
                   <button className="p-1.5 bg-primary-bolt rounded-lg text-white shadow-xl shadow-primary-bolt/20 hover:scale-105 transition-all">
                     <Send size={14} />
                   </button>
                </div>
             </div>
          </div>
        </aside>

        {/* B. Core IDE workspace (Editor/Preview) */}
        <div className="flex-1 flex flex-col relative z-10 bg-bg-editor overflow-hidden">
           {activeView === 'code' ? (
             <div className="flex-1 flex overflow-hidden">
                {/* File Explorer (Sleek Bolt tree) */}
                <AnimatePresence>
                  {showExplorer && (
                    <motion.div 
                       initial={{ width: 0, opacity: 0 }}
                       animate={{ width: 280, opacity: 1 }}
                       exit={{ width: 0, opacity: 0 }}
                       className="bg-bg-explorer border-r border-border-bolt overflow-y-auto"
                    >
                       <div className="h-10 flex items-center px-6 border-b border-border-bolt text-[10px] font-black uppercase tracking-[0.2em] text-text-dim">
                          Project Explorer
                       </div>
                       <div className="p-4 space-y-6">
                          <div className="space-y-2">
                             <div className="flex items-center space-x-2 text-xs font-bold text-white hover:text-primary-bolt transition-colors cursor-pointer px-2">
                                <ChevronDown size={14} />
                                <Folder size={14} className="text-primary-bolt" />
                                <span>{project?.project_name || 'src'}</span>
                             </div>
                             <div className="pl-6 space-y-1">
                                {project?.generated_output?.files?.map((file, idx) => (
                                  <button 
                                    key={idx}
                                    onClick={() => onFileSelect(idx)}
                                    className={`w-full flex items-center space-x-3 p-2 rounded-xl text-xs font-medium transition-all ${
                                      activeFile === idx ? 'bg-primary-bolt/10 text-primary-bolt border border-primary-bolt/20' : 'text-text-muted hover:bg-white/5 border border-transparent'
                                    }`}
                                  >
                                    <File size={14} />
                                    <span className="truncate">{file.file_name}</span>
                                  </button>
                                ))}
                             </div>
                          </div>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* The Code Editor Workspace */}
                <div className="flex-1 flex flex-col min-w-0">
                   <div className="h-10 bg-bg-editor border-b border-border-bolt flex items-center px-4 overflow-x-auto">
                      {project?.generated_output?.files?.slice(0, 4).map((file, idx) => (
                         <div 
                           key={idx}
                           className={`h-full flex items-center px-4 border-r border-border-bolt space-x-3 cursor-pointer transition-all ${idx === activeFile ? 'bg-bg-explorer text-white border-b-2 border-b-primary-bolt' : 'text-text-dim hover:text-text-muted'}`}
                         >
                            <File size={12} />
                            <span className="text-[11px] font-bold whitespace-nowrap">{file.file_name}</span>
                         </div>
                      ))}
                   </div>
                   <div className="flex-1 overflow-hidden bg-bg-editor relative">
                      {children}
                   </div>
                </div>
             </div>
           ) : (
             <div className="flex-1 flex flex-col bg-slate-950">
                {/* Real-time Preview Pane */}
                <div className="h-10 bg-bg-sidebar border-b border-border-bolt flex items-center px-6 justify-between">
                   <div className="flex items-center space-x-4">
                      <div className="flex space-x-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/30"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/30"></div>
                      </div>
                      <div className="bg-white/5 rounded-lg h-6 px-4 flex items-center text-[10px] font-mono text-text-dim border border-white/5">
                        localhost:5173
                      </div>
                   </div>
                   <div className="flex items-center space-x-4">
                      <button className="p-1.5 hover:bg-white/5 rounded-lg transition-all"><Monitor size={14} className="text-text-dim"/></button>
                      <button className="p-1.5 hover:bg-white/5 rounded-lg transition-all"><Plus size={14} className="text-text-dim"/></button>
                   </div>
                </div>
                <div className="flex-1 p-12 flex items-center justify-center overflow-hidden">
                   {/* The Mock WebContainer App */}
                   <div className="w-[1000px] h-[700px] bg-white rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden text-slate-900 border-4 border-white">
                      <div className="h-16 bg-slate-50 border-b border-slate-100 px-10 flex items-center justify-between">
                         <div className="w-32 h-6 bg-primary-bolt rounded-lg opacity-80"></div>
                         <div className="flex space-x-8 text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                           <span>Vision</span>
                           <span>Docs</span>
                           <span>Join</span>
                         </div>
                      </div>
                      <div className="flex-1 flex">
                        <div className="w-64 bg-slate-50/50 border-r border-slate-100 p-10 space-y-8">
                           <div className="space-y-4">
                              <div className="h-2 w-full bg-slate-200 rounded"></div>
                              <div className="h-2 w-3/4 bg-slate-200 rounded"></div>
                              <div className="h-2 w-full bg-slate-200 rounded"></div>
                           </div>
                           <div className="h-px bg-slate-100 w-full"></div>
                           <div className="space-y-4">
                              <div className="h-6 w-full bg-slate-100 rounded-xl"></div>
                              <div className="h-6 w-full bg-slate-100 rounded-xl"></div>
                           </div>
                        </div>
                        <div className="flex-1 p-20 flex flex-col items-center justify-center space-y-12 text-center">
                           <div className="w-24 h-24 bg-primary-bolt/10 rounded-[30%] flex items-center justify-center">
                             <Zap size={48} className="text-primary-bolt" />
                           </div>
                           <div className="space-y-4">
                             <h2 className="text-5xl font-black tracking-tight">{project?.project_name || 'Loading Architecture'}</h2>
                             <p className="text-slate-400 text-lg max-w-lg mx-auto">This is a real-time high-fidelity preview managed by the bolt.ai engine.</p>
                           </div>
                           <div className="flex space-x-4">
                             <div className="w-48 h-14 bg-slate-900 rounded-2xl"></div>
                             <div className="w-48 h-14 border-2 border-slate-100 rounded-2xl"></div>
                           </div>
                        </div>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {/* C. Collapsible Terminal */}
           <div className="h-[200px] bg-bg-sidebar border-t border-border-bolt flex flex-col">
              <div className="h-10 flex items-center px-6 border-b border-border-bolt text-[10px] font-black uppercase tracking-[0.2em] text-text-muted justify-between">
                 <span>Terminal Logs</span>
                 <div className="flex space-x-4">
                    <span className="text-primary-bolt">vite dev</span>
                    <span className="opacity-30">npm build</span>
                 </div>
              </div>
              <div className="flex-1 p-6 font-mono text-xs text-text-dim overflow-y-auto space-y-1 leading-relaxed">
                 <p className="text-accent-bolt">➜ system: initializing bolt.ai virtual architecture environment...</p>
                 <p>➜ node v22.14.0 detected</p>
                 <p>➜ npm install --silent</p>
                 <p className="text-slate-500 italic">[node:2348] adding packages: framer-motion, lucide, vite, express</p>
                 <p>➜ deployment successful: <span className="text-primary-bolt underline italic">http://localhost:5173</span></p>
                 <div className="flex items-center space-x-2 pt-4">
                    <span className="text-accent-bolt">➜</span>
                    <div className="w-1.5 h-4 bg-text-muted animate-pulse"></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
