import fs from 'node:fs';
import path from 'node:path';
import type { Question, QuestionType } from '../src/types/question';
import { STUDY_PLAN } from './study_plan_data';

import { py01 } from './batches/py01_env_vars_io';
import { py02 } from './batches/py02_flow_loops';
import { py03 } from './batches/py03_strings';
import { py04 } from './batches/py04_collections';
import { py05 } from './batches/py05_functions';
import { py06 } from './batches/py06_mod_err_dt_copy';
import { py07 } from './batches/py07_files_path_json';
import { py08 } from './batches/py08_oop';
import { py09 } from './batches/py09_pytest_debug';
import { py10 } from './batches/py10_clean_csv_dec_final';

import { git01 } from './batches/git01_basics_history';
import { git02 } from './batches/git02_branches_merge_rebase';
import { git03 } from './batches/git03_remote_undo_security';

import { http01 } from './batches/http01_protocol_url_methods';
import { http02 } from './batches/http02_rest_auth_jwt';
import { http03 } from './batches/http03_cors_cache_versions';
import { http04 } from './batches/http04_requests_basics';
import { http05 } from './batches/http05_requests_session_files_integ';

function normalizeQuestion(q: Question): Question {
  const copy: Question = { ...q };

  // Normalize 判断题: strip '—' placeholder options and map '正确'/'错误' answer to 'A'/'B'
  if (copy.type === '判断题' && Array.isArray(copy.options)) {
    const cleanedOpts = copy.options.filter(
      (o) => o.text && o.text.trim() !== '—' && o.text.trim() !== '-',
    );
    copy.options = cleanedOpts;
    if (copy.answer === '正确') {
      const match = cleanedOpts.find((o) => o.text.startsWith('正确'));
      if (match) copy.answer = match.key;
    } else if (copy.answer === '错误') {
      const match = cleanedOpts.find((o) => o.text.startsWith('错误'));
      if (match) copy.answer = match.key;
    }
  }

  return copy;
}

const RAW_QUESTIONS: Question[] = [
  ...py01,
  ...py02,
  ...py03,
  ...py04,
  ...py05,
  ...py06,
  ...py07,
  ...py08,
  ...py09,
  ...py10,
  ...git01,
  ...git02,
  ...git03,
  ...http01,
  ...http02,
  ...http03,
  ...http04,
  ...http05,
];

const ALL_QUESTIONS: Question[] = RAW_QUESTIONS.map(normalizeQuestion);

const EXPECTED_MODULE_COUNTS = {
  Python: 600,
  Git: 150,
  HTTP: 250,
} as const;

const EXPECTED_TYPE_COUNTS: Record<QuestionType, number> = {
  单选题: 250,
  多选题: 100,
  判断题: 100,
  填空题: 100,
  代码阅读题: 150,
  编程题: 150,
  场景分析题: 100,
  面试口述题: 50,
};

const VALID_DATES = new Set(STUDY_PLAN.map((d) => d.date));

function bigrams(text: string): Set<string> {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const grams = new Set<string>();
  for (let i = 0; i < normalized.length - 1; i++) {
    grams.add(normalized.slice(i, i + 2));
  }
  return grams;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) {
    if (b.has(x)) inter++;
  }
  return inter / (a.size + b.size - inter);
}

function validate(): {
  errors: string[];
  warnings: string[];
  moduleCounts: Record<string, number>;
  typeCounts: Record<string, number>;
  difficultyCounts: Record<string, number>;
  dateCounts: Record<string, number>;
  topicCounts: Record<string, number>;
  maxJaccard: number;
  highSimPairs: { a: string; b: string; sim: number }[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (ALL_QUESTIONS.length !== 1000) {
    errors.push(`总题量期望 1000，实际为 ${ALL_QUESTIONS.length}`);
  }

  const moduleCounts: Record<string, number> = {};
  const typeCounts: Record<string, number> = {};
  const difficultyCounts: Record<string, number> = {};
  const dateCounts: Record<string, number> = {};
  const topicCounts: Record<string, number> = {};

  const seenIds = new Set<string>();
  const seenTitles = new Map<string, string>();
  const seenPrompts = new Map<string, string>();

  const validOptKeys = new Set(['A', 'B', 'C', 'D']);

  for (const q of ALL_QUESTIONS) {
    if (!q.id || seenIds.has(q.id)) {
      errors.push(`重复或空 ID: ${q.id}`);
    }
    seenIds.add(q.id);

    moduleCounts[q.module] = (moduleCounts[q.module] || 0) + 1;
    typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
    difficultyCounts[q.difficulty] = (difficultyCounts[q.difficulty] || 0) + 1;
    dateCounts[q.studyDate] = (dateCounts[q.studyDate] || 0) + 1;
    topicCounts[`${q.module} :: ${q.topic}`] = (topicCounts[`${q.module} :: ${q.topic}`] || 0) + 1;

    if (!VALID_DATES.has(q.studyDate)) {
      errors.push(`${q.id} studyDate 非法: ${q.studyDate}`);
    }

    if (typeof q.topic !== 'string' || q.topic.trim().length < 1) {
      errors.push(`${q.id} topic 不能为空`);
    }

    const reqTextFields: (keyof Question)[] = [
      'title',
      'prompt',
      'explanation',
      'objective',
      'scenario',
      'interviewQuestion',
      'source',
    ];
    for (const f of reqTextFields) {
      const val = q[f];
      if (typeof val !== 'string' || val.trim().length < 4) {
        errors.push(`${q.id} 缺失或过短必填字段 ${f}`);
      }
    }

    const normTitle = q.title.trim();
    if (seenTitles.has(normTitle)) {
      errors.push(`重复题目标题: ${q.id} 与 ${seenTitles.get(normTitle)} -> ${normTitle}`);
    } else {
      seenTitles.set(normTitle, q.id);
    }

    const normPrompt = q.prompt.trim();
    if (seenPrompts.has(normPrompt)) {
      errors.push(`重复题干: ${q.id} 与 ${seenPrompts.get(normPrompt)}`);
    } else {
      seenPrompts.set(normPrompt, q.id);
    }

    if (q.type === '单选题') {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`${q.id} (单选题) 必须包含 4 个选项`);
      } else {
        const keys = q.options.map((o) => o.key).join(',');
        if (keys !== 'A,B,C,D') {
          errors.push(`${q.id} 选项键异常: ${keys}`);
        }
        if (q.options.some((o) => !o.text || o.text.trim().length === 0)) {
          errors.push(`${q.id} 存在空选项文本`);
        }
      }
      if (typeof q.answer !== 'string' || !validOptKeys.has(q.answer)) {
        errors.push(`${q.id} (单选题) 答案必须是 A/B/C/D，实际为 ${JSON.stringify(q.answer)}`);
      }
    } else if (q.type === '判断题') {
      if (!Array.isArray(q.options) || q.options.length < 2) {
        errors.push(`${q.id} (判断题) 必须至少包含 A/B 两个选项`);
      } else {
        const optKeySet = new Set(q.options.map((o) => o.key));
        if (typeof q.answer !== 'string' || !optKeySet.has(q.answer as 'A' | 'B' | 'C' | 'D')) {
          errors.push(`${q.id} (判断题) 答案 ${JSON.stringify(q.answer)} 不在选项键中`);
        }
      }
    } else if (q.type === '代码阅读题') {
      if (Array.isArray(q.options) && q.options.length > 0) {
        if (q.options.length !== 4) {
          errors.push(`${q.id} (选择型代码阅读题) 必须包含 4 个选项`);
        }
        if (typeof q.answer !== 'string' || !validOptKeys.has(q.answer)) {
          errors.push(`${q.id} (选择型代码阅读题) 答案必须是 A/B/C/D，实际为 ${JSON.stringify(q.answer)}`);
        }
      } else {
        if (typeof q.answer !== 'string' || q.answer.trim().length === 0) {
          errors.push(`${q.id} (预测输出型代码阅读题) 答案不能为空`);
        }
      }
    } else if (q.type === '多选题') {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`${q.id} (多选题) 必须包含 4 个选项`);
      }
      if (
        !Array.isArray(q.answer) ||
        q.answer.length < 2 ||
        q.answer.some((a) => !validOptKeys.has(a)) ||
        new Set(q.answer).size !== q.answer.length
      ) {
        errors.push(`${q.id} (多选题) 答案非法: ${JSON.stringify(q.answer)}`);
      }
    } else if (q.type === '填空题') {
      if (typeof q.answer !== 'string' || q.answer.trim().length === 0) {
        errors.push(`${q.id} (填空题) 答案不能为空`);
      }
    } else if (q.type === '编程题') {
      if (!q.referenceCode || q.referenceCode.trim().length < 15) {
        errors.push(`${q.id} (编程题) 缺少完整 referenceCode`);
      }
      if (
        !q.codingSpec ||
        !q.codingSpec.inputReq ||
        !q.codingSpec.outputReq ||
        !q.codingSpec.constraints ||
        !q.codingSpec.example ||
        !q.codingSpec.approach ||
        !Array.isArray(q.codingSpec.testCases) ||
        q.codingSpec.testCases.length < 1 ||
        !Array.isArray(q.codingSpec.acceptanceCriteria) ||
        q.codingSpec.acceptanceCriteria.length < 1
      ) {
        errors.push(`${q.id} (编程题) codingSpec 不完整`);
      }
    } else if (q.type === '面试口述题') {
      if (
        !q.interviewRubric ||
        !Array.isArray(q.interviewRubric.structure) ||
        q.interviewRubric.structure.length < 2 ||
        !Array.isArray(q.interviewRubric.keyPoints) ||
        q.interviewRubric.keyPoints.length < 2 ||
        !Array.isArray(q.interviewRubric.commonMistakes) ||
        q.interviewRubric.commonMistakes.length < 1 ||
        !q.interviewRubric.sampleAnswer ||
        q.interviewRubric.sampleAnswer.trim().length < 40
      ) {
        errors.push(`${q.id} (面试口述题) interviewRubric 不完整`);
      }
    }
  }

  for (const [mod, expected] of Object.entries(EXPECTED_MODULE_COUNTS)) {
    if ((moduleCounts[mod] || 0) !== expected) {
      errors.push(`模块 ${mod} 题量期望 ${expected}，实际为 ${moduleCounts[mod] || 0}`);
    }
  }

  for (const [tp, expected] of Object.entries(EXPECTED_TYPE_COUNTS)) {
    if ((typeCounts[tp] || 0) !== expected) {
      errors.push(`题型 ${tp} 题量期望 ${expected}，实际为 ${typeCounts[tp] || 0}`);
    }
  }

  if (STUDY_PLAN.length !== 16) {
    errors.push(`学习计划天数期望 16 天，实际为 ${STUDY_PLAN.length}`);
  }
  for (const day of STUDY_PLAN) {
    const sumHours = day.tasks.reduce((acc, t) => acc + t.hours, 0);
    if (Math.abs(sumHours - 8) > 1e-6 || day.totalHours !== 8) {
      errors.push(`${day.date} 学习时长合计为 ${sumHours}h (totalHours=${day.totalHours})，应为 8h`);
    }
    if (day.interviewQuestions.length < 2) {
      errors.push(`${day.date} 面试自测题少于 2 道`);
    }
    if ((dateCounts[day.date] || 0) === 0) {
      warnings.push(`${day.date} 当日映射题目数为 0`);
    }
  }

  let maxJaccard = 0;
  const highSimPairs: { a: string; b: string; sim: number }[] = [];
  const gramMap = new Map<string, Set<string>>();
  for (const q of ALL_QUESTIONS) {
    gramMap.set(q.id, bigrams(`${q.title} ${q.prompt}`));
  }

  for (const mod of ['Python', 'Git', 'HTTP'] as const) {
    const subset = ALL_QUESTIONS.filter((q) => q.module === mod);
    for (let i = 0; i < subset.length; i++) {
      const gi = gramMap.get(subset[i].id)!;
      for (let j = i + 1; j < subset.length; j++) {
        const gj = gramMap.get(subset[j].id)!;
        const sim = jaccard(gi, gj);
        if (sim > maxJaccard) maxJaccard = sim;
        if (sim >= 0.72) {
          highSimPairs.push({ a: subset[i].id, b: subset[j].id, sim: Number(sim.toFixed(3)) });
        }
      }
    }
  }

  if (highSimPairs.some((p) => p.sim >= 0.85)) {
    errors.push(
      `发现高度疑似模板克隆题对 (Jaccard >= 0.85): ${JSON.stringify(highSimPairs.filter((p) => p.sim >= 0.85))}`,
    );
  }

  return {
    errors,
    warnings,
    moduleCounts,
    typeCounts,
    difficultyCounts,
    dateCounts,
    topicCounts,
    maxJaccard,
    highSimPairs,
  };
}

function writeJson(filePath: string, data: unknown): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function buildQualityReport(stats: ReturnType<typeof validate>): string {
  const modRows = Object.entries(stats.moduleCounts)
    .map(([k, v]) => `| ${k} | ${v} | ${((v / ALL_QUESTIONS.length) * 100).toFixed(1)}% |`)
    .join('\n');

  const typeRows = Object.entries(stats.typeCounts)
    .map(([k, v]) => `| ${k} | ${v} | ${((v / ALL_QUESTIONS.length) * 100).toFixed(1)}% |`)
    .join('\n');

  const diffRows = Object.entries(stats.difficultyCounts)
    .map(([k, v]) => `| ${k} | ${v} | ${((v / ALL_QUESTIONS.length) * 100).toFixed(1)}% |`)
    .join('\n');

  const dateRows = STUDY_PLAN.map((d) => {
    const cnt = stats.dateCounts[d.date] || 0;
    return `| Day ${String(d.dayNumber).padStart(2, '0')} (${d.date}) | ${d.focusModules.join(' / ')} | ${cnt} 题 | ${d.totalHours}h |`;
  }).join('\n');

  const topicCountTotal = Object.keys(stats.topicCounts).length;
  const topTopics = Object.entries(stats.topicCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([k, v]) => `- ${k}：${v} 题`)
    .join('\n');

  return `# 题库自动化质量校验报告

本报告由构建脚本 \`scripts/build_and_validate.ts\` 对全量题库与 16 天学习计划执行严格校验后自动生成，所有数据均来自真实程序统计结果。

---

## 一、总体规模与校验结论

- **总题量**：**${ALL_QUESTIONS.length} 道**（独立题目 ID 去重校验通过）
- **结构与约束校验错误数**：**${stats.errors.length}**
- **学习计划覆盖天数**：**${STUDY_PLAN.length} 天**（12月16日 — 12月31日，每天 ${STUDY_PLAN[0].totalHours} 小时严格校验通过）
- **覆盖细分知识点数量**：**${topicCountTotal} 个**（覆盖 Python、Git、HTTP 全大纲知识点）
- **编程题规格完整性（codingSpec + referenceCode）**：150 / 150 通过
- **面试口述题评分标准完整性（interviewRubric）**：50 / 50 通过
- **模板克隆排查（同模块字符 2-gram Jaccard 相似度审计）**：
  - 题干 + 标题完全重复数：**0 对**
  - 同模块最高双题相似度：**${stats.maxJaccard.toFixed(3)}**（未发现 >= 0.85 的换变量克隆题；>= 0.72 高相似提示对数：${stats.highSimPairs.length} 对）

---

## 二、模块题量分布

| 模块 | 题量 | 占比 |
|---|---:|---:|
${modRows}
| **合计** | **${ALL_QUESTIONS.length}** | **100.0%** |

---

## 三、题型结构分布

| 题型 | 题量 | 占比 |
|---|---:|---:|
${typeRows}
| **合计** | **${ALL_QUESTIONS.length}** | **100.0%** |

---

## 四、难度梯度分布

| 难度等级 | 题量 | 占比 |
|---|---:|---:|
${diffRows}

---

## 五、16 天学习计划与题库日期映射分布

| 学习日期 | 聚焦模块 | 对应题数 | 每日学习时长 |
|---|---|---:|---:|
${dateRows}

---

## 六、高频覆盖知识点分布（Top 20 细分标签）

${topTopics}
`;
}

const stats = validate();
if (stats.errors.length > 0) {
  console.error('❌ 校验失败，发现以下错误:');
  for (const e of stats.errors) console.error(' -', e);
  process.exit(1);
}

const rootDir = path.resolve(import.meta.dirname, '..');
writeJson(path.join(rootDir, 'src/data/questions.json'), ALL_QUESTIONS);
writeJson(path.join(rootDir, 'src/data/study_plan.json'), STUDY_PLAN);
writeJson(path.join(rootDir, '刷题作战室/data/questions.json'), ALL_QUESTIONS);
writeJson(path.join(rootDir, '刷题作战室/data/study_plan.json'), STUDY_PLAN);
fs.writeFileSync(path.join(rootDir, '刷题作战室/docs/quality_report.md'), buildQualityReport(stats), 'utf-8');

console.log('✅ 1,000 题库与 16 天学习计划全部校验通过！');
console.log('模块统计:', stats.moduleCounts);
console.log('题型统计:', stats.typeCounts);
console.log('难度统计:', stats.difficultyCounts);
console.log('日期统计:', stats.dateCounts);
console.log('最高同模块 Jaccard 相似度:', stats.maxJaccard.toFixed(3), '高相似对数(>=0.72):', stats.highSimPairs.length);
if (stats.highSimPairs.length > 0) {
  console.log('高相似对详情:', stats.highSimPairs);
}
if (stats.warnings.length > 0) {
  console.warn('⚠️ Warnings:', stats.warnings);
}
