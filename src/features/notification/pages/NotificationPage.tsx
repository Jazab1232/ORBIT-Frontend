'use client';

import React from 'react';
import { Bell, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const NotificationPage = () => {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Notifications</h1>
        </div>
        <Button variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
          <Check className="w-4 h-4 mr-2" /> Mark all as read
        </Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={`p-4 border-b border-gray-100 flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer ${i < 3 ? 'bg-blue-50/30' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${i < 3 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">
                <span className="font-semibold">Jane Doe</span> mentioned you in a comment in <span className="font-medium text-blue-600">TASK-8782</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">{i * 2} hours ago</p>
            </div>
            {i < 3 && <div className="w-2 h-2 rounded-full bg-blue-600 mt-2"></div>}
          </div>
        ))}
      </div>
    </div>
  );
};
