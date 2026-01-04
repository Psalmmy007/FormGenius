import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, MessageSquarePlus, Users, Zap, Settings, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activePersonaId, personas } = useApp();
  const activePersona = personas.find(p => p.id === activePersonaId);
  const location = useLocation();

  const navItems = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/onboarding", icon: MessageSquarePlus, label: "AI Onboarding" },
    { to: "/personas", icon: Users, label: "Personas" },
    { to: "/playground", icon: Zap, label: "Test Playground" },
    { to: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col fixed inset-y-0 z-10 transition-colors duration-200">
        <div className="p-6 flex items-center gap-3 border-b border-gray-100 dark:border-gray-700">
          <div className="shadow-lg shadow-brand-400/20 rounded-xl overflow-hidden">
            <Logo className="w-10 h-10" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 tracking-tight">
            FormGenius
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 font-bold shadow-sm ring-1 ring-brand-200 dark:ring-brand-700/30' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Active Persona Mini Card */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-700">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-600">
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Active Persona</div>
            {activePersona ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-600 border border-gray-200 dark:border-gray-500 flex items-center justify-center text-xl shadow-sm">
                  {activePersona.avatar}
                </div>
                <div className="overflow-hidden">
                  <div className="font-medium text-sm truncate text-gray-900 dark:text-white">{activePersona.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 truncate capitalize">{activePersona.category}</div>
                </div>
              </div>
            ) : (
              <div className="text-sm text-gray-400 italic">No active persona</div>
            )}
          </div>
          <div className="mt-4 flex items-center justify-center gap-1 text-xs text-brand-700 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/10 py-1.5 rounded-full border border-brand-100 dark:border-brand-800/30">
            <ShieldCheck size={12} />
            <span>Encrypted & Local</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
