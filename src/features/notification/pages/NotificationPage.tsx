'use client';

import React from 'react';
import { Bell, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const NotificationPage = () => {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Notifications</h1>
        </div>
        <Button variant="ghost" className="text-accent-primary hover:text-blue-700 hover:bg-bg-secondary">
          <Check className="w-4 h-4 mr-2" /> Mark all as read
        </Button>
      </div>

      <div className="bg-bg-primary border border-border-default rounded-xl shadow-sm overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={`p-4 border-b border-border-default flex gap-4 hover:bg-bg-secondary transition-colors cursor-pointer ${i < 3 ? 'bg-bg-secondary' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${i < 3 ? 'bg-accent-primary/10 text-accent-primary' : 'bg-bg-tertiary text-text-secondary'}`}>
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-text-primary">
                <span className="font-semibold">Jane Doe</span> mentioned you in a comment in <span className="font-medium text-accent-primary">TASK-8782</span>
              </p>
              <p className="text-xs text-text-secondary mt-1">{i * 2} hours ago</p>
            </div>
            {i < 3 && <div className="w-2 h-2 rounded-full bg-accent-primary mt-2"></div>}
          </div>
        ))}
      </div>
    </div>
  );
};
