# boj-cli

백준 온라인 저지(BOJ) 문제 풀이 자동화 CLI 도구

## 설치

```bash
cd boj
npm install
npm link
```

## 사용법

### 문제 초기화

```bash
boj init <문제번호>
```

- solved.ac API로 문제 정보(티어, 태그, 통계) 자동 조회
- 알고리즘 태그 선택 → 풀이 언어 선택
- `baekjoon/{태그}/{문제번호}/` 디렉토리 생성
- README.md + 템플릿 파일 자동 생성

```bash
$ boj init 1000
문제 #1000 정보를 가져오는 중...
🟤 A+B (Bronze V)

? 분류를 선택하세요: 수학
? 풀이 언어를 선택하세요: Java

생성됨: baekjoon/수학/1000/README.md
생성됨: baekjoon/수학/1000/solve1.java
```

### 파일 감시 (자동 git)

```bash
boj watch
```

- `baekjoon/` 폴더의 파일 변경을 실시간 감시
- 저장 시 자동으로 git add → commit → push
- 2초 디바운스로 연속 저장 처리

## 생성되는 구조

```
baekjoon/
├── dp/
│   └── 1463/
│       ├── solve1.py
│       └── README.md
├── 수학/
│   └── 1000/
│       ├── solve1.java
│       └── README.md
└── 그래프/
    └── ...
```

## 지원 언어

| 언어 | 파일 | 템플릿 |
|------|------|--------|
| Python | solve1.py | sys.stdin.readline |
| C++ | solve1.cpp | bits/stdc++.h, fast I/O |
| Java | solve1.java | BufferedReader |
| JavaScript | solve1.js | readline |

## 기술 스택

- Node.js (ESM)
- commander - CLI 프레임워크
- inquirer - 인터랙티브 프롬프트
- chokidar - 파일 감시
- solved.ac API - 문제 정보 조회
