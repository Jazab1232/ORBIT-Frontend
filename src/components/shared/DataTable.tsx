'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface Column<T> {
  key: string;
  header: React.ReactNode;
  render?: (item: T) => React.ReactNode;
  className?: string;
  headerClassName?: string;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  onRowClick?: (item: T) => void;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
  };
}

export function DataTable<T>({ columns, data, keyExtractor, onRowClick, pagination }: DataTableProps<T>) {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex-1 overflow-auto bg-bg-primary border border-border-default shadow-sm">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead className="bg-bg-primary sticky top-0 z-10 border-b border-border-default">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className={`py-3 px-4 text-[13px] font-semibold text-text-secondary ${col.headerClassName || ''}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default/50">
            {data.map((item, rowIndex) => (
              <tr 
                key={keyExtractor(item)} 
                className={`hover:bg-bg-secondary/50 transition-colors group ${onRowClick ? 'cursor-pointer' : ''}`}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <td key={col.key} className={`py-4 px-4 text-sm text-text-primary ${col.className || ''}`}>
                    {col.render ? col.render(item) : (item as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="flex items-center justify-between py-4 px-2 mt-2 text-sm text-text-secondary">
          <div>
            Showing {(pagination.currentPage - 1) * pagination.itemsPerPage + 1} to {Math.min(pagination.currentPage * pagination.itemsPerPage, pagination.totalItems)} of {pagination.totalItems} tasks
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-transparent hover:border-border-strong hover:bg-bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-accent-primary text-white font-medium shadow-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-secondary text-text-secondary font-medium transition-colors">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-secondary text-text-secondary font-medium transition-colors">3</button>
            <span className="px-1 text-text-muted">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-secondary text-text-secondary font-medium transition-colors">{pagination.totalPages}</button>
            <button
              onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-transparent hover:border-border-strong hover:bg-bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
