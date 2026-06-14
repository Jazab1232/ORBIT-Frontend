const fs = require('fs');
const path = require('path');

const taskDir = path.join(__dirname, 'src/features/task');
const subDirs = ['components', 'hooks', 'api', 'schemas', 'types', 'utils', 'pages'];

subDirs.forEach(dir => {
  const dirPath = path.join(taskDir, dir);
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.ts') || f.endsWith('.tsx'));
    let indexContent = files.filter(f => f !== 'index.ts').map(f => `export * from './${f.replace(/\.tsx?$/, '')}';`).join('\n');
    if (!indexContent) indexContent = 'export {};\n';
    fs.writeFileSync(path.join(dirPath, 'index.ts'), indexContent);
  }
});

console.log('Fixed task barrel exports.');
