'use client';

import React, { useEffect, useState } from 'react';
import { 
  X, Check, Smile, Calendar, Flag, Tag, MoreHorizontal, 
  ChevronDown, Clock, ArrowUp, Plus, Mic, Send, Square, CheckSquare, User
} from 'lucide-react';

export interface DrawerTask {
  id: string;
  name: string;
  project: string;
  projectColor?: string;
  status: string;
  priority: string;
  dueDate: string;
}

interface TaskDrawerProps {
  task: DrawerTask | null;
  onClose: () => void;
}

export const TaskDrawer: React.FC<TaskDrawerProps> = ({ task, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Handle animation state
  useEffect(() => {
    if (task) {
      setTimeout(() => setIsOpen(true), 10); // slight delay to allow display:block to apply before transform
    } else {
      setIsOpen(false);
    }
  }, [task]);

  if (!task && !isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      {task && (
        <div 
          className={`fixed inset-0 bg-black/20 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 w-full sm:w-[460px] bg-[#171B24] border-l border-border-default z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-border-strong/50 hover:[&::-webkit-scrollbar-thumb]:bg-border-strong [&::-webkit-scrollbar-thumb]:rounded-full">
          
          {/* Header */}
          <div className="p-6 pb-2">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500 text-white text-[10px] font-bold tracking-wider uppercase">
                {task?.project || 'MOBILE APP'}
              </div>
              <button onClick={onClose} className="p-1 hover:bg-bg-secondary rounded-md text-text-muted hover:text-text-primary transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <h2 className="text-[22px] font-bold text-white mb-4 leading-tight">
              {task?.name || 'Design new user flow for onboarding'}
            </h2>

            {/* Action Icons */}
            <div className="flex items-center gap-4 text-text-muted mb-8">
              <button className="hover:text-white transition-colors"><Check className="w-4 h-4" /></button>
              <button className="hover:text-white transition-colors"><Smile className="w-4 h-4" /></button>
              <button className="hover:text-white transition-colors"><Calendar className="w-4 h-4" /></button>
              <button className="hover:text-white transition-colors"><Flag className="w-4 h-4" /></button>
              <button className="hover:text-white transition-colors"><Tag className="w-4 h-4" /></button>
              <button className="hover:text-white transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-[140px_1fr] gap-y-4 text-sm mb-10">
              {/* Status */}
              <div className="flex items-center gap-2 text-text-muted">
                <Clock className="w-4 h-4" />
                Status
              </div>
              <div className="flex items-center">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded bg-orange-500 text-white text-sm font-medium">
                  {task?.status || 'In progress'}
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>
              </div>

              {/* Assignee */}
              <div className="flex items-center gap-2 text-text-muted">
                <User className="w-4 h-4" />
                Assignee
              </div>
              <div className="flex items-center">
                <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-[#252B36] text-white">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Sarah Chen" className="w-5 h-5 rounded-full" />
                  <span className="text-sm">Sarah Chen</span>
                  <X className="w-3 h-3 text-text-muted cursor-pointer hover:text-white" />
                </div>
              </div>

              {/* Reporter */}
              <div className="flex items-center gap-2 text-text-muted">
                <User className="w-4 h-4" />
                Reporter
              </div>
              <div className="flex items-center text-white">
                Alex Morgan
              </div>

              {/* Priority */}
              <div className="flex items-center gap-2 text-text-muted">
                <Flag className="w-4 h-4" />
                Priority
              </div>
              <div className="flex items-center gap-1.5 text-red-500 font-medium">
                <ArrowUp className="w-4 h-4" />
                {task?.priority || 'High'}
                <ChevronDown className="w-4 h-4 text-text-muted ml-1" />
              </div>

              {/* Due Date */}
              <div className="flex items-center gap-2 text-text-muted">
                <Calendar className="w-4 h-4" />
                Due date
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Calendar className="w-4 h-4" />
                {task?.dueDate ? `${task.dueDate}, 2024` : 'May 24, 2024'}
              </div>

              {/* Estimated Time */}
              <div className="flex items-center gap-2 text-text-muted">
                <Clock className="w-4 h-4" />
                Estimated time
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Clock className="w-4 h-4" />
                8h
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 text-text-muted">
                <Tag className="w-4 h-4" />
                Tags
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-indigo-500 text-white text-[13px] font-medium">Design</span>
                <span className="px-2.5 py-1 rounded bg-blue-500 text-white text-[13px] font-medium">Onboarding</span>
                <button className="w-6 h-6 flex items-center justify-center rounded bg-[#252B36] text-text-muted hover:text-white transition-colors">
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-base font-semibold text-white mb-2">Description</h3>
              <p className="text-[#cbd5e1] text-[15px] leading-relaxed">
                Design the new onboarding user flow for the mobile app based on the updated requirements and user feedback.
              </p>
            </div>

            {/* Subtasks */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-white">Subtasks</h3>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1.5 bg-[#252B36] rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-1/2"></div>
                  </div>
                  <span className="text-sm text-text-muted">2 / 4</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <CheckSquare className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-blue-500 text-[15px]">Research current onboarding flow</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <CheckSquare className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-blue-500 text-[15px]">Create user flow wireframe</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <Square className="w-5 h-5 text-text-muted shrink-0 mt-0.5" />
                  <span className="text-[#cbd5e1] text-[15px]">Design high fidelity screens</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <Square className="w-5 h-5 text-text-muted shrink-0 mt-0.5" />
                  <span className="text-[#cbd5e1] text-[15px]">Design success and error states</span>
                </label>
              </div>

              <button className="flex items-center gap-2 text-blue-500 text-[15px] font-medium mt-4 hover:text-blue-400 transition-colors">
                <Plus className="w-4 h-4" />
                Add subtask
              </button>
            </div>

            {/* Tabs (Comments / Activity) */}
            <div className="flex items-center gap-6 border-b border-[#252B36] mb-6">
              <button className="pb-3 text-blue-500 text-[15px] font-medium border-b-2 border-blue-500">
                Comments
              </button>
              <button className="pb-3 text-text-muted text-[15px] font-medium border-b-2 border-transparent hover:text-white transition-colors">
                Activity
              </button>
            </div>

            {/* Comment Feed */}
            <div className="bg-[#202531] rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3 mb-2">
                <div className="font-semibold text-white text-[15px]">Alex Morgan</div>
                <div className="text-text-muted text-sm mt-0.5">2h ago</div>
              </div>
              <p className="text-[#cbd5e1] text-[15px] pl-0">
                @Sarah Chen Please share the latest wireframe when ready.
              </p>
            </div>

          </div>
        </div>

        {/* Comment Input Sticky Footer */}
        <div className="p-4 border-t border-[#252B36] bg-[#171B24]">
          <div className="bg-[#202531] rounded-lg p-1 pr-2 flex items-center shadow-sm">
            <input 
              type="text" 
              placeholder="Write a comment..." 
              className="flex-1 bg-transparent border-none text-[15px] text-white px-3 py-2 outline-none placeholder:text-text-muted"
            />
            <div className="flex items-center gap-2 text-text-muted">
              <button className="p-1.5 hover:text-white hover:bg-[#2A303C] rounded transition-colors"><Mic className="w-4 h-4" /></button>
              <button className="p-1.5 hover:text-white hover:bg-[#2A303C] rounded transition-colors"><Smile className="w-4 h-4" /></button>
              <button className="p-1.5 text-blue-500 hover:text-blue-400 hover:bg-[#2A303C] rounded transition-colors"><Send className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
