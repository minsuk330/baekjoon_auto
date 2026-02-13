#!/usr/bin/env node

import { program } from 'commander';
import { initCommand } from '../src/commands/init.js';
import { watchCommand } from '../src/commands/watch.js';

program
  .name('boj')
  .description('백준 온라인 저지 문제 풀이 자동화 CLI')
  .version('1.0.0');

program
  .command('init <problemId>')
  .description('문제 디렉토리 및 파일 초기화')
  .action(initCommand);

program
  .command('watch')
  .description('파일 변경 감시 + 자동 git commit/push')
  .action(watchCommand);

program.parse();
