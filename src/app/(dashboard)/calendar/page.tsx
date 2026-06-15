import React from 'react';

export default function CalendarPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-title">Calendar</h1>
          <p className="text-text-muted mt-1">Schedule and meetings.</p>
        </div>
        <button className="btn btn-primary">Add Event</button>
      </div>
      <div className="surface-elevated p-8 rounded-xl min-h-[400px] flex items-center justify-center border-dashed border-2 border-border-default bg-bg-secondary/50">
        <div className="text-center flex flex-col items-center gap-3">
          <svg className="w-12 h-12 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          <p className="text-text-secondary font-medium">Calendar integration coming soon</p>
        </div>
      </div>
    </div>
  );
}
