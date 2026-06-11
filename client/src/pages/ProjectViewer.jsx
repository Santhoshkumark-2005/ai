import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-sql';
import MasterIDELayout from '../components/IDE/MasterIDELayout';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectViewer() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [displayedCode, setDisplayedCode] = useState('');
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    fetchProject();
  }, [id]);

  useEffect(() => {
    if (project) {
      Prism.highlightAll();
      const code = project.generated_output.files[activeFileIndex].code;
      
      // Bolt-X sequential "Blueprint Architecting" simulation
      setTyping(true);
      let i = 0;
      const speed = 10; 
      const interval = setInterval(() => {
        setDisplayedCode(code.slice(0, i));
        i += 40; // High speed for usability but still showing motion
        if (i >= code.length) {
          setDisplayedCode(code);
          setTyping(false);
          clearInterval(interval);
        }
      }, 5);
      return () => clearInterval(interval);
    }
  }, [project, activeFileIndex]);

  const fetchProject = async () => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get(`http://localhost:5000/api/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProject(data);
    } catch (err) {
      console.error('Fetch failed', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    const zip = new JSZip();
    const output = project.generated_output;
    output.files.forEach(file => {
      zip.file(file.file_name, file.code);
    });
    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `${project.project_name.toLowerCase().replace(/\s+/g, '-')}.zip`);
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-bg-bolt relative">
       <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary-bolt border-t-transparent rounded-full shadow-2xl shadow-primary-bolt/20"
       />
       <div className="absolute bottom-10 left-0 right-0 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.6em] text-primary-bolt animate-pulse">Initializing WebContainer Architecture</p>
       </div>
    </div>
  );
  
  if (!project) return <div className="h-screen flex items-center justify-center bg-bg-bolt text-white">Architecture Lost</div>;

  const currentFile = project.generated_output.files[activeFileIndex];

  return (
    <MasterIDELayout 
      project={project} 
      activeFile={activeFileIndex} 
      onFileSelect={setActiveFileIndex}
      onDownload={handleDownload}
    >
      <div className="h-full w-full flex flex-col bg-bg-editor">
        <div className="flex-1 overflow-auto bg-bg-editor relative custom-scrollbar">
          <pre className="m-0 p-8 font-mono text-sm leading-relaxed selection:bg-primary-bolt/40 text-slate-100">
            <code className={`language-${currentFile.file_name.endsWith('.sql') ? 'sql' : 'jsx'}`}>
              {displayedCode}
              {typing && <div className="terminal-cursor"></div>}
            </code>
          </pre>
        </div>
      </div>
    </MasterIDELayout>
  );
}
