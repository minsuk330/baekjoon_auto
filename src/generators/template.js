const TEMPLATES = {
  python: `import sys
def input():
  return sys.stdin.readline().rstrip()

`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    return 0;
}
`,
  java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
  javascript: `const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const lines = [];
rl.on('line', (line) => lines.push(line));
rl.on('close', () => {

});
`,
};

export function getTemplate(language) {
  return TEMPLATES[language] || '';
}

export function getExtension(language) {
  const extMap = {
    python: 'py',
    cpp: 'cpp',
    java: 'java',
    javascript: 'js',
  };
  return extMap[language] || language;
}
