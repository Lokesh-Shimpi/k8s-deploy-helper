import { execa } from 'execa';

export async function applyKubernetes(config) {
  const namespace = config.namespace || 'default';

  console.log(`\n☸️  Deploying to Kubernetes namespace: ${namespace}`);

  // Ensure namespace exists (idempotent)
  await execa(
    'kubectl',
    ['create', 'namespace', namespace],
    { stdio: 'ignore' }
  ).catch(() => {
    // Namespace already exists — ignore
  });

  console.log('📦 Applying deployment.yaml');
  await execa(
    'kubectl',
    ['apply', '-f', 'deployment.yaml', '-n', namespace],
    { stdio: 'inherit' }
  );

  console.log('📦 Applying service.yaml');
  await execa(
    'kubectl',
    ['apply', '-f', 'service.yaml', '-n', namespace],
    { stdio: 'inherit' }
  );

  console.log('\n✅ Kubernetes resources applied successfully');
}
