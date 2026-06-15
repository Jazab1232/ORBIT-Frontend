'use client';

import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';

interface FilterSectionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

const FilterSection: React.FC<FilterSectionProps> = ({ title, defaultOpen = true, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="py-4 border-b border-border-default last:border-0">
      <div
        className="flex items-center justify-between cursor-pointer group mb-3"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className="text-xs font-semibold text-text-muted tracking-wider group-hover:text-text-primary transition-colors uppercase">{title}</h4>
        {isOpen ? (
          <ChevronDown className="w-4 h-4 text-text-muted group-hover:text-text-primary transition-colors" />
        ) : (
          <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-text-primary transition-colors" />
        )}
      </div>
      {isOpen && <div className="space-y-2">{children}</div>}
    </div>
  );
};

export interface TaskFiltersProps {
  isOpen: boolean;
  onClose?: () => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="w-[260px] py-4 shrink-0 border-r border-border-default bg-bg-primary h-full overflow-y-auto overflow-x-hidden flex flex-col transition-all duration-300">
      <div className="flex flex-col h-full w-full px-0">

        {/* Filters Header */}
        <div className="flex items-center justify-between mb-4 px-4">
          <span className="text-xs font-semibold text-text-muted tracking-wider uppercase">Filters</span>
          <ChevronDown className="w-4 h-4 text-text-muted" />
        </div>

        {/* Search Input */}
        <div className="relative flex items-center group mb-6 px-4">
          <Search className="absolute left-3 w-4 h-4 text-text-muted group-focus-within:text-accent-primary transition-colors" />
          <input
            className="w-full bg-bg-secondary text-text-primary placeholder-text-muted text-sm rounded-lg pl-9 pr-3 py-2 border border-transparent focus:border-border-strong focus:bg-bg-primary outline-none transition-all"
            placeholder="Search tasks..."
          />
        </div>

        <div className="flex-1 overflow-y-auto px-4">
          {/* Status Section */}
          <FilterSection title="Status">
            {[
              { label: 'To do', color: 'bg-blue-500', count: 24, checked: false },
              { label: 'In progress', color: 'bg-orange-500', count: 16, checked: false },
              { label: 'In review', color: 'bg-purple-500', count: 8, checked: false },
              { label: 'Completed', color: 'bg-emerald-500', count: 42, checked: false },
              { label: 'Blocked', color: 'bg-red-500', count: 3, checked: false },
            ].map((status, i) => (
              <label key={i} className="flex items-center justify-between cursor-pointer group py-1.5 px-2 hover:bg-bg-secondary rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <input type="checkbox" className="rounded border-border-strong text-accent-primary focus:ring-accent-primary bg-bg-secondary w-4 h-4" defaultChecked={status.checked} />
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${status.color}`}></div>
                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{status.label}</span>
                  </div>
                </div>
                <span className="text-xs text-text-muted group-hover:text-text-primary transition-colors">{status.count}</span>
              </label>
            ))}
          </FilterSection>

          {/* Project Section */}
          <FilterSection title="Project">
            <div className="bg-bg-secondary rounded-lg px-2 py-1.5 mb-1 flex items-center justify-between cursor-pointer">
              <span className="text-sm text-text-primary font-medium">All projects</span>
              <span className="text-xs text-text-muted">57</span>
            </div>
            {[
              { label: 'Orbit Redesign', color: 'bg-purple-500', count: 18 },
              { label: 'Mobile App', color: 'bg-emerald-500', count: 14 },
              { label: 'Marketing Campaign', color: 'bg-orange-500', count: 11 },
              { label: 'Product Roadmap', color: 'bg-blue-500', count: 14 },
            ].map((project, i) => (
              <div key={i} className="flex items-center justify-between cursor-pointer group py-1.5 px-2 hover:bg-bg-secondary rounded-lg transition-colors">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${project.color}`}></div>
                  <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{project.label}</span>
                </div>
                <span className="text-xs text-text-muted group-hover:text-text-primary transition-colors">{project.count}</span>
              </div>
            ))}
          </FilterSection>

          <FilterSection title="Assignee" defaultOpen={false}>
            <div className="text-sm text-text-muted">Select assignees...</div>
          </FilterSection>

          <FilterSection title="Priority" defaultOpen={false}>
            <div className="text-sm text-text-muted">Select priorities...</div>
          </FilterSection>

          <FilterSection title="Due Date" defaultOpen={false}>
            <div className="text-sm text-text-muted">Select dates...</div>
          </FilterSection>

          <FilterSection title="Tags" defaultOpen={false}>
            <div className="text-sm text-text-muted">Select tags...</div>
          </FilterSection>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 flex justify-center">
          <button className="text-sm font-semibold text-accent-primary hover:text-accent-hover transition-colors">
            Clear all
          </button>
        </div>

      </div>
    </div>
  );
};
