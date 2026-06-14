const fs = require('fs');
const path = require('path');

const featuresDir = path.join(process.cwd(), 'src/features');
const features = fs.readdirSync(featuresDir).filter(f => fs.statSync(path.join(featuresDir, f)).isDirectory());

features.forEach(feature => {
  const featureDir = path.join(featuresDir, feature);
  const subDirs = ['components', 'hooks', 'api', 'schemas', 'types', 'utils', 'pages'];
  
  subDirs.forEach(dir => {
    const dirPath = path.join(featureDir, dir);
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.ts') || f.endsWith('.tsx'));
      let indexContent = files.filter(f => f !== 'index.ts').map(f => `export * from './${f.replace(/\.tsx?$/, '')}';`).join('\n');
      if (!indexContent) indexContent = 'export {};\n';
      fs.writeFileSync(path.join(dirPath, 'index.ts'), indexContent);
    }
  });
});

console.log('Fixed all feature exports.');
