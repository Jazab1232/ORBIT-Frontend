const fs = require('fs');
const path = require('path');

const dirs = [
  'src/components/layouts',
  'src/components/shared',
  'src/hooks',
  'src/store',
  'src/providers',
  'src/lib',
  'src/types',
  'src/constants',
  'src/config'
];

dirs.forEach(dir => fs.mkdirSync(path.join(__dirname, dir), { recursive: true }));

const components = {
  'src/components/layouts/DashboardLayout.tsx': `export const DashboardLayout = ({ children }: { children: React.ReactNode }) => <div className="dashboard-layout">{children}</div>;\n`,
  'src/components/layouts/AuthLayout.tsx': `export const AuthLayout = ({ children }: { children: React.ReactNode }) => <div className="auth-layout">{children}</div>;\n`,
  'src/components/layouts/WorkspaceLayout.tsx': `export const WorkspaceLayout = ({ children }: { children: React.ReactNode }) => <div className="workspace-layout">{children}</div>;\n`,
  'src/components/shared/UserAvatar.tsx': `export const UserAvatar = () => <div>Avatar</div>;\n`,
  'src/components/shared/PageHeader.tsx': `export const PageHeader = () => <div>Page Header</div>;\n`,
  'src/components/shared/LoadingSpinner.tsx': `export const LoadingSpinner = () => <div>Loading...</div>;\n`,
  'src/components/shared/EmptyState.tsx': `export const EmptyState = () => <div>Empty</div>;\n`,
  'src/components/shared/ConfirmDialog.tsx': `export const ConfirmDialog = () => <div>Confirm</div>;\n`,
  
  'src/hooks/useDebounce.ts': `export const useDebounce = () => {};\n`,
  'src/hooks/useLocalStorage.ts': `export const useLocalStorage = () => {};\n`,
  'src/hooks/usePagination.ts': `export const usePagination = () => {};\n`,
  'src/hooks/useMediaQuery.ts': `export const useMediaQuery = () => {};\n`,

  'src/store/auth.store.ts': `import { create } from 'zustand';\nexport const useAuthStore = create(() => ({}));\n`,
  'src/store/user.store.ts': `import { create } from 'zustand';\nexport const useUserStore = create(() => ({}));\n`,
  'src/store/ui.store.ts': `import { create } from 'zustand';\nexport const useUIStore = create(() => ({}));\n`,
  'src/store/notification.store.ts': `import { create } from 'zustand';\nexport const useNotificationStore = create(() => ({}));\n`,

  'src/providers/QueryProvider.tsx': `import { QueryClientProvider, QueryClient } from '@tanstack/react-query';\nimport { useState } from 'react';\nexport const QueryProvider = ({ children }: { children: React.ReactNode }) => {\n  const [queryClient] = useState(() => new QueryClient());\n  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;\n};\n`,
  'src/providers/ThemeProvider.tsx': `export const ThemeProvider = ({ children }: { children: React.ReactNode }) => <>{children}</>;\n`,
  'src/providers/SocketProvider.tsx': `export const SocketProvider = ({ children }: { children: React.ReactNode }) => <>{children}</>;\n`,
  'src/providers/AuthProvider.tsx': `export const AuthProvider = ({ children }: { children: React.ReactNode }) => <>{children}</>;\n`,

  'src/lib/axios.ts': `import axios from 'axios';\nexport const api = axios.create({});\n`,
  'src/lib/query-client.ts': `import { QueryClient } from '@tanstack/react-query';\nexport const queryClient = new QueryClient();\n`,
  'src/lib/socket.ts': `export const socket = {};\n`,
  'src/lib/date.ts': `export const formatDate = () => {};\n`,
  'src/lib/storage.ts': `export const storage = {};\n`,

  'src/types/api.types.ts': `export type ApiResponse<T> = { data: T; message: string };\n`,
  'src/types/common.types.ts': `export type Id = string | number;\n`,

  'src/constants/routes.ts': `export const ROUTES = { HOME: '/' };\n`,
  'src/constants/query-keys.ts': `export const QUERY_KEYS = { USER: 'USER' };\n`,

  'src/config/app.config.ts': `export const APP_CONFIG = { name: 'SaaS App' };\n`
};

Object.entries(components).forEach(([file, content]) => {
  fs.writeFileSync(path.join(__dirname, file), content);
});

console.log('Global components and infrastructure created successfully.');
