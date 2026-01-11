import { execa } from 'execa';
import fs from 'fs';

export async function buildAndPushImage(config, isLocal) {
  const { image, tag, context, dockerfile } = config.docker;
  const fullImageName = `${image}:${tag}`;
  const dockerfilePath = dockerfile || 'Dockerfile';

  if (!fs.existsSync(dockerfilePath)) {
    throw new Error(`Dockerfile not found at ${dockerfilePath}`);
  }

  console.log(`🐳 Building Docker image: ${fullImageName}`);

  await execa(
    'docker',
    ['build', '-t', fullImageName, '-f', dockerfilePath, context || '.'],
    { stdio: 'inherit' }
  );

  if (isLocal) {
    console.log('📦 Local mode enabled — skipping image push');
    return fullImageName;
  }

  console.log(`📤 Pushing Docker image: ${fullImageName}`);
  await execa('docker', ['push', fullImageName], { stdio: 'inherit' });

  return fullImageName;
}
