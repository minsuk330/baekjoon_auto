import { getTierName, getTierEmoji } from '../utils/tier.js';

export function generateReadme(problem) {
  const tierName = getTierName(problem.level);
  const tierEmoji = getTierEmoji(problem.level);

  const tags = problem.tags
    .map(tag => {
      const ko = tag.displayNames.find(d => d.language === 'ko');
      return ko ? ko.name : tag.displayNames[0]?.name || tag.key;
    })
    .join(', ');

  return `# ${problem.problemId} - ${problem.titleKo}

| 항목 | 내용 |
|------|------|
| 티어 | ${tierEmoji} ${tierName} |
| 분류 | ${tags} |
| 맞은 사람 | ${problem.acceptedUserCount.toLocaleString()}명 |
| 평균 시도 | ${problem.averageTries.toFixed(1)}회 |

## 문제 링크
https://www.acmicpc.net/problem/${problem.problemId}

## 주요 개념

> 이 문제에서 사용되는 핵심 개념/알고리즘을 정리하세요.
> 예: 다이나믹 프로그래밍, BFS, 이분 탐색 등

## 풀이 설명

> 풀이 접근 방식과 아이디어를 설명하세요.

## 시간복잡도

> 풀이의 시간복잡도를 분석하세요.
> 예: O(N log N) - 정렬 후 이분 탐색

## 복습 체크
- [ ] 1차 풀이
- [ ] 복습 1회차
- [ ] 복습 2회차
`;
}
