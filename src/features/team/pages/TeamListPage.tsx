'use client';

import React from 'react';
import { Mail, Phone, MoreVertical, Plus } from 'lucide-react';

const DUMMY_TEAM = [
  { id: 1, name: 'Jane Doe', role: 'Product Manager', email: 'jane.doe@example.com', phone: '+1 (555) 000-1111', department: 'Product', avatar: 'bg-accent-primary' },
  { id: 2, name: 'John Smith', role: 'Senior Engineer', email: 'john.smith@example.com', phone: '+1 (555) 000-2222', department: 'Engineering', avatar: 'bg-warning' },
  { id: 3, name: 'Alice Johnson', role: 'UX Designer', email: 'alice.j@example.com', phone: '+1 (555) 000-3333', department: 'Design', avatar: 'bg-danger' },
  { id: 4, name: 'Bob Williams', role: 'Marketing Lead', email: 'bob.w@example.com', phone: '+1 (555) 000-4444', department: 'Marketing', avatar: 'bg-success' },
  { id: 5, name: 'Diana Prince', role: 'Data Analyst', email: 'diana.p@example.com', phone: '+1 (555) 000-5555', department: 'Data', avatar: 'bg-accent-primary' },
  { id: 6, name: 'Clark Kent', role: 'Frontend Developer', email: 'clark.k@example.com', phone: '+1 (555) 000-6666', department: 'Engineering', avatar: 'bg-warning' },
];

export const TeamListPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-page-title">Team Directory</h1>
          <p className="text-body text-text-secondary mt-1">Manage your team members and their roles.</p>
        </div>
        <button className="btn btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Member
        </button>
      </div>

      <div className="flex items-center gap-4">
        <input 
          placeholder="Search members..." 
          className="input max-w-sm h-10"
        />
        <div className="flex gap-2">
          {['All', 'Engineering', 'Product', 'Design', 'Marketing'].map((dept) => (
            <button 
              key={dept}
              className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                dept === 'All' 
                  ? 'bg-text-primary text-bg-primary' 
                  : 'bg-bg-primary text-text-secondary border border-border-default hover:bg-bg-secondary'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {DUMMY_TEAM.map((member) => (
          <div key={member.id} className="card hover:shadow-md transition-shadow group relative">
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="btn btn-ghost w-8 h-8 p-0 text-text-secondary bg-bg-primary/80 backdrop-blur-sm rounded-full">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            
            <div className="card-body">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold border-4 border-bg-primary shadow-sm ${member.avatar}`}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-card-title">{member.name}</h3>
                  <p className="text-small text-accent-primary">{member.role}</p>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-small">
                  <Mail className="w-4 h-4 text-text-muted" />
                  {member.email}
                </div>
                <div className="flex items-center gap-3 text-small">
                  <Phone className="w-4 h-4 text-text-muted" />
                  {member.phone}
                </div>
              </div>
            </div>
            
            <div className="card-footer justify-between">
              <span className="text-caption">{member.department}</span>
              <button className="btn btn-secondary h-7 text-xs">View Profile</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
