'use client';

import React, { useState } from 'react';
import { Filter, Plus, ChevronDown, X } from 'lucide-react';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { TasksTable } from '@/components/tasks/TasksTable';

export default function TasksPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] -m-4 md:-m-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex flex-col border-b border-border-default bg-bg-primary shrink-0 z-10 pt-5 px-4 md:px-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">Tasks</h1>
            {/* Active Filter Badge */}
            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#4c3182]/50 text-[#b58df8] text-[10px] font-bold tracking-wider uppercase border border-transparent">
              MOBILE APP
              <X className="w-3 h-3 ml-0.5 cursor-pointer hover:text-white transition-colors" />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`btn ${isFilterOpen ? 'bg-bg-secondary border-border-strong text-text-primary' : 'btn-ghost border border-transparent'} h-8 px-3 text-sm font-medium rounded-md shadow-sm border border-border-default`}
            >
              <Filter className="w-3.5 h-3.5 mr-1.5 opacity-70" />
              Filters
            </button>
            <button className="btn bg-bg-secondary border border-border-default h-8 px-3 text-sm font-medium rounded-md shadow-sm text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors">
              Group by: Status
              <ChevronDown className="w-3.5 h-3.5 ml-1.5 opacity-50" />
            </button>
            <button className="btn bg-accent-primary text-white hover:bg-accent-primary/90 h-8 px-3 text-sm font-medium rounded-md border border-transparent shadow-sm">
              <Plus className="w-4 h-4 mr-1" />
              New task
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6">
          {['All tasks', 'My tasks', 'Assigned to me', 'Created by me', 'Archived'].map((tab) => (
            <button 
              key={tab} 
              className={`pb-3.5 text-[13px] font-medium border-b-2 transition-colors ${
                tab === 'My tasks' 
                  ? 'border-text-primary text-text-primary' 
                  : 'border-transparent text-text-muted hover:text-text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex min-h-0 bg-bg-secondary overflow-hidden">
        <TaskFilters isOpen={isFilterOpen} />
        <div className="flex-1 overflow-hidden p-0 md:p-0 flex flex-col">
          <TasksTable />
        </div>
      </div>
    </div>
  );
}

