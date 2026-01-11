import { loadConfig } from './config/loadConfig.js';
import { validateConfig } from './config/validateConfig.js';

import { checkRequiredFiles } from './preflight/checkFiles.js';
import { checkEnvironment } from './preflight/checkEnvironment.js';

import { buildAndPushImage } from './docker/buildPush.js';

import { generateDeployment } from './k8s/deployment.js';
import { generateService } from './k8s/service.js';
import { applyKubernetes } from './k8s/apply.js';

export async function runDeploy(options) {
  try {
    console.log('🔍 Checking required files...');
    checkRequiredFiles();

    console.log('🔍 Checking environment...');
    await checkEnvironment();

    const configPath = options.config || 'k8s.config.json';
    const isLocal = options.local === true;

    console.log('📄 Loading configuration...');
    const config = loadConfig(configPath);
    validateConfig(config);

    console.log(`🚀 Deploying application: ${config.appName}`);
    if (isLocal) {
      console.log('📦 Local mode enabled (image push will be skipped)');
    }

    const image = await buildAndPushImage(config, isLocal);

    console.log('🛠 Generating Kubernetes manifests...');
    generateDeployment(config, image, isLocal);
    generateService(config);

    console.log('☸️ Applying resources to Kubernetes...');
    await applyKubernetes(config);

    console.log('\n✅ Deployment completed successfully');
  } catch (err) {
    console.error('\n❌ Deployment failed');
    console.error(err.message || err);
    process.exit(1);
  }
}
