'use client';

import React from 'react';
import { Video, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const MeetingPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Meetings</h1>
          <p className="text-gray-500 text-sm mt-1">Schedule and join video conferences.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline"><Calendar className="w-4 h-4 mr-2" /> Schedule</Button>
          <Button className="bg-blue-600 hover:bg-blue-700"><Video className="w-4 h-4 mr-2" /> New Meeting</Button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-12 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
          <Calendar className="w-10 h-10 text-blue-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">No upcoming meetings</h2>
        <p className="text-gray-500 max-w-md">You don't have any meetings scheduled for today. Take a break or schedule a new one!</p>
      </div>
    </div>
  );
};
