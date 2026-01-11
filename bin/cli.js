#!/usr/bin/env node
import { Command } from 'commander';
import { runDeploy } from '../src/index.js';
import { initProject } from '../src/init/initProject.js';

const program = new Command();

program
  .name('k8s-deploy')
  .description('Build and deploy apps to Kubernetes')
  .version('1.6.2');

program
  .command('init')
  .description('Initialize Dockerfile and k8s.config.json')
  .action(initProject);

program
  .command('deploy')
  .description('Build and deploy app to Kubernetes')
  .option('-c, --config <path>', 'Config file path', 'k8s.config.json')
  .option('--local', 'Deploy using local Docker image (skip push)')
  .action(runDeploy);

program.parse(process.argv);
