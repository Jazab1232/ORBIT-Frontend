const fs = require('fs');
const path = require('path');

const features = ['auth', 'workspace', 'team', 'task', 'chat', 'meeting', 'notification', 'dashboard', 'settings', 'user'];
const subDirs = ['components', 'hooks', 'api', 'schemas', 'types', 'utils', 'pages'];

features.forEach(feature => {
  const featureDir = path.join(__dirname, 'src', 'features', feature);
  subDirs.forEach(subDir => {
    fs.mkdirSync(path.join(featureDir, subDir), { recursive: true });
  });
  fs.writeFileSync(path.join(featureDir, 'index.ts'), `export * from './components';\nexport * from './hooks';\nexport * from './api';\nexport * from './schemas';\nexport * from './types';\nexport * from './utils';\nexport * from './pages';\n`);
  
  if (feature === 'task') {
    const taskComponents = [
      'TaskCard.tsx', 'TaskForm.tsx', 'TaskDetails.tsx', 'TaskKanbanCard.tsx', 
      'TaskKanbanColumn.tsx', 'TaskListTable.tsx', 'TaskComments.tsx', 
      'TaskAttachments.tsx', 'TaskActivityTimeline.tsx'
    ];
    taskComponents.forEach(comp => fs.writeFileSync(path.join(featureDir, 'components', comp), `export const ${comp.replace('.tsx', '')} = () => <div>${comp.replace('.tsx', '')}</div>;\n`));
    
    const taskHooks = ['useTask.ts', 'useTasks.ts', 'useCreateTask.ts', 'useUpdateTask.ts', 'useDeleteTask.ts'];
    taskHooks.forEach(hook => fs.writeFileSync(path.join(featureDir, 'hooks', hook), `export const ${hook.replace('.ts', '')} = () => {};\n`));

    const taskApi = ['get-tasks.api.ts', 'get-task.api.ts', 'create-task.api.ts', 'update-task.api.ts', 'delete-task.api.ts'];
    taskApi.forEach(api => fs.writeFileSync(path.join(featureDir, 'api', api), `// API for ${api}\n`));
    
    const taskSchemas = ['create-task.schema.ts', 'update-task.schema.ts'];
    taskSchemas.forEach(schema => fs.writeFileSync(path.join(featureDir, 'schemas', schema), `export const ${schema.replace('.ts', '').replace(/-/g, '')} = {};\n`));

    fs.writeFileSync(path.join(featureDir, 'types', 'task.types.ts'), `export interface Task {}\n`);

    const taskPages = ['TaskListPage.tsx', 'TaskBoardPage.tsx', 'TaskDetailsPage.tsx'];
    taskPages.forEach(page => fs.writeFileSync(path.join(featureDir, 'pages', page), `export const ${page.replace('.tsx', '')} = () => <div>${page.replace('.tsx', '')}</div>;\n`));
  } else {
    subDirs.forEach(subDir => {
      fs.writeFileSync(path.join(featureDir, subDir, 'index.ts'), `// exports for ${subDir}\nexport {};\n`);
    });
  }
});

console.log('Features created successfully.');
