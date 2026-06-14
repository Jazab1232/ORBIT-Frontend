'use client';

import React from 'react';
import { Mail, Phone, MoreVertical, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const DUMMY_TEAM = [
  { id: 1, name: 'Jane Doe', role: 'Product Manager', email: 'jane.doe@example.com', phone: '+1 (555) 000-1111', department: 'Product', avatar: 'bg-blue-500' },
  { id: 2, name: 'John Smith', role: 'Senior Engineer', email: 'john.smith@example.com', phone: '+1 (555) 000-2222', department: 'Engineering', avatar: 'bg-purple-500' },
  { id: 3, name: 'Alice Johnson', role: 'UX Designer', email: 'alice.j@example.com', phone: '+1 (555) 000-3333', department: 'Design', avatar: 'bg-pink-500' },
  { id: 4, name: 'Bob Williams', role: 'Marketing Lead', email: 'bob.w@example.com', phone: '+1 (555) 000-4444', department: 'Marketing', avatar: 'bg-green-500' },
  { id: 5, name: 'Diana Prince', role: 'Data Analyst', email: 'diana.p@example.com', phone: '+1 (555) 000-5555', department: 'Data', avatar: 'bg-yellow-500' },
  { id: 6, name: 'Clark Kent', role: 'Frontend Developer', email: 'clark.k@example.com', phone: '+1 (555) 000-6666', department: 'Engineering', avatar: 'bg-indigo-500' },
];

export const TeamListPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Team Directory</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your team members and their roles.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Member
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <Input 
          placeholder="Search members..." 
          className="max-w-sm bg-white border-gray-200 shadow-sm h-10"
        />
        <div className="flex gap-2">
          {['All', 'Engineering', 'Product', 'Design', 'Marketing'].map((dept) => (
            <button 
              key={dept}
              className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                dept === 'All' 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {DUMMY_TEAM.map((member) => (
          <div key={member.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow group relative">
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 bg-white/80 backdrop-blur-sm rounded-full">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold border-4 border-white shadow-sm ${member.avatar}`}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-sm font-medium text-blue-600">{member.role}</p>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail className="w-4 h-4 text-gray-400" />
                  {member.email}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {member.phone}
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 border-t border-gray-100 px-6 py-3 flex items-center justify-between">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{member.department}</span>
              <Button variant="outline" size="sm" className="h-7 text-xs bg-white">View Profile</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
