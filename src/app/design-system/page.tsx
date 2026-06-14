"use client";

import React from "react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { AlertCircle, CheckCircle2, Clock, PlayCircle } from "lucide-react";

export default function DesignSystemPage() {
  return (
    <div className="app-shell">
      {/* Sidebar Layout Base */}
      <aside className="sidebar-layout p-6 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-md bg-accent-primary flex items-center justify-center text-white font-bold">O</div>
            <span className="font-bold text-lg text-text-primary">Orbit OS</span>
          </div>
          <nav className="space-y-1">
            <div className="px-3 py-2 text-sm font-medium text-text-primary bg-bg-secondary rounded-md">Design System</div>
            <div className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary cursor-pointer">Components</div>
            <div className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary cursor-pointer">Typography</div>
            <div className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary cursor-pointer">Colors</div>
          </nav>
        </div>
      </aside>

      {/* Page Layout */}
      <main className="page-layout">
        <div className="content-layout">
          
          <header className="flex items-center justify-between border-b border-border-default pb-6">
            <div>
              <h1 className="text-display">Design System</h1>
              <p className="text-body mt-2">The core foundation and components for Orbit Work OS.</p>
            </div>
            <ThemeSwitcher />
          </header>

          <section className="space-y-4">
            <h2 className="text-section-title border-b border-border-default pb-2">1. Typography</h2>
            <div className="surface-elevated p-6 space-y-6">
              <div>
                <span className="text-caption">.text-display</span>
                <div className="text-display mt-1">Orbit Work OS</div>
              </div>
              <div>
                <span className="text-caption">.text-page-title</span>
                <div className="text-page-title mt-1">Dashboard Overview</div>
              </div>
              <div>
                <span className="text-caption">.text-section-title</span>
                <div className="text-section-title mt-1">Recent Projects</div>
              </div>
              <div>
                <span className="text-caption">.text-card-title</span>
                <div className="text-card-title mt-1">Q3 Revenue Targets</div>
              </div>
              <div>
                <span className="text-caption">.text-body</span>
                <div className="text-body mt-1">Orbit is a minimal, dense, and functional operating system designed for modern enterprises. It heavily focuses on keyboard navigation and calm aesthetics.</div>
              </div>
              <div>
                <span className="text-caption">.text-small</span>
                <div className="text-small mt-1">Last edited by Jane Doe just now.</div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-section-title border-b border-border-default pb-2">2. Colors & Surfaces</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card p-4 flex flex-col gap-2">
                <div className="h-16 rounded-md bg-bg-primary border border-border-default"></div>
                <div className="text-small font-mono">bg-primary</div>
              </div>
              <div className="card p-4 flex flex-col gap-2">
                <div className="h-16 rounded-md bg-bg-secondary border border-border-default"></div>
                <div className="text-small font-mono">bg-secondary</div>
              </div>
              <div className="card p-4 flex flex-col gap-2">
                <div className="h-16 rounded-md bg-bg-tertiary border border-border-default"></div>
                <div className="text-small font-mono">bg-tertiary</div>
              </div>
              <div className="card p-4 flex flex-col gap-2">
                <div className="h-16 rounded-md bg-accent-primary"></div>
                <div className="text-small font-mono">accent-primary</div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="card">
                <div className="card-header">
                  <h3 className="text-card-title">.card (.surface-elevated)</h3>
                </div>
                <div className="card-body">
                  <p className="text-body">This is standard card content sitting on the primary background color. Notice the subtle borders and lack of heavy shadows.</p>
                </div>
                <div className="card-footer">
                  <button className="btn btn-secondary">Cancel</button>
                  <button className="btn btn-primary">Save Changes</button>
                </div>
              </div>

              <div className="surface-elevated p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-card-title mb-2">Interactive Surface</h3>
                  <p className="text-body text-text-secondary">Hover over the items below to see interactive surface transitions.</p>
                </div>
                <div className="mt-4 border border-border-default rounded-md overflow-hidden">
                  <div className="p-3 surface-interactive border-b border-border-default text-sm">Task 1: Design System</div>
                  <div className="p-3 surface-selected border-b border-border-default text-sm font-medium">Task 2: API Integration (Selected)</div>
                  <div className="p-3 surface-interactive text-sm">Task 3: Unit Tests</div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-section-title border-b border-border-default pb-2">3. Buttons</h2>
            <div className="surface-elevated p-6 flex flex-wrap gap-4 items-center">
              <button className="btn btn-primary">Primary Action</button>
              <button className="btn btn-secondary">Secondary Action</button>
              <button className="btn btn-ghost">Ghost Action</button>
              <button className="btn btn-danger">Danger Action</button>
              <button className="btn btn-success">Success Action</button>
              <button className="btn btn-primary" disabled>Disabled</button>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-section-title border-b border-border-default pb-2">4. Forms & Inputs</h2>
            <div className="card p-6 max-w-xl space-y-4">
              <div>
                <label className="text-small mb-1 block">Project Name</label>
                <input type="text" className="input" placeholder="e.g. Q4 Marketing Campaign" />
              </div>
              <div>
                <label className="text-small mb-1 block">Department</label>
                <select className="select">
                  <option>Engineering</option>
                  <option>Design</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div>
                <label className="text-small mb-1 block">Description</label>
                <textarea className="textarea" placeholder="Provide a brief summary..."></textarea>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-section-title border-b border-border-default pb-2">5. Badges & Priority</h2>
            <div className="surface-elevated p-6 space-y-6">
              <div className="flex flex-wrap gap-3">
                <span className="badge badge-todo">Todo</span>
                <span className="badge badge-progress">In Progress</span>
                <span className="badge badge-review">In Review</span>
                <span className="badge badge-completed">Completed</span>
                <span className="badge badge-blocked">Blocked</span>
                <span className="badge badge-info">Information</span>
              </div>
              
              <div className="flex flex-wrap gap-6 pt-4 border-t border-border-default">
                <div className="priority-critical"><AlertCircle className="w-4 h-4" /> Critical Priority</div>
                <div className="priority-high"><AlertCircle className="w-4 h-4" /> High Priority</div>
                <div className="priority-medium"><Clock className="w-4 h-4" /> Medium Priority</div>
                <div className="priority-low"><CheckCircle2 className="w-4 h-4" /> Low Priority</div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-section-title border-b border-border-default pb-2">6. Dense Table Layout</h2>
            <div className="card">
              <table className="table">
                <thead>
                  <tr className="table-header">
                    <th>Identifier</th>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="table-row">
                    <td className="table-cell font-mono text-text-secondary">ORB-101</td>
                    <td className="table-cell font-medium">Implement Design Tokens</td>
                    <td className="table-cell"><span className="badge badge-completed">Completed</span></td>
                    <td className="table-cell"><div className="priority-high"><AlertCircle className="w-4 h-4" /> High</div></td>
                  </tr>
                  <tr className="table-row">
                    <td className="table-cell font-mono text-text-secondary">ORB-102</td>
                    <td className="table-cell font-medium">Setup Database Schema</td>
                    <td className="table-cell"><span className="badge badge-progress">In Progress</span></td>
                    <td className="table-cell"><div className="priority-critical"><AlertCircle className="w-4 h-4" /> Critical</div></td>
                  </tr>
                  <tr className="table-row">
                    <td className="table-cell font-mono text-text-secondary">ORB-103</td>
                    <td className="table-cell font-medium">Write API Documentation</td>
                    <td className="table-cell"><span className="badge badge-todo">Todo</span></td>
                    <td className="table-cell"><div className="priority-low"><CheckCircle2 className="w-4 h-4" /> Low</div></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
