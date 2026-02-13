import { CONFIG } from '../utils/config.js';

export async function fetchProblem(problemId) {
  const url = `${CONFIG.solvedacApi}/problem/show?problemId=${problemId}`;

  const res = await fetch(url);

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`문제 #${problemId}를 찾을 수 없습니다.`);
    }
    throw new Error(`API 요청 실패: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
