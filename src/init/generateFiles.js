import fs from 'fs';

export function generateDockerfiles({ frontendDir, backendDir }) {
  // Backend Dockerfile
  if (backendDir && !fs.existsSync('Dockerfile.backend')) {
    const backendDockerfile = `
FROM node:18-alpine

WORKDIR /app

COPY ${backendDir}/package*.json ./

COPY ${backendDir} .

EXPOSE 5000
CMD ["npm", "start"]
`.trim();

    fs.writeFileSync('Dockerfile.backend', backendDockerfile);
    console.log(`✅ Backend Dockerfile created (Dockerfile.backend) using /${backendDir}`);
  } else if (backendDir) {
    console.log('ℹ️ Backend Dockerfile already exists. Skipping.');
  }

  // Frontend Dockerfile
  if (frontendDir && !fs.existsSync('Dockerfile.frontend')) {
    const frontendDockerfile = `
FROM node:18-alpine AS build

WORKDIR /app

COPY ${frontendDir}/package*.json ./
RUN npm install

COPY ${frontendDir} .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
`.trim();

    fs.writeFileSync('Dockerfile.frontend', frontendDockerfile);
    console.log(`✅ Frontend Dockerfile created (Dockerfile.frontend) using /${frontendDir}`);
  } else if (frontendDir) {
    console.log('ℹ️ Frontend Dockerfile already exists. Skipping.');
  }
}

export function generateK8sConfig({ backendDir }) {
  if (fs.existsSync('k8s.config.json')) {
    console.log('ℹ️ k8s.config.json already exists. Skipping.');
    return;
  }

  const config = {
    appName: 'my-app',
    namespace: 'default',
    docker: {
      image: 'your-docker-username/my-app-backend',
      tag: 'latest',
      context: '.',
      dockerfile: 'Dockerfile.backend'
    },
    kubernetes: {
      replicas: 1,
      containerPort: 5000,
      servicePort: 80,
      serviceType: 'ClusterIP'
    },
    env: {
      NODE_ENV: 'production'
    }
  };

  fs.writeFileSync(
    'k8s.config.json',
    JSON.stringify(config, null, 2)
  );

  console.log('✅ k8s.config.json created');
}
