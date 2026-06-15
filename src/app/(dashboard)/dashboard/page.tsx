import React from 'react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-page-title">Dashboard</h1>
        <p className="text-text-muted mt-1">Welcome back, here's what's happening today.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="surface-elevated p-6 rounded-xl">
          <h3 className="text-card-title mb-2">Total Tasks</h3>
          <p className="text-display">24</p>
        </div>
        <div className="surface-elevated p-6 rounded-xl">
          <h3 className="text-card-title mb-2">Projects Active</h3>
          <p className="text-display">8</p>
        </div>
        <div className="surface-elevated p-6 rounded-xl">
          <h3 className="text-card-title mb-2">Team Members</h3>
          <p className="text-display">12</p>
        </div>
      </div>
    </div>
  );
}
