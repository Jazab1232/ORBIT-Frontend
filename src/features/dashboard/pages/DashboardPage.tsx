'use client';

import React from 'react';
import { Users, CheckSquare, Activity, ArrowUpRight } from 'lucide-react';

const STATS = [
  { label: 'Total Tasks', value: '1,284', change: '+12.5%', icon: CheckSquare, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Active Projects', value: '42', change: '+5.2%', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Team Members', value: '128', change: '+2.1%', icon: Users, color: 'text-green-600', bg: 'bg-green-100' },
];

const RECENT_ACTIVITY = [
  { id: 1, user: 'Alice', action: 'completed task', target: 'Update landing page', time: '2 hours ago', avatar: 'bg-red-500' },
  { id: 2, user: 'Bob', action: 'commented on', target: 'Q3 Roadmap', time: '4 hours ago', avatar: 'bg-blue-500' },
  { id: 3, user: 'Charlie', action: 'created project', target: 'Mobile App Redesign', time: '5 hours ago', avatar: 'bg-green-500' },
  { id: 4, user: 'Diana', action: 'uploaded file', target: 'Q2_Report.pdf', time: '1 day ago', avatar: 'bg-yellow-500' },
];

export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening today.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STATS.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
              </div>
              <div className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area (Dummy placeholder) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Task Completion Trend</h2>
          <div className="h-72 flex items-center justify-center bg-gray-50 border border-dashed border-gray-200 rounded-lg">
            <p className="text-gray-400 font-medium">Chart visualization (recharts) goes here</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h2>
          <div className="space-y-6">
            {RECENT_ACTIVITY.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${activity.avatar}`}>
                  {activity.user.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-medium text-blue-600">{activity.target}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
