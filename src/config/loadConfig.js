import fs from 'fs';
import path from 'path';

export function loadConfig(configPath) {
  const absolutePath = path.resolve(process.cwd(), configPath);

  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Config file not found: ${absolutePath}`);
  }

  const raw = fs.readFileSync(absolutePath, 'utf-8');
  const config = JSON.parse(raw);

  return config;
}
