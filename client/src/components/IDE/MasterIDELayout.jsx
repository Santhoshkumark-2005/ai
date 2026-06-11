import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  File, Folder, Play, Square, Code, Layout as LayoutIcon, 
  Terminal, Search, Settings, Share2, Download, History, 
  Plus, ChevronDown, Monitor, X, Send, Sparkles, Zap, MessageSquare, 
  ChevronLeft, ChevronRight, Activity, Globe, Database, User, ArrowUp, Clock, RefreshCw, Smartphone, Tablet, Monitor as MonitorIcon
} from 'lucide-react';

export default function MasterIDELayout({ children, project, activeFile, onFileSelect, onDownload }) {
  const [activeTab, setActiveTab] = useState('code'); // 'code', 'preview'
  const [showExplorer, setShowExplorer] = useState(true);
  const [showChat, setShowChat] = useState(true);

  return (
    <div className="h-screen w-full bg-bg-bolt flex flex-col overflow-hidden selection:bg-primary-bolt/30">
      
      {/* 1. Bolt Global Header */}
      <header className="h-14 bg-bg-sidebar border-b border-border-bolt flex items-center justify-between px-6 z-50">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-primary-bolt font-black text-xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
            <Zap size={22} fill="currentColor" />
            <span>bolt.ai</span>
          </div>
          <div className="h-6 w-px bg-border-bolt mx-2"></div>
          <div className="flex items-center space-x-3">
             <div className="bg-white/5 rounded-lg h-8 px-4 flex items-center space-x-2 border border-white/5">
                <span className="text-[11px] font-bold text-white uppercase tracking-widest">{project?.project_name || 'Project'}</span>
                <ChevronDown size={14} className="text-text-dim" />
             </div>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center space-x-2 bg-bg-bolt rounded-xl p-1 border border-border-bolt shadow-2xl">
           <button 
             onClick={() => setActiveTab('code')}
             className={`flex items-center space-x-2 px-6 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'code' ? 'bg-primary-bolt text-white shadow-xl shadow-primary-bolt/20' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
           >
             <Code size={14} />
             <span>Code</span>
           </button>
           <button 
             onClick={() => setActiveTab('preview')}
             className={`flex items-center space-x-2 px-6 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'preview' ? 'bg-primary-bolt text-white shadow-xl shadow-primary-bolt/20' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
           >
             <Monitor size={14} />
             <span>Preview</span>
           </button>
        </div>

        <div className="flex items-center space-x-4">
          <button onClick={onDownload} className="bolt-btn-secondary flex items-center space-x-2">
            <Download size={14} />
            <span>Export</span>
          </button>
          <button className="bolt-btn-primary flex items-center space-x-2 shadow-xl shadow-primary-bolt/20">
            <Share2 size={14} />
            <span>Share</span>
          </button>
          <div className="h-8 w-8 rounded-full bg-zinc-800 border-2 border-border-bolt flex items-center justify-center text-[10px] font-bold text-text-muted ml-2">U</div>
        </div>
      </header>

      {/* 2. Main Triple-Pane Body */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* A. Chat/History Pane (Left) */}
        <AnimatePresence>
          {showChat && (
            <motion.aside 
               initial={{ width: 0, opacity: 0 }}
               animate={{ width: 340, opacity: 1 }}
               exit={{ width: 0, opacity: 0 }}
               className="bolt-pane z-30"
            >
               <div className="h-10 flex items-center px-6 border-b border-border-bolt justify-between bg-zinc-900/50">
                  <div className="flex items-center space-x-2 text-primary-bolt font-black text-[10px] uppercase tracking-[0.22em]">
                     <MessageSquare size={14} />
                     <span>Chat</span>
                  </div>
                  <X size={14} className="text-text-dim hover:text-white cursor-pointer" onClick={() => setShowChat(false)} />
               </div>
               
               <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Streaming Message Mockup */}
                  <div className="space-y-4">
                     <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-text-dim border border-border-bolt shrink-0">
                           <User size={16} />
                        </div>
                        <p className="text-xs text-text-muted font-medium bg-white/[0.02] p-4 rounded-2xl rounded-tl-none border border-white/5 leading-relaxed">
                          {project?.description || 'Build a modern cloud architecture...'}
                        </p>
                     </div>

                     <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-primary-bolt rounded-lg flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary-bolt/20">
                           <Sparkles size={16} />
                        </div>
                        <div className="space-y-4 flex-1">
                           <div className="text-xs text-text-muted font-medium bg-zinc-900/50 p-4 rounded-2xl rounded-tl-none border border-border-bolt leading-relaxed space-y-2">
                             <p>Architecture initialized for **{project?.project_name}**.</p>
                             <div className="flex items-center space-x-2 py-2">
                                <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                                   <div className="h-full bg-primary-bolt w-2/3 streaming-pulse"></div>
                                </div>
                             </div>
                             <p className="text-[10px] text-primary-bolt font-black uppercase tracking-widest pt-2">Synthesizing Database Models...</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Sub-Bottom Chat Bar */}
               <div className="p-4 border-t border-border-bolt bg-zinc-900/20">
                  <div className="bg-zinc-800/50 border border-border-bolt rounded-xl p-3 flex flex-col space-y-2 focus-within:border-primary-bolt/50 transition-all">
                     <textarea 
                       placeholder="How can I help you refine?"
                       className="w-full bg-transparent border-none outline-none resize-none text-[13px] text-text-main placeholder:text-text-dim font-medium h-20"
                     />
                     <div className="flex justify-between items-center pt-1">
                        <div className="flex items-center space-x-3 text-text-dim px-2">
                           <LayoutIcon size={14} className="hover:text-primary-bolt cursor-pointer" />
                           <History size={14} className="hover:text-primary-bolt cursor-pointer" />
                        </div>
                        <button className="w-8 h-8 bg-zinc-800 rounded-lg flex items-center justify-center text-text-dim hover:bg-primary-bolt hover:text-white transition-all shadow-xl">
                           <Send size={14} />
                        </button>
                     </div>
                  </div>
               </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* B. Core IDE workspace (Explorer + Editor) */}
        <main className="flex-1 flex overflow-hidden relative z-10 bg-bg-bolt">
           {activeTab === 'code' ? (
             <div className="flex-1 flex overflow-hidden">
                {/* File Explorer (Left Vertical) */}
                {showExplorer && (
                  <div className="w-[280px] bolt-pane bg-zinc-950/80 border-r border-border-bolt">
                     <div className="h-10 flex items-center px-4 border-b border-border-bolt justify-between">
                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-dim">Explorer</div>
                        <Plus size={14} className="text-text-dim hover:text-white cursor-pointer" />
                     </div>
                     <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        <div className="space-y-2">
                           <div className="flex items-center space-x-2 text-xs font-bold text-white hover:text-primary-bolt transition-colors cursor-pointer px-2">
                              <ChevronDown size={14} />
                              <Folder size={14} className="text-primary-bolt" />
                              <span>{project?.project_name?.toLowerCase().replace(/\s+/g, '-') || 'src'}</span>
                           </div>
                           <div className="pl-6 space-y-1">
                              {project?.generated_output?.files?.map((file, idx) => (
                                <button 
                                  key={idx}
                                  onClick={() => onFileSelect(idx)}
                                  className={`w-full flex items-center space-x-3 p-2 rounded-lg text-xs font-medium transition-all ${
                                    activeFile === idx ? 'bg-primary-bolt text-white shadow-lg shadow-primary-bolt/20' : 'text-text-muted hover:bg-white/5'
                                  }`}
                                >
                                  <File size={14} />
                                  <span className="truncate">{file.file_name}</span>
                                </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </div>
                )}

                {/* The Code Content */}
                <div className="flex-1 flex flex-col min-w-0 bg-bg-editor">
                   <div className="h-10 bg-bg-sidebar border-b border-border-bolt flex items-center px-4 overflow-x-auto gap-1">
                      {project?.generated_output?.files?.slice(0, 5).map((file, idx) => (
                         <div 
                           key={idx}
                           className={`h-8 flex items-center px-4 rounded-t-lg border-x border-t border-transparent space-x-3 cursor-pointer transition-all ${idx === activeFile ? 'bg-bg-editor text-white border-border-bolt !border-b-bg-editor -mb-px' : 'text-text-dim hover:text-text-muted'}`}
                         >
                            <File size={12} />
                            <span className="text-[11px] font-bold whitespace-nowrap">{file.file_name}</span>
                            {idx === activeFile && <X size={10} className="hover:bg-white/10 rounded ml-2" />}
                         </div>
                      ))}
                   </div>
                   <div className="flex-1 overflow-hidden relative">
                      {children}
                   </div>
                </div>
             </div>
           ) : (
             <div className="flex-1 flex flex-col bg-zinc-950">
                {/* Real-time Preview simulation */}
                <div className="h-12 bg-bg-sidebar border-b border-border-bolt flex items-center px-6 justify-between">
                   <div className="flex items-center space-x-6 flex-1">
                      <div className="flex space-x-1.5 shrink-0">
                        <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/30"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/30"></div>
                      </div>
                      <div className="bg-zinc-900 rounded-full h-8 px-6 flex items-center text-[10px] font-mono text-text-muted border border-white/5 flex-1 max-w-[600px] justify-between group">
                        <span>localhost:5173</span>
                        <RefreshCw size={12} className="group-hover:rotate-180 transition-transform duration-500" />
                      </div>
                   </div>
                   <div className="flex items-center space-x-4 border-l border-border-bolt pl-6">
                      <div className="flex items-center space-x-3 text-text-dim">
                         <Smartphone size={16} className="cursor-pointer hover:text-primary-bolt" />
                         <Tablet size={16} className="cursor-pointer hover:text-primary-bolt" />
                         <MonitorIcon size={16} className="cursor-pointer text-primary-bolt" />
                      </div>
                      <div className="h-4 w-px bg-border-bolt mx-2"></div>
                      <button className="bolt-btn-secondary p-1.5"><History size={14}/></button>
                   </div>
                </div>
                {/* THE MOCK PREVIEW CONTENT */}
                <div className="flex-1 p-16 flex items-center justify-center overflow-hidden bg-white/5">
                   <div className="w-[1000px] h-[700px] bg-white rounded-3xl shadow-[0_50px_150px_rgba(37,99,235,0.2)] flex flex-col overflow-hidden text-slate-900 border-[12px] border-zinc-900">
                      <div className="h-16 bg-white border-b border-slate-100 px-10 flex items-center justify-between">
                         <div className="w-32 h-6 bg-primary-bolt rounded-lg"></div>
                         <div className="flex space-x-8 text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                           <span>Vision</span>
                           <span>Docs</span>
                           <span>Join</span>
                         </div>
                      </div>
                      <div className="flex-1 p-20 flex flex-col items-center justify-center space-y-12 text-center">
                         <div className="w-24 h-24 bg-primary-bolt/5 rounded-[30%] flex items-center justify-center text-primary-bolt">
                           <Zap size={48} />
                         </div>
                         <div className="space-y-4">
                           <h2 className="text-5xl font-black tracking-tighter">{project?.project_name || 'Loading WebContainer'}</h2>
                           <p className="text-slate-400 text-lg max-w-lg mx-auto leading-relaxed">This is a high-fidelity rendering managed by the bolt.ai engine.</p>
                         </div>
                         <div className="flex space-x-4">
                           <div className="w-48 h-14 bg-slate-900 rounded-2xl"></div>
                           <div className="w-48 h-12 border-2 border-slate-100 rounded-2xl"></div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {/* C. The Bolt Console (Bottom) */}
           <div className="h-[220px] bg-bg-sidebar border-t border-border-bolt flex flex-col">
              <div className="h-10 flex items-center px-6 border-b border-border-bolt text-[10px] font-black uppercase tracking-[0.22em] text-text-dim justify-between">
                 <div className="flex items-center space-x-2">
                    <Terminal size={14} className="text-text-muted" />
                    <span>Terminal</span>
                 </div>
                 <div className="flex space-x-6">
                    <span className="text-primary-bolt">vite dev</span>
                    <span className="opacity-20">npm audit</span>
                    <X size={14} className="cursor-pointer hover:text-white" />
                 </div>
              </div>
              <div className="flex-1 p-6 font-mono text-[11px] text-text-muted overflow-y-auto space-y-1 selection:bg-primary-bolt/40">
                 <p className="text-primary-bolt">➜ system: initializing high-fidelity workspace architecture...</p>
                 <p className="text-zinc-500">➜ node v22.14.0 detected</p>
                 <p className="text-zinc-500">➜ npm i --silent</p>
                 <p className="flex items-center">
                    <span className="text-zinc-500">[node:4728]</span>
                    <span className="ml-2">Installing packages: framer-motion, lucide-react, react-router-dom...</span>
                 </p>
                 <p className="text-secondary-accent font-bold">➜ [ready] development server started on http://localhost:5173</p>
                 <p className="text-slate-500 italic pt-2">Watching module graph for changes: {project?.generated_output?.files?.length} files scanned.</p>
                 <div className="flex items-center pt-4">
                    <span className="text-primary-bolt">➜</span>
                    <div className="terminal-cursor"></div>
                 </div>
              </div>
           </div>
        </main>
      </div>
    </div>
  );
}
