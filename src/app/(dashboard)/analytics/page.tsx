import React from 'react';

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-title">Analytics</h1>
          <p className="text-text-muted mt-1">Performance and insights.</p>
        </div>
        <select className="select max-w-[150px]">
          <option>Last 30 Days</option>
          <option>Last 7 Days</option>
          <option>This Year</option>
        </select>
      </div>
      <div className="surface-elevated p-8 rounded-xl min-h-[400px] flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-3">
          <svg className="w-12 h-12 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          <p className="text-text-secondary font-medium">Charts will appear here</p>
        </div>
      </div>
    </div>
  );
}
