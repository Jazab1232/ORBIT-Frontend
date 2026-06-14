'use client';

import React from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const ChatPage = () => {
  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            #
          </div>
          <div>
            <h2 className="font-bold text-gray-900">general</h2>
            <p className="text-xs text-gray-500">Company wide announcements and general chat</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
          <MessageSquare className="w-8 h-8 text-gray-400" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">Welcome to #general</h3>
          <p className="text-gray-500 max-w-sm mt-1">This is the start of the #general channel. Say hello to your team!</p>
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-2 relative">
          <Input placeholder="Message #general..." className="flex-1 pr-12 bg-gray-50" />
          <Button size="icon" className="absolute right-1 top-1 h-7 w-7 rounded bg-blue-600 hover:bg-blue-700">
            <Send className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
