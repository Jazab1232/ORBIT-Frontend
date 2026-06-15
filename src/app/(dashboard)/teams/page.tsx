import React from 'react';

export default function TeamsPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-title">Teams</h1>
          <p className="text-text-muted mt-1">Manage your teams and members.</p>
        </div>
        <button className="btn btn-primary">Invite Member</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {['Design Team', 'Engineering', 'Product'].map((team, i) => (
          <div key={i} className="surface-elevated p-6 rounded-xl text-center flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-accent-primary/10 text-accent-primary flex items-center justify-center text-xl font-bold shadow-sm">
              {team.charAt(0)}
            </div>
            <div>
              <h3 className="text-card-title font-semibold">{team}</h3>
              <p className="text-sm text-text-secondary mt-1">{Math.floor(Math.random() * 10) + 3} Members</p>
            </div>
            <button className="btn btn-secondary w-full mt-2">View Team</button>
          </div>
        ))}
      </div>
    </div>
  );
}
