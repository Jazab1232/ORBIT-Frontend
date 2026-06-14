const fs = require('fs');
const path = require('path');

const routes = [
  'src/app/(auth)/login/page.tsx',
  'src/app/(auth)/register/page.tsx',
  'src/app/(auth)/forgot-password/page.tsx',
  'src/app/(dashboard)/dashboard/page.tsx',
  'src/app/(dashboard)/workspaces/page.tsx',
  'src/app/(dashboard)/teams/page.tsx',
  'src/app/(dashboard)/tasks/page.tsx',
  'src/app/(dashboard)/tasks/board/page.tsx',
  'src/app/(dashboard)/chat/page.tsx',
  'src/app/(dashboard)/meetings/page.tsx',
  'src/app/(dashboard)/notifications/page.tsx',
  'src/app/(dashboard)/settings/page.tsx'
];

routes.forEach(route => {
  const fullPath = path.join(__dirname, route);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const featureName = path.basename(path.dirname(fullPath));
  
  // Example implementation, we will replace with actual feature pages later or just leave basic
  fs.writeFileSync(fullPath, `export default function ${featureName.charAt(0).toUpperCase() + featureName.slice(1).replace('-', '')}Page() { return <div>${featureName} page</div>; }\n`);
});

// App level files
fs.writeFileSync(path.join(__dirname, 'src/app/error.tsx'), `'use client';\n\nexport default function GlobalError() { return <div>Something went wrong!</div>; }\n`);
fs.writeFileSync(path.join(__dirname, 'src/app/loading.tsx'), `export default function GlobalLoading() { return <div>Loading...</div>; }\n`);
fs.writeFileSync(path.join(__dirname, 'src/app/page.tsx'), `import { redirect } from 'next/navigation';\n\nexport default function RootPage() {\n  redirect('/dashboard');\n}\n`);

// Layouts
fs.writeFileSync(path.join(__dirname, 'src/app/(auth)/layout.tsx'), `export default function AuthLayout({ children }: { children: React.ReactNode }) {\n  return <div className="min-h-screen flex items-center justify-center bg-gray-50">{children}</div>;\n}\n`);
fs.writeFileSync(path.join(__dirname, 'src/app/(dashboard)/layout.tsx'), `import { DashboardLayout } from '@/components/layouts/DashboardLayout';\n\nexport default function AppDashboardLayout({ children }: { children: React.ReactNode }) {\n  return <DashboardLayout>{children}</DashboardLayout>;\n}\n`);

console.log('App routes created successfully.');
