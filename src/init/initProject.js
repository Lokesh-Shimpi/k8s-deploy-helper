import fs from 'fs';
import { generateDockerfiles, generateK8sConfig } from './generateFiles.js';

export function initProject() {
  console.log('\n🔧 Initializing project for Kubernetes deployment...\n');

  const frontendDir = detectFrontendDir();
  const backendDir = detectBackendDir();

  if (!frontendDir && !backendDir) {
    console.error('❌ No frontend or backend directory detected.');
    console.error('👉 Supported names: frontend, client, backend, server');
    console.error('👉 Run this command from the project root.');
    process.exit(1);
  }

  generateDockerfiles({ frontendDir, backendDir });
  generateK8sConfig({ backendDir });

  console.log('\n✅ Initialization completed successfully.');
  console.log('👉 Review generated files before deploying.\n');
}

function detectFrontendDir() {
  if (fs.existsSync('frontend')) return 'frontend';
  if (fs.existsSync('client')) return 'client';
  return null;
}

function detectBackendDir() {
  if (fs.existsSync('backend')) return 'backend';
  if (fs.existsSync('server')) return 'server';
  return null;
}
