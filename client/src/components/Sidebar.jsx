import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PlusSquare, History, User, LogOut } from 'lucide-react';

export default function Sidebar({ user }) {
  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Generate', icon: PlusSquare, path: '/generate' },
    { name: 'History', icon: History, path: '/history' },
    { name: 'Profile', icon: User, path: '/profile' }
  ];

  return (
    <aside className="w-64 glass border-r bg-dark/50 hidden lg:flex flex-col p-6 space-y-8">
      <div className="flex items-center space-x-2 text-primary font-bold text-xl">
        <div className="w-8 h-8 bg-primary rounded-lg"></div>
        <span>AI Builder</span>
      </div>
      <nav className="flex-1 flex flex-col space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 p-3 rounded-lg transition-all ${
                isActive ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5'
              }`
            }
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
            {user?.name?.[0] || 'U'}
          </div>
          <div className="flex-1 truncate">
            <p className="text-sm font-semibold">{user?.name || 'User'}</p>
            <p className="text-xs text-text-muted">{user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
