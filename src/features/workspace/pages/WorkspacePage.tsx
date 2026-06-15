'use client';

import React from 'react';
import { Briefcase, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const WorkspacePage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Workspaces</h1>
          <p className="text-text-secondary text-sm mt-1">Manage your company workspaces and departments.</p>
        </div>
        <Button className="bg-accent-primary hover:bg-accent-primary">Create Workspace</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-bg-primary rounded-xl border border-border-default p-6 shadow-sm hover:shadow-md transition-shadow relative group">
            <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="w-4 h-4" />
            </Button>
            <div className="w-12 h-12 rounded-lg bg-accent-primary/10 text-accent-primary flex items-center justify-center mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-1">Nexus {['Engineering', 'Marketing', 'Design'][i-1]}</h3>
            <p className="text-sm text-text-secondary mb-4">{['14', '8', '5'][i-1]} active projects • {['42', '12', '9'][i-1]} members</p>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((j) => (
                <div key={j} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-text-secondary">
                  {String.fromCharCode(64 + j)}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-bg-tertiary border-2 border-white flex items-center justify-center text-xs font-medium text-text-secondary">
                +{i * 3}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
