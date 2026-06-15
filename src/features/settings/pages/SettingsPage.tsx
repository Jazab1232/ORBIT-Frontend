'use client';

import React from 'react';
import { Settings, User, Bell, Shield, Key, CreditCard } from 'lucide-react';

export const SettingsPage = () => {
  const tabs = [
    { name: 'Profile', icon: User, active: true },
    { name: 'Account', icon: Settings, active: false },
    { name: 'Notifications', icon: Bell, active: false },
    { name: 'Security', icon: Shield, active: false },
    { name: 'API Keys', icon: Key, active: false },
    { name: 'Billing', icon: CreditCard, active: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Settings</h1>
          <p className="text-text-secondary text-sm mt-1">Manage your account settings and preferences.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                tab.active 
                  ? 'bg-bg-tertiary text-text-primary' 
                  : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
              }`}
            >
              <tab.icon className={`w-4 h-4 ${tab.active ? 'text-text-primary' : 'text-text-muted'}`} />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-bg-primary border border-border-default rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-bold text-text-primary mb-6 border-b border-border-default pb-4">Profile Information</h2>
          <div className="space-y-6 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Full Name</label>
              <input type="text" defaultValue="Jane Doe" className="w-full bg-bg-primary border border-gray-300 rounded-md shadow-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Email Address</label>
              <input type="email" defaultValue="jane.doe@example.com" className="w-full bg-bg-primary border border-gray-300 rounded-md shadow-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Bio</label>
              <textarea rows={4} defaultValue="Product Manager at NexusSaaS. Passionate about building great products." className="w-full bg-bg-primary border border-gray-300 rounded-md shadow-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"></textarea>
            </div>
            <div className="pt-4 border-t border-border-default">
              <button className="bg-accent-primary hover:bg-accent-primary text-white font-medium text-sm px-4 py-2 rounded-md transition-colors shadow-sm">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
