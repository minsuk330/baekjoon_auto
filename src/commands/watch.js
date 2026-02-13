import chokidar from 'chokidar';
import { resolve, relative, dirname, basename } from 'path';
import { readFile } from 'fs/promises';
import { gitAddCommitPush, isGitRepo } from '../git/auto.js';
import { CONFIG } from '../utils/config.js';

export async function watchCommand() {
  const cwd = process.cwd();
  const watchDir = resolve(CONFIG.rootDir);

  if (!isGitRepo(cwd)) {
    console.error('현재 디렉토리가 git 저장소가 아닙니다. `git init`을 먼저 실행하세요.');
    process.exit(1);
  }

  console.log(`${watchDir} 감시 중...\n`);
  console.log('파일을 저장하면 자동으로 commit + push 됩니다.');
  console.log('종료: Ctrl+C\n');

  const debounceTimers = new Map();

  const watcher = chokidar.watch(watchDir, {
    ignored: /(^|[\/\\])\../, // dotfiles 무시
    persistent: true,
    ignoreInitial: true,
  });

  watcher.on('change', (filePath) => {
    const relPath = relative(cwd, filePath);

    // 디바운스: 같은 파일에 대해 2초 내 재저장 시 이전 타이머 취소
    if (debounceTimers.has(filePath)) {
      clearTimeout(debounceTimers.get(filePath));
    }

    debounceTimers.set(filePath, setTimeout(() => {
      debounceTimers.delete(filePath);
      handleChange(relPath, cwd);
    }, CONFIG.debounceMs));
  });

  watcher.on('add', (filePath) => {
    const relPath = relative(cwd, filePath);
    console.log(`[${timestamp()}] 새 파일: ${relPath}`);
  });
}

function handleChange(relPath, cwd) {
  const now = timestamp();
  console.log(`[${now}] 변경 감지: ${relPath}`);

  // 경로에서 문제 번호 추출: baekjoon/{tag}/{problemId}/...
  const parts = relPath.split('/');
  let problemId = 'unknown';
  if (parts.length >= 3) {
    problemId = parts[2];
  }

  const fileName = basename(relPath);
  const isReadme = fileName === 'README.md';
  const prefix = isReadme ? 'docs' : 'solve';
  const message = `${prefix}: ${problemId} ${fileName}`;

  const result = gitAddCommitPush(relPath, message, cwd);

  if (result.success) {
    console.log(`[${timestamp()}] committed: "${message}"`);
    console.log(`[${timestamp()}] pushed to origin/${result.branch}\n`);
  } else {
    console.error(`[${timestamp()}] git 오류: ${result.error}\n`);
  }
}

function timestamp() {
  return new Date().toLocaleTimeString('ko-KR', { hour12: false });
}
