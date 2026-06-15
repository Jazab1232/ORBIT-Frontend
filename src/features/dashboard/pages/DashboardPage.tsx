'use client';

import { Users, CheckSquare, Activity, ArrowUpRight } from 'lucide-react';

const STATS = [
  { label: 'Total Tasks', value: '1,284', change: '+12.5%', icon: CheckSquare, color: 'text-accent-primary', bg: 'bg-accent-primary/10' },
  { label: 'Active Projects', value: '42', change: '+5.2%', icon: Activity, color: 'text-warning', bg: 'bg-warning/10' },
  { label: 'Team Members', value: '128', change: '+2.1%', icon: Users, color: 'text-success', bg: 'bg-success/10' },
];

const RECENT_ACTIVITY = [
  { id: 1, user: 'Alice', action: 'completed task', target: 'Update landing page', time: '2 hours ago', avatar: 'bg-danger' },
  { id: 2, user: 'Bob', action: 'commented on', target: 'Q3 Roadmap', time: '4 hours ago', avatar: 'bg-accent-primary' },
  { id: 3, user: 'Charlie', action: 'created project', target: 'Mobile App Redesign', time: '5 hours ago', avatar: 'bg-success' },
  { id: 4, user: 'Diana', action: 'uploaded file', target: 'Q2_Report.pdf', time: '1 day ago', avatar: 'bg-warning' },
];

export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-page-title">Overview</h1>
          <p className="text-body text-text-secondary mt-1">Welcome back! Here&apos;s what&apos;s happening today.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STATS.map((stat, idx) => (
          <div key={idx} className="card p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-small">{stat.label}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                </div>
              </div>
              <div className="badge badge-completed px-2.5 py-1 rounded-full flex items-center">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area (Dummy placeholder) */}
        <div className="lg:col-span-2 card p-6">
          <h2 className="text-card-title mb-4">Task Completion Trend</h2>
          <div className="h-72 flex items-center justify-center bg-bg-secondary border border-dashed border-border-strong rounded-lg">
            <p className="text-text-muted font-medium">Chart visualization (recharts) goes here</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-6">
          <h2 className="text-card-title mb-6">Recent Activity</h2>
          <div className="space-y-6">
            {RECENT_ACTIVITY.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${activity.avatar}`}>
                  {activity.user.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-text-primary">
                    <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-medium text-accent-primary">{activity.target}</span>
                  </p>
                  <p className="text-xs text-text-secondary mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
