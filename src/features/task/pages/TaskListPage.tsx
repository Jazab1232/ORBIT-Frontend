'use client';

import React from 'react';
import { Plus, MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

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
    case 'Done': return <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600">{status}</Badge>;
    case 'In Progress': return <Badge variant="secondary" className="bg-blue-100 text-blue-800 hover:bg-blue-200">{status}</Badge>;
    case 'Canceled': return <Badge variant="outline" className="text-gray-500 border-gray-300">{status}</Badge>;
    default: return <Badge variant="secondary" className="bg-gray-100 text-gray-800 hover:bg-gray-200">{status}</Badge>;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'High': return 'text-red-600 bg-red-50';
    case 'Medium': return 'text-amber-600 bg-amber-50';
    case 'Low': return 'text-blue-600 bg-blue-50';
    default: return 'text-gray-600 bg-gray-50';
  }
};

export const TaskListPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Tasks</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and track your team's tasks.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Create Task
        </Button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex items-center gap-4">
          <Input 
            placeholder="Filter tasks..." 
            className="max-w-sm bg-gray-50 h-9"
          />
        </div>
        
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="w-[100px] font-semibold">Task</TableHead>
              <TableHead className="font-semibold">Title</TableHead>
              <TableHead className="w-[120px] font-semibold">Status</TableHead>
              <TableHead className="w-[120px] font-semibold">
                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900 transition-colors">
                  Priority
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </TableHead>
              <TableHead className="w-[150px] font-semibold">Assignee</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DUMMY_TASKS.map((task) => (
              <TableRow key={task.id} className="hover:bg-gray-50 transition-colors">
                <TableCell className="font-medium text-gray-900">{task.id}</TableCell>
                <TableCell className="max-w-[300px] truncate" title={task.title}>
                  {task.title}
                </TableCell>
                <TableCell>{getStatusBadge(task.status)}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 flex items-center justify-center text-[10px] font-bold text-gray-700 border border-white shadow-sm">
                      {task.assignee.charAt(0)}
                    </div>
                    <span className="text-sm text-gray-600">{task.assignee}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="w-4 h-4 text-gray-500" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
