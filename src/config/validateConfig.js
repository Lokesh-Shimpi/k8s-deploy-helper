export function validateConfig(config) {
  if (!config.appName) {
    throw new Error('appName is required in config');
  }

  if (!config.docker?.image) {
    throw new Error('docker.image is required');
  }

  if (!config.kubernetes?.containerPort) {
    throw new Error('kubernetes.containerPort is required');
  }
}
