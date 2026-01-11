import yaml from 'js-yaml';
import fs from 'fs';

export function generateService(config) {
  const service = {
    apiVersion: 'v1',
    kind: 'Service',
    metadata: {
      name: config.appName,
      namespace: config.namespace || 'default'
    },
    spec: {
      type: config.kubernetes.serviceType,
      selector: {
        app: config.appName
      },
      ports: [
        {
          port: config.kubernetes.servicePort,
          targetPort: config.kubernetes.containerPort
        }
      ]
    }
  };

  const yamlContent = yaml.dump(service);
  fs.writeFileSync('service.yaml', yamlContent);

  return 'service.yaml';
}
