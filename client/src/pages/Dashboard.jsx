import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  LayoutGrid, Calendar, ExternalLink, Trash2, Box, 
  ArrowRight, Code, Terminal, Database, Clock, Plus, Zap, History 
} from 'lucide-react';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('http://localhost:5000/api/projects/history', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(data);
    } catch (err) {
      console.error('Fetch failed', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-bg-bolt">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1 }}
        className="w-10 h-10 bg-primary-bolt rounded-full shadow-2xl shadow-primary-bolt/40"
      />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-20 px-8 space-y-16 selection:bg-primary-bolt/50">
      
      {/* 1. Header Section */}
      <div className="flex items-center justify-between border-b border-border-bolt pb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 text-primary-bolt font-black text-[10px] uppercase tracking-[0.4em]">
             <History size={14} />
             <span>Architectural History</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tighter">Your Workspace</h1>
          <p className="text-text-dim font-medium">Continue building your previous architectures and deployments.</p>
        </div>
        <Link to="/generate" className="bolt-btn-primary px-8 py-3 shadow-2xl shadow-primary-bolt/20 flex items-center space-x-3 group">
          <Plus size={18} />
          <span>New Architecture</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="p-32 text-center space-y-8 rounded-[40px] border-2 border-dashed border-border-bolt bg-white/[0.01]">
           <div className="w-20 h-20 bg-primary-bolt/5 rounded-[40%] flex items-center justify-center mx-auto text-primary-bolt opacity-20">
              <Zap size={40} fill="currentColor" />
           </div>
           <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">No deployments found</h3>
              <p className="text-text-dim max-w-sm mx-auto text-sm leading-relaxed">Enter a prompt to see your history grow into full-stack reality.</p>
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-zinc-900 border border-border-bolt p-8 rounded-[32px] hover:border-primary-bolt/30 transition-all group flex items-start justify-between"
            >
              <div className="flex items-center space-x-6 shrink-0">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-text-muted group-hover:text-primary-bolt transition-colors shrink-0">
                  <Box size={28} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-bolt transition-colors truncate max-w-[240px]">{project.project_name}</h3>
                  <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-text-dim">
                     <Clock size={12} />
                     <span>{new Date(project.created_at).toLocaleDateString()}</span>
                     <span className="w-1 h-1 bg-border-bolt rounded-full"></span>
                     <span>{project.generated_output.files.length} Modules</span>
                  </div>
                </div>
              </div>

              <Link 
                to={`/project/${project.id}`}
                className="bg-zinc-800 text-text-muted px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary-bolt hover:text-white transition-all shadow-xl shadow-transparent group-hover:shadow-primary-bolt/10 flex items-center space-x-2 shrink-0"
              >
                <span>Enter</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* 2. Motivational Footer */}
      <div className="pt-20 text-center space-y-4 opacity-50">
         <div className="h-px w-32 bg-border-bolt mx-auto"></div>
         <p className="text-[10px] font-black uppercase tracking-[0.4em] text-text-dim">Connected to Bolt-X Global Mesh</p>
      </div>
    </div>
  );
}
