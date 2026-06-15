import React from 'react';

export default function InboxPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-title">Inbox</h1>
          <p className="text-text-muted mt-1">You have 3 unread messages.</p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="surface-elevated p-4 rounded-xl flex items-center justify-between cursor-pointer hover:bg-bg-tertiary transition-colors border-l-4 border-l-accent-primary">
            <div className="flex flex-col">
              <span className="font-semibold text-text-primary">System Notification</span>
              <span className="text-sm text-text-secondary">Your project "Website Redesign" was updated.</span>
            </div>
            <span className="text-xs text-text-muted">2 hours ago</span>
          </div>
        ))}
      </div>
    </div>
  );
}
