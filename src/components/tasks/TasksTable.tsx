'use client';

import React from 'react';
import { MoreHorizontal, ArrowUp, ArrowDown } from 'lucide-react';
import { DataTable, Column } from '@/components/shared/DataTable';
import { TaskDrawer } from '@/components/tasks/TaskDrawer';

interface Task {
  id: string;
  name: string;
  project: string;
  projectColor: string;
  status: string;
  priority: string;
  dueDate: string;
}

const mockTasks: Task[] = [
  { id: '1', name: 'Design new user flow for onboarding', project: 'Mobile App', projectColor: 'bg-emerald-500/10 text-emerald-500', status: 'In progress', priority: 'High', dueDate: 'May 24' },
  { id: '2', name: 'Implement authentication API', project: 'Mobile App', projectColor: 'bg-emerald-500/10 text-emerald-500', status: 'In progress', priority: 'High', dueDate: 'May 26' },
  { id: '3', name: 'Create dashboard layout', project: 'Orbit Redesign', projectColor: 'bg-purple-500/10 text-purple-500', status: 'In review', priority: 'Medium', dueDate: 'May 28' },
  { id: '4', name: 'Fix analytics event issue', project: 'Mobile App', projectColor: 'bg-emerald-500/10 text-emerald-500', status: 'To do', priority: 'Medium', dueDate: 'May 30' },
  { id: '5', name: 'Prepare product requirements doc', project: 'Product Roadmap', projectColor: 'bg-blue-500/10 text-blue-500', status: 'To do', priority: 'Medium', dueDate: 'May 31' },
  { id: '6', name: 'Optimize database queries', project: 'Mobile App', projectColor: 'bg-emerald-500/10 text-emerald-500', status: 'To do', priority: 'Low', dueDate: 'Jun 02' },
  { id: '7', name: 'Review marketing strategy', project: 'Marketing Campaign', projectColor: 'bg-orange-500/10 text-orange-500', status: 'In review', priority: 'High', dueDate: 'Jun 03' },
  { id: '8', name: 'Set up A/B testing framework', project: 'Mobile App', projectColor: 'bg-emerald-500/10 text-emerald-500', status: 'Blocked', priority: 'High', dueDate: 'Jun 04' },
  { id: '9', name: 'Write release notes for v2.1', project: 'Mobile App', projectColor: 'bg-emerald-500/10 text-emerald-500', status: 'Completed', priority: 'Low', dueDate: 'May 18' },
  { id: '10', name: 'User research and feedback', project: 'Orbit Redesign', projectColor: 'bg-purple-500/10 text-purple-500', status: 'Completed', priority: 'Low', dueDate: 'May 16' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'In progress': return 'bg-orange-500/10 text-orange-500';
    case 'In review': return 'bg-purple-500/10 text-purple-500';
    case 'Completed': return 'bg-emerald-500/10 text-emerald-500';
    case 'Blocked': return 'bg-red-500/10 text-red-500';
    default: return 'bg-bg-secondary text-text-secondary border border-border-default';
  }
};

const getPriorityIcon = (priority: string) => {
  switch (priority) {
    case 'High': return <ArrowUp className="w-3.5 h-3.5 text-red-500" />;
    case 'Medium': return <ArrowUp className="w-3.5 h-3.5 text-orange-500" />;
    case 'Low': return <ArrowDown className="w-3.5 h-3.5 text-emerald-500" />;
    default: return null;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'High': return 'text-red-500';
    case 'Medium': return 'text-orange-500';
    case 'Low': return 'text-emerald-500';
    default: return 'text-text-secondary';
  }
};

export const TasksTable: React.FC = () => {
  const [selectedTask, setSelectedTask] = React.useState<Task | null>(null);

  const columns: Column<Task>[] = [
    {
      key: 'checkbox',
      header: <input type="checkbox" className="rounded border-border-strong text-accent-primary focus:ring-accent-primary bg-bg-secondary w-4 h-4 cursor-pointer" />,
      className: 'w-10',
      headerClassName: 'w-10',
      render: () => <input type="checkbox" className="rounded border-border-strong text-accent-primary focus:ring-accent-primary bg-bg-secondary w-4 h-4 cursor-pointer" />
    },
    {
      key: 'task',
      header: 'Task',
      render: (task) => (
        <div className="flex flex-col gap-1.5">
          <span className="font-medium text-text-primary text-[14px]">{task.name}</span>
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full w-fit ${task.projectColor}`}>
            {task.project}
          </span>
        </div>
      )
    },
    {
      key: 'assignee',
      header: 'Assignee',
      render: (task) => {
        const avatars: Record<string, string[]> = {
          '1': ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'],
          '2': [
            'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
          ],
          '3': [
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
          ],
          '4': ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'],
          '5': [
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
          ],
          '6': ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'],
          '7': [
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
            'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
          ],
          '8': ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'],
          '9': ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'],
          '10': ['https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'],
        };
        
        const taskAvatars = avatars[task.id];
        
        if (taskAvatars && taskAvatars.length > 0) {
          return (
            <div className="flex items-center -space-x-2 relative ml-1">
              {taskAvatars.map((url, index) => (
                <img 
                  key={index}
                  src={url} 
                  alt={`Assignee ${index + 1}`} 
                  className="w-7 h-7 rounded-full object-cover border-2 border-bg-primary"
                  style={{ zIndex: taskAvatars.length - index }}
                />
              ))}
            </div>
          );
        }
        return <div className="text-text-muted text-xs ml-2">-</div>;
      }
    },
    {
      key: 'status',
      header: 'Status',
      render: (task) => (
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${getStatusBadge(task.status)}`}>
          {task.status}
        </span>
      )
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (task) => (
        <div className={`flex items-center gap-1.5 font-medium text-[13px] ${getPriorityColor(task.priority)}`}>
          {getPriorityIcon(task.priority)}
          {task.priority}
        </div>
      )
    },
    {
      key: 'dueDate',
      header: 'Due date',
      className: 'text-text-secondary text-sm',
      render: (task) => task.dueDate
    },
    {
      key: 'actions',
      header: '',
      className: 'w-10 text-right',
      render: () => <MoreHorizontal className="w-4 h-4 text-text-muted hover:text-text-primary cursor-pointer ml-auto" />
    }
  ];

  return (
    <div className="h-full">
      <DataTable 
        columns={columns} 
        data={mockTasks} 
        keyExtractor={(t) => t.id}
        onRowClick={(task) => setSelectedTask(task)}
        pagination={{
          currentPage: 1,
          totalPages: 6,
          totalItems: 57,
          itemsPerPage: 10,
          onPageChange: () => {}
        }}
      />
      <TaskDrawer task={selectedTask as any} onClose={() => setSelectedTask(null)} />
    </div>
  );
};
