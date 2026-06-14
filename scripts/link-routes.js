const fs = require('fs');
const path = require('path');

const routes = {
  'dashboard': 'DashboardPage',
  'tasks': 'TaskListPage',
  'teams': 'TeamListPage',
  'workspaces': 'WorkspacePage',
  'chat': 'ChatPage',
  'meetings': 'MeetingPage',
  'notifications': 'NotificationPage',
  'settings': 'SettingsPage'
};

const appDir = path.join(process.cwd(), 'src/app/(dashboard)');

Object.entries(routes).forEach(([route, page]) => {
  const file = path.join(appDir, route, 'page.tsx');
  const feature = route === 'tasks' ? 'task' 
               : route === 'teams' ? 'team' 
               : route === 'workspaces' ? 'workspace' 
               : route === 'meetings' ? 'meeting' 
               : route === 'notifications' ? 'notification' 
               : route;
               
  fs.writeFileSync(file, `import { ${page} } from '@/features/${feature}';\n\nexport default function Page() {\n  return <${page} />;\n}\n`);
});

console.log('App routes linked to features.');
