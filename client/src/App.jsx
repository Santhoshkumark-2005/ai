import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import GenerateProject from './pages/GenerateProject';
import ProjectViewer from './pages/ProjectViewer';
import { Activity, Layout, Plus, Search, User, LogOut, Zap, History } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" />;
  return children;
};

// Global Layout Wrapper for Dashboard/Main
const GlobalLayout = ({ children, user, setUser }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-bg-bolt flex flex-col pt-14">
      {/* Bolt-X Dynamic Glass Header */}
      <nav className="h-14 fixed top-0 left-0 right-0 px-8 flex items-center justify-between border-b border-border-bolt bg-bg-bolt/80 backdrop-blur-3xl z-40">
        <div className="flex items-center space-x-12">
          <Link to="/" className="flex items-center space-x-2 text-primary-bolt font-black text-xl tracking-tighter hover:opacity-80 transition-opacity">
            <Zap size={22} fill="currentColor" />
            <span>bolt.ai</span>
          </Link>
          <div className="hidden md:flex space-x-8 text-[11px] font-black uppercase tracking-[0.2em] text-text-dim">
            <Link to="/generate" className="hover:text-white transition-colors">Generate</Link>
            <Link to="/" className="text-white">Workspace</Link>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          {user ? (
            <div className="flex items-center space-x-4">
               <span className="text-[10px] font-black uppercase tracking-widest text-text-dim max-w-[120px] truncate">{user.name}</span>
               <button onClick={handleLogout} className="p-1 px-3 rounded border border-border-bolt text-[10px] uppercase font-black text-text-dim hover:text-white transition-colors">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="bolt-btn-secondary py-1.5 px-6">Authorise</Link>
          )}
        </div>
      </nav>
      {children}
    </div>
  );
};

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        
        {/* Triple-Pane Project Viewer */}
        <Route 
          path="/project/:id" 
          element={
            <ProtectedRoute>
              <ProjectViewer />
            </ProtectedRoute>
          } 
        />

        {/* Home/Generate Project View */}
        <Route
          path="/generate"
          element={
            <ProtectedRoute>
              <GenerateProject />
            </ProtectedRoute>
          }
        />

        {/* Dashboard/Workspace History View */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <GlobalLayout user={user} setUser={setUser}>
                <Dashboard />
              </GlobalLayout>
            </ProtectedRoute>
          }
        />
        
        {/* Default catch-all redirected to generate */}
        <Route path="*" element={<Navigate to="/generate" />} />
      </Routes>
    </Router>
  );
}

export default App;
