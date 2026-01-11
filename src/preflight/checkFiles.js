import fs from 'fs';

export function checkRequiredFiles() {
  const dockerfileExists =
    fs.existsSync('Dockerfile') ||
    fs.existsSync('Dockerfile.backend');

  const configExists = fs.existsSync('k8s.config.json');

  const missing = [];

  if (!dockerfileExists) {
    missing.push('Dockerfile or Dockerfile.backend');
  }

  if (!configExists) {
    missing.push('k8s.config.json');
  }

  if (missing.length > 0) {
    console.error('\n❌ Missing required files:');
    missing.forEach(file => console.error(` - ${file}`));
    console.error('\n👉 Run: k8s-deploy init\n');
    process.exit(1);
  }
}
