import { execa } from 'execa';

export async function checkEnvironment() {
  // 1. Check Docker availability
  try {
    await execa('docker', ['info'], { stdio: 'ignore' });
  } catch {
    throw new Error(
      'Docker is not running.\n' +
      '👉 Please start Docker Desktop and try again.'
    );
  }

  // 2. Check kubectl availability
  try {
    await execa('kubectl', ['version', '--client'], { stdio: 'ignore' });
  } catch {
    throw new Error(
      'kubectl is not available.\n' +
      '👉 Enable Kubernetes in Docker Desktop or install kubectl.'
    );
  }

  // 3. Check Kubernetes cluster connectivity
  try {
    await execa('kubectl', ['cluster-info'], { stdio: 'ignore' });
  } catch {
    throw new Error(
      'Kubernetes cluster is not reachable.\n' +
      '👉 Enable Kubernetes in Docker Desktop and wait until it is ready.'
    );
  }
}
