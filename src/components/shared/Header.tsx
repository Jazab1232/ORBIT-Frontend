'use client';

import React from 'react';
import { Menu, Search, Bell, Calendar, MessageSquare, ChevronDown } from 'lucide-react';
import { ThemeSwitcher } from '@/components/theme-switcher';

export interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="shrink-0 flex items-center justify-between h-16 bg-bg-primary border-b border-border-default px-4 md:px-6 z-10 gap-4">
      <div className="flex items-center gap-4 flex-1">
        <button 
          className={`text-text-muted hover:text-text-primary transition-colors ${sidebarOpen ? 'md:hidden' : ''}`}
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative flex items-center group max-w-[320px] w-full hidden sm:flex">
          <Search className="absolute left-3 w-4 h-4 text-text-muted group-focus-within:text-accent-primary transition-colors" />
          <input
            className="w-full bg-bg-secondary text-text-primary placeholder-text-muted text-sm rounded-lg pl-9 pr-8 py-2 border border-transparent focus:border-border-strong focus:bg-bg-primary outline-none transition-all"
            placeholder="Search tasks, projects..."
          />
          <div className="absolute right-2 text-[10px] text-text-muted bg-bg-primary border border-border-strong rounded px-1.5 py-0.5 font-mono shadow-sm">⌘K</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ThemeSwitcher />
        
        {/* Header Icons */}
        <div className="flex items-center gap-2 border-r border-border-default pr-4 mr-1">
          <button className="w-9 h-9 rounded-lg bg-bg-secondary border border-transparent hover:border-border-strong flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors shadow-sm">
            <Bell className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 rounded-lg bg-bg-secondary border border-transparent hover:border-border-strong flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors shadow-sm">
            <Calendar className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 rounded-lg bg-bg-secondary border border-transparent hover:border-border-strong flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors shadow-sm">
            <MessageSquare className="w-4 h-4" />
          </button>
        </div>

        {/* User Profile */}
        <button className="flex items-center gap-3 p-1.5 pr-2 rounded-xl bg-bg-secondary border border-transparent hover:border-border-strong transition-all shadow-sm">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
            alt="Alex Morgan" 
            className="w-8 h-8 rounded-lg object-cover border border-border-strong"
          />
          <div className="flex flex-col items-start hidden sm:flex mr-1">
            <span className="text-[13px] font-semibold text-text-primary leading-tight">Alex Morgan</span>
            <span className="text-[11px] text-text-muted">Product Manager</span>
          </div>
          <ChevronDown className="w-4 h-4 text-text-muted ml-1 hidden sm:block" />
        </button>
      </div>
    </header>
  );
};
