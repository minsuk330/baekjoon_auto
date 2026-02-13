import { mkdir, writeFile, access } from 'fs/promises';
import { join, resolve } from 'path';
import inquirer from 'inquirer';
import { fetchProblem } from '../api/solvedac.js';
import { generateReadme } from '../generators/readme.js';
import { getTemplate, getExtension } from '../generators/template.js';
import { getTierName, getTierEmoji } from '../utils/tier.js';
import { CONFIG } from '../utils/config.js';

export async function initCommand(problemId) {
  const id = parseInt(problemId, 10);
  if (isNaN(id) || id <= 0) {
    console.error('올바른 문제 번호를 입력하세요.');
    process.exit(1);
  }

  console.log(`문제 #${id} 정보를 가져오는 중...`);

  let problem;
  try {
    problem = await fetchProblem(id);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }

  const tierName = getTierName(problem.level);
  const tierEmoji = getTierEmoji(problem.level);
  console.log(`\n${tierEmoji} ${problem.titleKo} (${tierName})\n`);

  // 태그 목록 추출
  const tags = problem.tags.map(tag => {
    const ko = tag.displayNames.find(d => d.language === 'ko');
    return ko ? ko.name : tag.displayNames[0]?.name || tag.key;
  });

  if (tags.length === 0) {
    tags.push('unclassified');
  }

  // 태그 선택
  let selectedTag;
  if (tags.length === 1) {
    selectedTag = tags[0];
    console.log(`분류: ${selectedTag}`);
  } else {
    const { tag } = await inquirer.prompt([
      {
        type: 'list',
        name: 'tag',
        message: '분류를 선택하세요:',
        choices: tags,
      },
    ]);
    selectedTag = tag;
  }

  // 언어 선택
  const languageChoices = Object.entries(CONFIG.languages).map(([key, val]) => ({
    name: val.name,
    value: key,
  }));

  const { language } = await inquirer.prompt([
    {
      type: 'list',
      name: 'language',
      message: '풀이 언어를 선택하세요:',
      choices: languageChoices,
    },
  ]);

  // 디렉토리 생성
  const tagDir = selectedTag.replace(/\s+/g, '_').toLowerCase();
  const problemDir = join(CONFIG.rootDir, tagDir, String(id));
  const absoluteDir = resolve(problemDir);

  // 중복 체크
  try {
    await access(absoluteDir);
    console.error(`이미 존재하는 디렉토리입니다: ${problemDir}`);
    process.exit(1);
  } catch {
    // 디렉토리가 없으면 정상
  }

  await mkdir(absoluteDir, { recursive: true });

  // README 생성
  const readme = generateReadme(problem);
  const readmePath = join(absoluteDir, 'README.md');
  await writeFile(readmePath, readme, 'utf-8');
  console.log(`생성됨: ${join(problemDir, 'README.md')}`);

  // 템플릿 파일 생성
  const ext = getExtension(language);
  const template = getTemplate(language);
  const solvePath = join(absoluteDir, `solve1.${ext}`);
  await writeFile(solvePath, template, 'utf-8');
  console.log(`생성됨: ${join(problemDir, `solve1.${ext}`)}`);

  console.log(`\n문제 #${id} 초기화 완료!`);
}
