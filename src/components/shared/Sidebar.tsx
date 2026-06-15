'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Inbox,
  CheckCircle2,
  Folder,
  Users,
  Calendar,
  BarChart2,
  Plus,
  MoreHorizontal,
  HelpCircle,
  Settings,
  LogOut,
  Search,
  PanelLeftClose
} from 'lucide-react';

export interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const MAIN_NAV = [
  { name: 'Home', href: '/dashboard', icon: Home },
  { name: 'Inbox', href: '/inbox', icon: Inbox, badge: 3 },
  { name: 'My Tasks', href: '/tasks', icon: CheckCircle2 },
  { name: 'Projects', href: '/projects', icon: Folder },
  { name: 'Team', href: '/teams', icon: Users },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
  { name: 'Analytics', href: '/analytics', icon: BarChart2 },
];

const PROJECTS = [
  { name: 'Website Redesign', href: '/projects?search=website', color: 'bg-purple-500' },
  { name: 'Mobile App', href: '/projects?search=mobile', color: 'bg-blue-500' },
  { name: 'Marketing Campaign', href: '/projects?search=marketing', color: 'bg-emerald-500' },
  { name: 'Backend API', href: '/projects?search=backend', color: 'bg-orange-500' },
];

const TEAMS = [
  { name: 'Design Team', href: '/teams?search=design', letter: 'D', color: 'bg-pink-500' },
  { name: 'Engineering', href: '/teams/engineering', letter: 'E', color: 'bg-cyan-500' },
  { name: 'Product', href: '/teams/product', letter: 'P', color: 'bg-amber-500' },
];

const SETTINGS_NAV = [
  { name: 'Help & Support', href: '/help', icon: HelpCircle },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Logout', href: '/logout', icon: LogOut },
];

export const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard' && pathname === '/') return true;
    return pathname === href || pathname.startsWith(href + '/');
  };

  const getLinkClasses = (active: boolean) =>
    `flex items-center py-2 text-sm rounded-lg transition-colors overflow-hidden ${sidebarOpen ? 'px-3' : 'px-0 justify-center'} ${active
      ? 'text-accent-primary bg-accent-primary/10 font-medium'
      : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
    }`;

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`flex flex-col fixed inset-y-0 left-0 z-50 bg-bg-primary border-r border-border-default transition-all duration-300 ease-in-out md:relative ${sidebarOpen ? 'w-[240px] translate-x-0' : 'w-[240px] md:w-[80px] -translate-x-full md:translate-x-0'}`}>
        
        {/* Fixed Logo Header */}
        <div className={`flex items-center h-16 border-b border-border-default shrink-0 ${sidebarOpen ? 'justify-between px-6' : 'justify-center'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 shrink-0 rounded-xl bg-bg-secondary flex items-center justify-center text-accent-primary shadow-sm border border-border-default">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8" />
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12" />
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2" />
                <path d="M2 12h20" />
              </svg>
            </div>
            {sidebarOpen && <span className="font-bold text-xl text-text-primary tracking-tight whitespace-nowrap">Orbit</span>}
          </div>
          {sidebarOpen && (
            <button 
              onClick={() => setSidebarOpen(false)}
              className="text-text-muted hover:text-text-primary hover:bg-bg-secondary p-1 rounded-md transition-colors shrink-0"
              title="Collapse Sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Inner Content */}
        <div className="flex flex-col h-full overflow-y-auto overflow-x-hidden pt-4">
          
          {/* Main Nav */}
          <div className={`mb-6 ${sidebarOpen ? 'px-3' : 'px-2'}`}>
            <nav className="space-y-1">
              {MAIN_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={getLinkClasses(active) + (sidebarOpen && item.badge ? ' justify-between' : '')}
                    title={!sidebarOpen ? item.name : undefined}
                  >
                    <div className={`flex items-center ${sidebarOpen ? 'gap-3' : 'justify-center w-full'}`}>
                      <item.icon className="w-5 h-5 shrink-0" />
                      {sidebarOpen && <span className="whitespace-nowrap">{item.name}</span>}
                    </div>
                    {sidebarOpen && item.badge && (
                      <span className="bg-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Projects */}
          {sidebarOpen && (
            <div className="px-3 mb-6">
              <div className="flex items-center justify-between px-3 mb-2">
                <span className="text-xs font-semibold text-text-muted">Projects</span>
                <button className="text-text-muted hover:text-text-primary transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <nav className="space-y-0.5">
                {PROJECTS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link key={item.name} href={item.href} className={getLinkClasses(active)}>
                      <div className={`w-2 h-2 rounded-full ${item.color} shadow-sm shrink-0`}></div> 
                      <span className="whitespace-nowrap">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}

          {/* Teams */}
          {sidebarOpen && (
            <div className="px-3 mb-6">
              <div className="flex items-center justify-between px-3 mb-2">
                <span className="text-xs font-semibold text-text-muted">Teams</span>
                <button className="text-text-muted hover:text-text-primary transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <nav className="space-y-0.5">
                {TEAMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link key={item.name} href={item.href} className={getLinkClasses(active)}>
                      <div className={`w-5 h-5 rounded-sm ${item.color} flex items-center justify-center text-[10px] text-white font-bold shadow-sm shrink-0`}>
                        {item.letter}
                      </div>
                      <span className="whitespace-nowrap">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}

          {/* Settings Section */}
          <div className={`mt-auto pb-6 pt-2 ${sidebarOpen ? 'px-3' : 'px-2'}`}>
            {sidebarOpen && (
              <div className="flex items-center justify-between px-3 mb-2">
                <span className="text-xs font-semibold text-text-muted">Settings</span>
                <button className="text-text-muted hover:text-text-primary transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
            )}
            <nav className="space-y-1">
              {SETTINGS_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link key={item.name} href={item.href} className={getLinkClasses(active)} title={!sidebarOpen ? item.name : undefined}>
                    <div className={`flex items-center ${sidebarOpen ? 'gap-3' : 'justify-center w-full'}`}>
                      <item.icon className="w-5 h-5 shrink-0" />
                      {sidebarOpen && <span className="whitespace-nowrap">{item.name}</span>}
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};
;
