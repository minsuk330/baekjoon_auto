import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export const CONFIG = {
  rootDir: 'baekjoon',
  languages: {
    python: { ext: 'py', name: 'Python' },
    cpp: { ext: 'cpp', name: 'C++' },
    java: { ext: 'java', name: 'Java' },
    javascript: { ext: 'js', name: 'JavaScript' },
  },
  solvedacApi: 'https://solved.ac/api/v3',
  debounceMs: 2000,
};
