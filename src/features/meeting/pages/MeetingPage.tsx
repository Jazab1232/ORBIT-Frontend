'use client';

import React from 'react';
import { Video, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const MeetingPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Meetings</h1>
          <p className="text-text-secondary text-sm mt-1">Schedule and join video conferences.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline"><Calendar className="w-4 h-4 mr-2" /> Schedule</Button>
          <Button className="bg-accent-primary hover:bg-accent-primary"><Video className="w-4 h-4 mr-2" /> New Meeting</Button>
        </div>
      </div>

      <div className="bg-bg-primary border border-border-default rounded-xl shadow-sm p-12 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-bg-secondary rounded-full flex items-center justify-center mb-4">
          <Calendar className="w-10 h-10 text-accent-primary" />
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">No upcoming meetings</h2>
        <p className="text-text-secondary max-w-md">You don't have any meetings scheduled for today. Take a break or schedule a new one!</p>
      </div>
    </div>
  );
};
