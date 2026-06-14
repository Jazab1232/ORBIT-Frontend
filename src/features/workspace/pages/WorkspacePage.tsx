'use client';

import React from 'react';
import { Briefcase, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const WorkspacePage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Workspaces</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your company workspaces and departments.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">Create Workspace</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow relative group">
            <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="w-4 h-4" />
            </Button>
            <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Nexus {['Engineering', 'Marketing', 'Design'][i-1]}</h3>
            <p className="text-sm text-gray-500 mb-4">{['14', '8', '5'][i-1]} active projects • {['42', '12', '9'][i-1]} members</p>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((j) => (
                <div key={j} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                  {String.fromCharCode(64 + j)}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-500">
                +{i * 3}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
