import yaml from 'js-yaml';
import fs from 'fs';

export function generateDeployment(config, image, isLocal = false) {
  const deployment = {
    apiVersion: 'apps/v1',
    kind: 'Deployment',
    metadata: {
      name: config.appName,
      namespace: config.namespace || 'default'
    },
    spec: {
      replicas: config.kubernetes.replicas || 1,
      selector: {
        matchLabels: {
          app: config.appName
        }
      },
      template: {
        metadata: {
          labels: {
            app: config.appName
          }
        },
        spec: {
          containers: [
            {
              name: config.appName,
              image,
              imagePullPolicy: isLocal ? 'IfNotPresent' : 'Always',
              ports: [
                {
                  containerPort: config.kubernetes.containerPort
                }
              ],
              env: Object.entries(config.env || {}).map(
                ([key, value]) => ({
                  name: key,
                  value: String(value)
                })
              ),
              resources: config.resources || undefined
            }
          ]
        }
      }
    }
  };

  const yamlContent = yaml.dump(deployment, { noRefs: true });
  fs.writeFileSync('deployment.yaml', yamlContent);

  console.log('📄 deployment.yaml generated');
}
