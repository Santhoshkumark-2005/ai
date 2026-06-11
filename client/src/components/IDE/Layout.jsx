import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  File, Folder, Play, Square, Code, Layout as LayoutIcon, 
  Terminal, Search, Settings, Share2, Download, History, 
  Plus, ChevronRight, ChevronDown, Monitor, X
} from 'lucide-react';

export default function IDELayout({ children, project, activeFile, onFileSelect, onDownload }) {
  const [showExplorer, setShowExplorer] = useState(true);
  const [activeTab, setActiveTab] = useState('editor'); // 'editor', 'preview'
  const [showTerminal, setShowTerminal] = useState(true);

  return (
    <div className="flex h-screen w-full bg-bolt overflow-hidden">
      {/* 1. Left Icon Sidebar */}
      <aside className="w-[60px] bg-bg-sidebar border-r border-border-bolt flex flex-col items-center py-6 space-y-8 z-20">
        <div className="w-10 h-10 bg-primary-bolt rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-bolt/20">
          <Code size={24} />
        </div>
        <div className="flex-1 flex flex-col items-center space-y-6 text-text-muted">
          <button className="hover:text-white transition-colors" title="Explorer" onClick={() => setShowExplorer(!showExplorer)}>
            <File size={22} className={showExplorer ? 'text-primary-bolt' : ''} />
          </button>
          <button className="hover:text-white transition-colors" title="Search">
            <Search size={22} />
          </button>
          <button className="hover:text-white transition-colors" title="History">
            <History size={22} />
          </button>
        </div>
        <div className="flex flex-col items-center space-y-6 text-text-muted">
          <button className="hover:text-white transition-colors" title="Settings">
            <Settings size={22} />
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold font-mono">U</div>
        </div>
      </aside>

      {/* 2. File Explorer */}
      <AnimatePresence>
        {showExplorer && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="h-full bg-bg-explorer border-r border-border-bolt flex flex-col z-10"
          >
            <div className="h-14 flex items-center justify-between px-5 border-b border-border-bolt">
              <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Explorer</span>
              <button className="text-text-muted hover:text-white"><Plus size={16} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <div className="flex items-center space-x-2 text-sm text-text-main font-semibold">
                <ChevronDown size={14} />
                <Folder size={16} className="text-primary-bolt" />
                <span>{project?.project_name || 'src'}</span>
              </div>
              
              <div className="pl-6 space-y-1">
                {project?.generated_output?.files?.map((file, idx) => (
                  <button 
                    key={idx}
                    onClick={() => onFileSelect(idx)}
                    className={`flex items-center space-x-3 w-full p-2 rounded-lg text-sm transition-all ${
                      activeFile === idx ? 'bg-primary-bolt/10 text-primary-bolt' : 'text-text-muted hover:bg-white/5'
                    }`}
                  >
                    <File size={14} />
                    <span className="truncate">{file.file_name}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-bg-editor relative">
        {/* Header / Tabs */}
        <header className="h-14 bg-bg-bolt border-b border-border-bolt flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <div className="bg-slate-800/50 rounded-lg p-1 flex space-x-1">
              <button 
                onClick={() => setActiveTab('editor')}
                className={`flex items-center space-x-2 px-3 py-1 rounded-md text-xs font-semibold transition-all ${activeTab === 'editor' ? 'bg-slate-700 text-white shadow-sm' : 'text-text-muted hover:text-white'}`}
              >
                <Code size={14} />
                <span>Code</span>
              </button>
              <button 
                onClick={() => setActiveTab('preview')}
                className={`flex items-center space-x-2 px-3 py-1 rounded-md text-xs font-semibold transition-all ${activeTab === 'preview' ? 'bg-slate-700 text-white shadow-sm' : 'text-text-muted hover:text-white'}`}
              >
                <Monitor size={14} />
                <span>Preview</span>
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={onDownload}
              className="flex items-center space-x-2 px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-all border border-border-bolt"
            >
              <Download size={14} />
              <span>Export</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-1.5 rounded-lg bg-primary-bolt text-white text-xs font-bold shadow-lg shadow-primary-bolt/20">
              <Share2 size={14} />
              <span>Share</span>
            </button>
          </div>
        </header>

        {/* Workspace */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
           <AnimatePresence mode="wait">
             {activeTab === 'editor' ? (
               <motion.div 
                 key="editor"
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="flex-1 overflow-hidden"
               >
                 {children}
               </motion.div>
             ) : (
               <motion.div 
                 key="preview"
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="flex-1 bg-white p-0"
               >
                  <div className="w-full h-full bg-slate-900 flex flex-col">
                    {/* Browser Toolbar */}
                    <div className="h-10 bg-slate-800 flex items-center px-4 space-x-4 border-b border-slate-700">
                      <div className="flex space-x-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                      </div>
                      <div className="flex-1 bg-slate-900 rounded-md py-1 px-3 text-xs text-slate-400 font-mono flex items-center space-x-2">
                        <span>localhost:5173</span>
                      </div>
                    </div>
                    {/* Preview Content Mock */}
                    <div className="flex-1 bg-slate-950 flex items-center justify-center text-slate-500 overflow-hidden relative">
                       {/* The Mock App UI */}
                       <div className="w-[800px] h-[600px] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden text-slate-900 p-8 space-y-6">
                           <div className="h-8 w-32 bg-indigo-600 rounded-lg"></div>
                           <div className="flex space-x-8 h-full">
                              <div className="w-48 bg-slate-50 rounded-xl p-4 space-y-4">
                                  <div className="h-4 w-full bg-slate-200 rounded"></div>
                                  <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
                                  <div className="h-4 w-full bg-slate-200 rounded"></div>
                              </div>
                              <div className="flex-1 space-y-6">
                                  <div className="h-12 w-3/4 bg-slate-100 rounded-xl"></div>
                                  <div className="grid grid-cols-2 gap-4">
                                      <div className="h-32 bg-indigo-50 border-2 border-indigo-100 rounded-2xl flex items-center justify-center">
                                          <div className="w-12 h-12 bg-indigo-600 rounded-full"></div>
                                      </div>
                                      <div className="h-32 bg-slate-50 rounded-2xl"></div>
                                  </div>
                              </div>
                           </div>
                       </div>
                       <div className="absolute top-4 right-4 bg-primary-bolt/90 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                         Live Preview
                       </div>
                    </div>
                  </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>

        {/* 4. Terminal Section */}
        <AnimatePresence>
          {showTerminal && (
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: 180 }}
              exit={{ height: 0 }}
              className="bg-bg-bolt border-t border-border-bolt flex flex-col z-20"
            >
              <div className="h-8 bg-bg-sidebar border-b border-border-bolt flex items-center justify-between px-4">
                <div className="flex space-x-4">
                   <button className="text-[10px] uppercase tracking-widest font-bold text-white border-b-2 border-primary-bolt h-full flex items-center">Terminal</button>
                   <button className="text-[10px] uppercase tracking-widest font-bold text-text-muted hover:text-white h-full flex items-center">Output</button>
                   <button className="text-[10px] uppercase tracking-widest font-bold text-text-muted hover:text-white h-full flex items-center">Issues</button>
                </div>
                <button onClick={() => setShowTerminal(false)} className="text-text-muted hover:text-white"><X size={14}/></button>
              </div>
              <div className="flex-1 p-4 font-mono text-xs text-text-muted overflow-y-auto space-y-1">
                <p className="text-accent-bolt">➜ system: initializing bolt workspace...</p>
                <p>➜ npm install</p>
                <p className="text-slate-500">added 1342 packages in 4s</p>
                <p>➜ vite dev</p>
                <p className="text-yellow-400">VITE v5.1.4  ready in 234 ms</p>
                <p>➜ Local: <span className="text-primary-bolt underline italic">http://localhost:5173/</span></p>
                <div className="flex items-center space-x-2">
                   <span className="text-accent-bolt">➜</span>
                   <div className="w-1.5 h-4 bg-text-muted animate-pulse"></div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
