import React from 'react';
import { Search, Bell, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="h-16 border-b border-border px-8 flex items-center justify-between glass sticky top-0 z-10 bg-dark/20 backdrop-blur-md">
      <div className="flex-1 flex items-center px-4">
        <label htmlFor="search" className="relative w-96 flex items-center">
          <Search className="absolute left-3 text-text-muted" size={18} />
          <input
            type="text"
            id="search"
            placeholder="Search projects..."
            className="input-field pl-10"
          />
        </label>
      </div>
      <div className="flex items-center space-x-6 text-text-muted">
        <button className="hover:text-primary transition-colors">
          <Bell size={20} />
        </button>
        <button className="hover:text-primary transition-colors">
          <Settings size={20} />
        </button>
        <button onClick={handleLogout} className="flex items-center space-x-2 text-red-400 hover:text-red-500 transition-colors">
          <LogOut size={20} />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </nav>
  );
}
