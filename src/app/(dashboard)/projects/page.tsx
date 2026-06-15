import React from 'react';

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-title">Projects</h1>
          <p className="text-text-muted mt-1">Overview of all active projects.</p>
        </div>
        <button className="btn btn-primary">New Project</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['Website Redesign', 'Mobile App', 'Marketing Campaign', 'Backend API'].map((project, i) => (
          <div key={i} className="surface-elevated p-6 rounded-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-card-title font-semibold">{project}</h3>
              <span className="badge badge-info">Active</span>
            </div>
            <div className="w-full bg-bg-tertiary rounded-full h-2">
              <div className="bg-accent-primary h-2 rounded-full" style={{ width: `${Math.floor(Math.random() * 60) + 20}%` }}></div>
            </div>
            <p className="text-sm text-text-secondary">Next milestone: Q3 Deliverables</p>
          </div>
        ))}
      </div>
    </div>
  );
}
