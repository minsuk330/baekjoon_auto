import { execSync } from 'child_process';
import { resolve } from 'path';

function run(cmd, cwd) {
  try {
    return execSync(cmd, { cwd, stdio: 'pipe', encoding: 'utf-8' }).trim();
  } catch (e) {
    throw new Error(`git 명령 실패: ${cmd}\n${e.stderr || e.message}`);
  }
}

export function gitAddCommitPush(filePath, message, cwd) {
  try {
    run(`git add "${filePath}"`, cwd);
    run(`git commit -m "${message}"`, cwd);

    const branch = run('git branch --show-current', cwd) || 'main';
    run(`git push origin ${branch}`, cwd);

    return { success: true, branch };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

export function isGitRepo(cwd) {
  try {
    run('git rev-parse --is-inside-work-tree', cwd);
    return true;
  } catch {
    return false;
  }
}
