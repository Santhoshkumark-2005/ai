import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Zap, Mail, Lock, ArrowRight, User as UserIcon, ShieldCheck } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Identity creation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-bolt flex flex-col items-center justify-center p-6 selection:bg-primary-bolt/50">
      <div className="w-full max-w-sm space-y-12 shrink-0">
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center space-x-2 text-primary-bolt font-black text-3xl tracking-tighter hover:opacity-80 transition-opacity">
            <Zap size={28} fill="currentColor" />
            <span>bolt.ai</span>
          </Link>
          <h2 className="text-xl font-bold text-white uppercase tracking-[0.2em]">Initialize Creator</h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8 bg-zinc-900 border border-border-bolt p-10 rounded-[32px] shadow-3xl"
        >
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-[10px] font-black uppercase tracking-widest text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <input 
              type="text" 
              required 
              className="w-full bg-bg-bolt border border-border-bolt p-4 rounded-xl text-white outline-none focus:border-primary-bolt/50 transition-all text-sm font-medium placeholder:text-zinc-700" 
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input 
              type="email" 
              required 
              className="w-full bg-bg-bolt border border-border-bolt p-4 rounded-xl text-white outline-none focus:border-primary-bolt/50 transition-all text-sm font-medium placeholder:text-zinc-700" 
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <input 
              type="password" 
              required 
              className="w-full bg-bg-bolt border border-border-bolt p-4 rounded-xl text-white outline-none focus:border-primary-bolt/50 transition-all text-sm font-medium placeholder:text-zinc-700" 
              placeholder="Secure Passkey"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />

            <button 
              type="submit" 
              disabled={loading}
              className="bolt-btn-primary w-full h-14 text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl shadow-primary-bolt/20 mt-4 group justify-center"
            >
              {loading ? <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div> : (
                <div className="flex items-center space-x-2">
                  <span>Initialize</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </button>
          </form>

          <p className="text-[10px] text-text-dim font-bold text-center italic uppercase tracking-widest opacity-30">
            Secure Architectural Socket Encrypted
          </p>
        </motion.div>

        <p className="text-center text-text-dim text-xs font-bold uppercase tracking-widest leading-loose">
          Already a creator? <br/>
          <Link to="/login" className="text-primary-bolt font-black hover:underline underline-offset-4">Authorize Workspace</Link>
        </p>
      </div>
    </div>
  );
}
