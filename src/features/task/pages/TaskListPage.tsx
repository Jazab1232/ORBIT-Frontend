'use client';

import React from 'react';
import { Plus, MoreHorizontal, ArrowUpDown } from 'lucide-react';

const DUMMY_TASKS = [
  { id: 'TASK-8782', title: "You can't compress the program without quantifying the open-source SSD pixel!", status: 'In Progress', priority: 'High', assignee: 'Jane Doe' },
  { id: 'TASK-7878', title: "Try to calculate the EXE feed, maybe it will index the multi-byte pixel!", status: 'Done', priority: 'Medium', assignee: 'John Smith' },
  { id: 'TASK-7839', title: "We need to bypass the neural TCP card!", status: 'Todo', priority: 'High', assignee: 'Alice Johnson' },
  { id: 'TASK-5562', title: "The SAS interface is down, bypass the open-source pixel so we can back up the PNG bandwidth!", status: 'Canceled', priority: 'Low', assignee: 'Bob Williams' },
  { id: 'TASK-8686', title: "I'll parse the wireless SSL protocol, that should driver the API panel!", status: 'In Progress', priority: 'Medium', assignee: 'Diana Prince' },
  { id: 'TASK-1280', title: "Use the digital TLS panel, then you can transmit the haptic system!", status: 'Done', priority: 'High', assignee: 'Clark Kent' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Done': return <span className="badge badge-completed">{status}</span>;
    case 'In Progress': return <span className="badge badge-progress">{status}</span>;
    case 'Canceled': return <span className="badge badge-todo">{status}</span>;
    default: return <span className="badge badge-info">{status}</span>;
  }
};

const getPriorityClass = (priority: string) => {
  switch (priority) {
    case 'High': return 'priority-high';
    case 'Medium': return 'priority-medium';
    case 'Low': return 'priority-low';
    default: return 'text-text-muted font-medium text-sm';
  }
};

export const TaskListPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-page-title">Tasks</h1>
          <p className="text-body text-text-secondary mt-1">Manage and track your team&apos;s tasks.</p>
        </div>
        <button className="btn btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Create Task
        </button>
      </div>

      <div className="card">
        <div className="card-header flex items-center gap-4">
          <input
            placeholder="Filter tasks..."
            className="input max-w-sm"
          />
        </div>

        <table className="table">
          <thead>
            <tr className="table-header">
              <th className="w-[100px]">Task</th>
              <th>Title</th>
              <th className="w-[120px]">Status</th>
              <th className="w-[120px]">
                <div className="flex items-center gap-1 cursor-pointer hover:text-text-primary transition-colors">
                  Priority
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="w-[150px]">Assignee</th>
              <th className="w-[50px]"></th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_TASKS.map((task) => (
              <tr key={task.id} className="table-row">
                <td className="table-cell font-mono text-text-secondary">{task.id}</td>
                <td className="table-cell max-w-[300px] truncate font-medium" title={task.title}>
                  {task.title}
                </td>
                <td className="table-cell">{getStatusBadge(task.status)}</td>
                <td className="table-cell">
                  <span className={getPriorityClass(task.priority)}>
                    {task.priority}
                  </span>
                </td>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-bg-tertiary flex items-center justify-center text-[10px] font-bold text-text-primary border border-border-default shadow-sm">
                      {task.assignee.charAt(0)}
                    </div>
                    <span className="text-sm text-text-secondary">{task.assignee}</span>
                  </div>
                </td>
                <td className="table-cell">
                  <button className="btn btn-ghost w-8 p-0">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
