import test from 'node:test';
import assert from 'node:assert/strict';
import type { Question, StudyDay } from '../types/question';
import {
  computeStudyStats,
  createEmptyProgressState,
  drawInterviewSimulationSet,
  drawRandomQuestions,
  exportProgressJson,
  filterQuestions,
  getDayCompletion,
  gradeObjectiveAnswer,
  isInWrongBook,
  parseImportedProgress,
  saveInterviewSelfScore,
  saveWorkAndNotes,
  submitObjectiveAttempt,
  toggleQuestionFlag,
  toggleStudyTask,
} from './practiceEngine';

const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 'PY-001',
    module: 'Python',
    topic: '数据类型',
    type: '单选题',
    difficulty: '入门',
    studyDate: '12月16日',
    title: 'bool 是 int 子类',
    prompt: '判断 isinstance(True, int)',
    options: [
      { key: 'A', text: 'True' },
      { key: 'B', text: 'False' },
      { key: 'C', text: 'None' },
      { key: 'D', text: 'Error' },
    ],
    answer: 'A',
    explanation: 'bool inherits from int.',
    objective: 'Check int vs bool',
    scenario: 'Inventory stock check',
    interviewQuestion: 'Why check bool?',
    source: 'https://docs.python.org/3/',
  },
  {
    id: 'GIT-001',
    module: 'Git',
    topic: '分支',
    type: '多选题',
    difficulty: '基础应用',
    studyDate: '12月19日',
    title: '新建并切换分支命令',
    prompt: '哪些命令可新建并切换分支？',
    options: [
      { key: 'A', text: 'git switch -c feat' },
      { key: 'B', text: 'git checkout -b feat' },
      { key: 'C', text: 'git branch feat' },
      { key: 'D', text: 'git merge feat' },
    ],
    answer: ['A', 'B'],
    explanation: 'switch -c and checkout -b both create and switch.',
    objective: 'Create and switch branch',
    scenario: 'Feature dev',
    interviewQuestion: 'switch vs checkout?',
    source: 'https://git-scm.com/docs',
  },
  {
    id: 'HTTP-126',
    module: 'HTTP',
    topic: 'ETag',
    type: '填空题',
    difficulty: '基础应用',
    studyDate: '12月29日',
    title: 'ETag 协商请求头',
    prompt: '客户端提交 ETag 验证用哪个头？',
    answer: 'If-None-Match',
    acceptableAnswers: ['If-None-Match', 'if-none-match'],
    explanation: 'Client sends If-None-Match.',
    objective: 'ETag flow',
    scenario: 'Catalog caching',
    interviewQuestion: '304 body?',
    source: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
  },
  {
    id: 'PY-034',
    module: 'Python',
    topic: '变量与命名',
    type: '代码阅读题',
    difficulty: '入门',
    studyDate: '12月16日',
    title: '预测输出',
    prompt: 'print(2, False)',
    answer: '2 False',
    acceptableAnswers: ['2 False', '2, False'],
    explanation: 'Rebinding.',
    objective: 'Rebind vs mutate',
    scenario: 'Inventory list',
    interviewQuestion: 'Append?',
    source: 'https://docs.python.org/3/',
  },
  {
    id: 'PY-460',
    module: 'Python',
    topic: '面向对象',
    type: '编程题',
    difficulty: '基础应用',
    studyDate: '12月23日',
    title: '实现 Product 类',
    prompt: '编写 Product 类校验负库存',
    answer: '见参考代码',
    explanation: 'Use @property.',
    objective: 'OOP invariants',
    scenario: 'product_manager.py',
    referenceCode: 'class Product: pass',
    interviewQuestion: 'Why property?',
    source: 'https://docs.python.org/3/',
    codingSpec: {
      inputReq: 'sku, price, stock',
      outputReq: 'Product instance',
      constraints: 'stock >= 0',
      example: 'Product("P1", 10, 5)',
      testCases: [{ input: 'stock=-1', expected: 'ValueError' }],
      acceptanceCriteria: ['Reject negative stock'],
      approach: 'Use setter',
    },
  },
  {
    id: 'HTTP-149',
    module: 'HTTP',
    topic: 'CORS',
    type: '面试口述题',
    difficulty: '面试实战',
    studyDate: '12月29日',
    title: '讲讲 CORS 与预检',
    prompt: '什么是 CORS？',
    answer: 'CORS summary',
    explanation: 'SOP + headers.',
    objective: 'CORS interview',
    scenario: 'Frontend-backend integration',
    interviewQuestion: 'Credentials + *?',
    source: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
    interviewRubric: {
      structure: ['1. SOP', '2. OPTIONS'],
      keyPoints: ['Origin+Host+Port', 'No * with Credentials'],
      commonMistakes: ['Thinking frontend sets CORS'],
      sampleAnswer: 'Sample detailed answer...',
    },
  },
];

test('auto-grading handles single choice, multi choice, fill blank, and output prediction', () => {
  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[0], 'a').isCorrect, true);
  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[0], 'B').isCorrect, false);

  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[1], ['B', 'A']).isCorrect, true);
  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[1], ['A']).isCorrect, false);

  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[2], '  if-none-match ').isCorrect, true);
  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[2], 'If-Match').isCorrect, false);

  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[3], '2,  False').isCorrect, true);
  assert.equal(gradeObjectiveAnswer(SAMPLE_QUESTIONS[3], '2 false').isCorrect, false);
});

test('wrong answer adds to wrong book and retry correct removes from wrong book', () => {
  let state = createEmptyProgressState();

  const wrongRes = submitObjectiveAttempt(state, SAMPLE_QUESTIONS[0], 'B', '2026-12-16T10:00:00Z');
  assert.equal(wrongRes.isCorrect, false);
  state = wrongRes.nextState;
  assert.equal(state.records['PY-001'].inWrongBook, true);
  assert.equal(state.records['PY-001'].wrongCount, 1);

  const wrongList = filterQuestions(SAMPLE_QUESTIONS, state.records, { onlyWrongBook: true });
  assert.deepEqual(wrongList.map((q) => q.id), ['PY-001']);

  const retryRes = submitObjectiveAttempt(state, SAMPLE_QUESTIONS[0], 'A', '2026-12-16T10:05:00Z');
  assert.equal(retryRes.isCorrect, true);
  state = retryRes.nextState;
  assert.equal(state.records['PY-001'].inWrongBook, false);
  assert.equal(state.records['PY-001'].wrongCount, 1);
  assert.equal(state.records['PY-001'].attempts, 2);
});

test('manual removal from wrong book keeps isCorrect=false while removing from wrong book and stats', () => {
  let state = createEmptyProgressState();

  state = submitObjectiveAttempt(state, SAMPLE_QUESTIONS[0], 'B', '2026-12-16T10:00:00Z').nextState;
  assert.equal(state.records['PY-001'].isCorrect, false);
  assert.equal(state.records['PY-001'].inWrongBook, true);
  assert.equal(isInWrongBook(state.records['PY-001']), true);
  assert.equal(computeStudyStats(SAMPLE_QUESTIONS, state.records).wrongBookCount, 1);

  state = toggleQuestionFlag(state, 'PY-001', 'removeFromWrongBook', '2026-12-16T10:02:00Z');
  assert.equal(state.records['PY-001'].isCorrect, false);
  assert.equal(state.records['PY-001'].inWrongBook, false);
  assert.equal(isInWrongBook(state.records['PY-001']), false);

  const wrongOnly = filterQuestions(SAMPLE_QUESTIONS, state.records, { onlyWrongBook: true });
  assert.deepEqual(wrongOnly, []);

  const statsAfter = computeStudyStats(SAMPLE_QUESTIONS, state.records);
  assert.equal(statsAfter.wrongBookCount, 0);
  assert.equal(statsAfter.moduleBreakdown.find((m) => m.module === 'Python')?.wrongBook, 0);
  assert.equal(statsAfter.accuracyRate, 0);

  // Answering wrong again re-adds it to wrong book
  state = submitObjectiveAttempt(state, SAMPLE_QUESTIONS[0], 'C', '2026-12-16T10:04:00Z').nextState;
  assert.equal(isInWrongBook(state.records['PY-001']), true);
  assert.equal(computeStudyStats(SAMPLE_QUESTIONS, state.records).wrongBookCount, 1);
});

test('flags (mastered/toReview/bookmark) and code/notes persistence work cleanly', () => {
  let state = createEmptyProgressState();
  state = saveWorkAndNotes(state, 'PY-460', {
    codeDraft: 'class Product:\n    pass',
    notes: 'Remember bool check',
    markAttempted: true,
  });
  assert.equal(state.records['PY-460'].attempts, 1);
  assert.equal(state.records['PY-460'].codeDraft, 'class Product:\n    pass');

  state = toggleQuestionFlag(state, 'PY-460', 'toReview');
  assert.equal(state.records['PY-460'].toReview, true);
  assert.equal(state.records['PY-460'].mastered, false);

  state = toggleQuestionFlag(state, 'PY-460', 'mastered');
  assert.equal(state.records['PY-460'].mastered, true);
  assert.equal(state.records['PY-460'].toReview, false);

  state = toggleQuestionFlag(state, 'PY-460', 'bookmarked');
  assert.equal(state.records['PY-460'].bookmarked, true);

  const stats = computeStudyStats(SAMPLE_QUESTIONS, state.records);
  assert.equal(stats.total, 6);
  assert.equal(stats.attemptedCount, 1);
  assert.equal(stats.masteredCount, 1);
  assert.equal(stats.bookmarkedCount, 1);
});

test('filtering combines module, date, status, search, and interview simulation draw', () => {
  let state = createEmptyProgressState();
  state = submitObjectiveAttempt(state, SAMPLE_QUESTIONS[0], 'A').nextState;
  state = submitObjectiveAttempt(state, SAMPLE_QUESTIONS[1], 'C').nextState; // wrong

  assert.equal(
    filterQuestions(SAMPLE_QUESTIONS, state.records, { module: 'Python', studyDate: '12月16日' }).length,
    2,
  );
  assert.equal(
    filterQuestions(SAMPLE_QUESTIONS, state.records, { status: '未做' }).length,
    4,
  );
  assert.equal(
    filterQuestions(SAMPLE_QUESTIONS, state.records, { status: '错误' }).map((q) => q.id).join(','),
    'GIT-001',
  );
  assert.equal(
    filterQuestions(SAMPLE_QUESTIONS, state.records, { search: 'ETag' }).map((q) => q.id).join(','),
    'HTTP-126',
  );

  const drawn = drawRandomQuestions(SAMPLE_QUESTIONS, 3, () => 0.42);
  assert.equal(drawn.length, 3);
  assert.equal(new Set(drawn.map((q) => q.id)).size, 3);

  const interviews = drawInterviewSimulationSet(SAMPLE_QUESTIONS, 'HTTP', 5, false);
  assert.deepEqual(interviews.map((q) => q.id), ['HTTP-149']);
});

test('study plan checklist completion and JSON progress export/import roundtrip', () => {
  let state = createEmptyProgressState();
  state = submitObjectiveAttempt(state, SAMPLE_QUESTIONS[0], 'A').nextState;
  state = toggleStudyTask(state, 'd01-t1');
  state = saveInterviewSelfScore(state, 'HTTP-149', {
    score: 85,
    checkedPoints: ['Origin+Host+Port'],
    selfNote: 'Good',
  });

  const dummyDay: StudyDay = {
    date: '12月16日',
    dayNumber: 1,
    title: 'Day 1',
    focusModules: ['Python'],
    totalHours: 8,
    goals: [],
    mustKnow: [],
    codingTasks: [],
    projectTasks: [],
    practiceTarget: '',
    reviewTasks: [],
    acceptanceCriteria: [],
    interviewQuestions: [],
    tasks: [
      { id: 'd01-t1', category: '知识背诵与输入', hours: 1.5, label: 'T1' },
      { id: 'd01-t2', category: '独立编码', hours: 2.0, label: 'T2' },
    ],
  };

  assert.deepEqual(getDayCompletion(dummyDay, state.completedPlanTasks), {
    done: 1,
    total: 2,
    percent: 50,
  });

  const exported = exportProgressJson(state);
  const imported = parseImportedProgress(exported);
  assert.equal(imported.records['PY-001'].isCorrect, true);
  assert.equal(imported.completedPlanTasks['d01-t1'], true);
  assert.equal(imported.interviewSelfScores['HTTP-149'].score, 85);

  assert.throws(() => parseImportedProgress('{bad json'), /JSON 格式/);
  assert.throws(() => parseImportedProgress('{"version": 1}'), /records/);
});
