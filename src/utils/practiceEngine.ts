import type {
  Question,
  QuestionDifficulty,
  QuestionModule,
  QuestionType,
  StudyDay,
} from '../types/question';

export type PracticeStatusFilter = 'ALL' | '未做' | '已做' | '错误' | '已掌握' | '待复习';

export interface QuestionUserRecord {
  userAnswer?: string | string[];
  isCorrect?: boolean;
  attempts: number;
  wrongCount: number;
  inWrongBook: boolean;
  mastered: boolean;
  toReview: boolean;
  bookmarked: boolean;
  codeDraft?: string;
  subjectiveAnswer?: string;
  notes?: string;
  lastAttemptAt?: string;
}

export interface InterviewSelfRecord {
  score: number; // 0..100
  checkedPoints: string[];
  selfNote: string;
  updatedAt: string;
}

export interface ProgressState {
  version: number;
  updatedAt: string;
  records: Record<string, QuestionUserRecord>;
  completedPlanTasks: Record<string, boolean>;
  interviewSelfScores: Record<string, InterviewSelfRecord>;
}

export interface FilterCriteria {
  module?: 'ALL' | QuestionModule;
  topic?: 'ALL' | string;
  type?: 'ALL' | QuestionType;
  difficulty?: 'ALL' | QuestionDifficulty;
  studyDate?: 'ALL' | string;
  status?: PracticeStatusFilter;
  onlyBookmarked?: boolean;
  onlyWrongBook?: boolean;
  search?: string;
}

export interface ModuleStat {
  module: QuestionModule;
  total: number;
  attempted: number;
  mastered: number;
  wrongBook: number;
  objectiveAttempted: number;
  objectiveCorrect: number;
  accuracyRate: number;
}

export interface StudyStats {
  total: number;
  attemptedCount: number;
  objectiveAttempted: number;
  objectiveCorrect: number;
  accuracyRate: number;
  masteredCount: number;
  masteryRate: number;
  toReviewCount: number;
  bookmarkedCount: number;
  wrongBookCount: number;
  moduleBreakdown: ModuleStat[];
  typeBreakdown: { type: QuestionType; total: number; attempted: number; mastered: number }[];
}

export function createEmptyProgressState(): ProgressState {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    records: {},
    completedPlanTasks: {},
    interviewSelfScores: {},
  };
}

export function createEmptyRecord(): QuestionUserRecord {
  return {
    attempts: 0,
    wrongCount: 0,
    inWrongBook: false,
    mastered: false,
    toReview: false,
    bookmarked: false,
  };
}

export function isObjectiveQuestion(q: Question): boolean {
  if (q.type === '单选题' || q.type === '多选题' || q.type === '判断题' || q.type === '填空题') {
    return true;
  }
  if (q.type === '代码阅读题') {
    return true;
  }
  return false;
}

function normalizeAnswerText(raw: string): string {
  return raw
    .trim()
    .replace(/^`+|`+$/g, '')
    .replace(/\s+/g, ' ');
}

export function gradeObjectiveAnswer(
  q: Question,
  userAnswer: string | string[],
): { isCorrect: boolean; normalizedUser: string | string[] } {
  if (q.type === '多选题') {
    const selected = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
    const cleanSelected = Array.from(
      new Set(selected.map((s) => s.trim().toUpperCase()).filter(Boolean)),
    ).sort();
    const expected = Array.isArray(q.answer)
      ? Array.from(new Set(q.answer.map((s) => s.trim().toUpperCase()))).sort()
      : [];
    const isCorrect =
      cleanSelected.length === expected.length &&
      cleanSelected.every((val, idx) => val === expected[idx]);
    return { isCorrect, normalizedUser: cleanSelected };
  }

  const rawText = Array.isArray(userAnswer) ? userAnswer[0] || '' : userAnswer;

  // Choice-based questions (单选题, 判断题, or option-based 代码阅读题)
  if (q.options && q.options.length > 0) {
    const choice = rawText.trim().toUpperCase();
    const expected = String(q.answer).trim().toUpperCase();
    return { isCorrect: choice === expected, normalizedUser: choice };
  }

  // Free-text objective questions (填空题 or output-prediction 代码阅读题)
  const normUser = normalizeAnswerText(rawText);
  const candidates = [String(q.answer), ...(q.acceptableAnswers ?? [])].map(normalizeAnswerText);

  if (q.type === '填空题') {
    const lowerUser = normUser.toLowerCase();
    const matched = candidates.some((c) => c.toLowerCase() === lowerUser);
    return { isCorrect: matched, normalizedUser: normUser };
  }

  // Output-prediction 代码阅读题: preserve case sensitivity unless candidate matches exact normalized
  const matched = candidates.some((c) => c === normUser);
  return { isCorrect: matched, normalizedUser: normUser };
}

export function isInWrongBook(rec?: QuestionUserRecord): boolean {
  return Boolean(rec?.inWrongBook);
}

export function getQuestionDerivedStatus(rec?: QuestionUserRecord): Exclude<PracticeStatusFilter, 'ALL'> {
  if (!rec) return '未做';
  if (rec.mastered) return '已掌握';
  if (rec.toReview) return '待复习';
  if (rec.inWrongBook || rec.isCorrect === false) return '错误';
  if (rec.attempts > 0) return '已做';
  return '未做';
}

export function matchesStatusFilter(
  rec: QuestionUserRecord | undefined,
  status: PracticeStatusFilter,
): boolean {
  if (status === 'ALL') return true;
  if (status === '未做') return !rec || rec.attempts === 0;
  if (status === '已做') return Boolean(rec && rec.attempts > 0);
  if (status === '错误') return Boolean(rec && (rec.isCorrect === false || rec.inWrongBook));
  if (status === '已掌握') return Boolean(rec && rec.mastered);
  if (status === '待复习') return Boolean(rec && rec.toReview);
  return true;
}

export function filterQuestions(
  questions: Question[],
  records: Record<string, QuestionUserRecord>,
  criteria: FilterCriteria,
): Question[] {
  const searchLower = criteria.search?.trim().toLowerCase() ?? '';
  return questions.filter((q) => {
    if (criteria.module && criteria.module !== 'ALL' && q.module !== criteria.module) {
      return false;
    }
    if (criteria.topic && criteria.topic !== 'ALL' && q.topic !== criteria.topic) {
      return false;
    }
    if (criteria.type && criteria.type !== 'ALL' && q.type !== criteria.type) {
      return false;
    }
    if (criteria.difficulty && criteria.difficulty !== 'ALL' && q.difficulty !== criteria.difficulty) {
      return false;
    }
    if (criteria.studyDate && criteria.studyDate !== 'ALL' && q.studyDate !== criteria.studyDate) {
      return false;
    }
    const rec = records[q.id];
    if (criteria.status && !matchesStatusFilter(rec, criteria.status)) {
      return false;
    }
    if (criteria.onlyBookmarked && !rec?.bookmarked) {
      return false;
    }
    if (criteria.onlyWrongBook && !isInWrongBook(rec)) {
      return false;
    }
    if (searchLower) {
      const hay = `${q.id} ${q.title} ${q.topic} ${q.prompt} ${q.scenario}`.toLowerCase();
      if (!hay.includes(searchLower)) {
        return false;
      }
    }
    return true;
  });
}

export function submitObjectiveAttempt(
  state: ProgressState,
  question: Question,
  userAnswer: string | string[],
  nowIso: string = new Date().toISOString(),
): { nextState: ProgressState; isCorrect: boolean } {
  const { isCorrect, normalizedUser } = gradeObjectiveAnswer(question, userAnswer);
  const prev = state.records[question.id] ?? createEmptyRecord();

  const nextRec: QuestionUserRecord = {
    ...prev,
    userAnswer: normalizedUser,
    isCorrect,
    attempts: prev.attempts + 1,
    wrongCount: isCorrect ? prev.wrongCount : prev.wrongCount + 1,
    inWrongBook: !isCorrect,
    mastered: isCorrect ? prev.mastered : false,
    lastAttemptAt: nowIso,
  };

  return {
    isCorrect,
    nextState: {
      ...state,
      updatedAt: nowIso,
      records: {
        ...state.records,
        [question.id]: nextRec,
      },
    },
  };
}

export function saveWorkAndNotes(
  state: ProgressState,
  questionId: string,
  patch: { codeDraft?: string; subjectiveAnswer?: string; notes?: string; markAttempted?: boolean },
  nowIso: string = new Date().toISOString(),
): ProgressState {
  const prev = state.records[questionId] ?? createEmptyRecord();
  const nextAttempts = patch.markAttempted ? Math.max(1, prev.attempts) : prev.attempts;
  return {
    ...state,
    updatedAt: nowIso,
    records: {
      ...state.records,
      [questionId]: {
        ...prev,
        ...(patch.codeDraft !== undefined ? { codeDraft: patch.codeDraft } : {}),
        ...(patch.subjectiveAnswer !== undefined ? { subjectiveAnswer: patch.subjectiveAnswer } : {}),
        ...(patch.notes !== undefined ? { notes: patch.notes } : {}),
        attempts: nextAttempts,
        lastAttemptAt: patch.markAttempted ? nowIso : prev.lastAttemptAt,
      },
    },
  };
}

export function toggleQuestionFlag(
  state: ProgressState,
  questionId: string,
  flag: 'mastered' | 'toReview' | 'bookmarked' | 'removeFromWrongBook',
  nowIso: string = new Date().toISOString(),
): ProgressState {
  const prev = state.records[questionId] ?? createEmptyRecord();
  const next = { ...prev };

  if (flag === 'mastered') {
    next.mastered = !prev.mastered;
    if (next.mastered) {
      next.toReview = false;
      next.inWrongBook = false;
      next.attempts = Math.max(1, prev.attempts);
    }
  } else if (flag === 'toReview') {
    next.toReview = !prev.toReview;
    if (next.toReview) {
      next.mastered = false;
    }
  } else if (flag === 'bookmarked') {
    next.bookmarked = !prev.bookmarked;
  } else if (flag === 'removeFromWrongBook') {
    next.inWrongBook = false;
  }

  return {
    ...state,
    updatedAt: nowIso,
    records: {
      ...state.records,
      [questionId]: next,
    },
  };
}

export function toggleStudyTask(
  state: ProgressState,
  taskId: string,
  nowIso: string = new Date().toISOString(),
): ProgressState {
  const cur = Boolean(state.completedPlanTasks[taskId]);
  return {
    ...state,
    updatedAt: nowIso,
    completedPlanTasks: {
      ...state.completedPlanTasks,
      [taskId]: !cur,
    },
  };
}

export function saveInterviewSelfScore(
  state: ProgressState,
  questionId: string,
  record: Omit<InterviewSelfRecord, 'updatedAt'>,
  nowIso: string = new Date().toISOString(),
): ProgressState {
  const prev = state.records[questionId] ?? createEmptyRecord();
  return {
    ...state,
    updatedAt: nowIso,
    records: {
      ...state.records,
      [questionId]: {
        ...prev,
        attempts: Math.max(1, prev.attempts),
        subjectiveAnswer: record.selfNote || prev.subjectiveAnswer,
        lastAttemptAt: nowIso,
      },
    },
    interviewSelfScores: {
      ...state.interviewSelfScores,
      [questionId]: {
        ...record,
        updatedAt: nowIso,
      },
    },
  };
}

export function computeStudyStats(
  questions: Question[],
  records: Record<string, QuestionUserRecord>,
): StudyStats {
  let attemptedCount = 0;
  let objectiveAttempted = 0;
  let objectiveCorrect = 0;
  let masteredCount = 0;
  let toReviewCount = 0;
  let bookmarkedCount = 0;
  let wrongBookCount = 0;

  const modOrder: QuestionModule[] = ['Python', 'Git', 'HTTP'];
  const modMap = new Map<QuestionModule, ModuleStat>();
  for (const m of modOrder) {
    modMap.set(m, {
      module: m,
      total: 0,
      attempted: 0,
      mastered: 0,
      wrongBook: 0,
      objectiveAttempted: 0,
      objectiveCorrect: 0,
      accuracyRate: 0,
    });
  }

  const typeOrder: QuestionType[] = [
    '单选题',
    '多选题',
    '判断题',
    '填空题',
    '代码阅读题',
    '编程题',
    '场景分析题',
    '面试口述题',
  ];
  const typeMap = new Map<QuestionType, { type: QuestionType; total: number; attempted: number; mastered: number }>();
  for (const t of typeOrder) {
    typeMap.set(t, { type: t, total: 0, attempted: 0, mastered: 0 });
  }

  for (const q of questions) {
    const rec = records[q.id];
    const mStat = modMap.get(q.module)!;
    const tStat = typeMap.get(q.type)!;

    mStat.total += 1;
    tStat.total += 1;

    if (rec) {
      if (rec.attempts > 0) {
        attemptedCount += 1;
        mStat.attempted += 1;
        tStat.attempted += 1;
      }
      if (rec.mastered) {
        masteredCount += 1;
        mStat.mastered += 1;
        tStat.mastered += 1;
      }
      if (rec.toReview) toReviewCount += 1;
      if (rec.bookmarked) bookmarkedCount += 1;
      if (isInWrongBook(rec)) {
        wrongBookCount += 1;
        mStat.wrongBook += 1;
      }
      if (isObjectiveQuestion(q) && rec.attempts > 0 && rec.isCorrect !== undefined) {
        objectiveAttempted += 1;
        mStat.objectiveAttempted += 1;
        if (rec.isCorrect) {
          objectiveCorrect += 1;
          mStat.objectiveCorrect += 1;
        }
      }
    }
  }

  const moduleBreakdown = modOrder.map((m) => {
    const s = modMap.get(m)!;
    return {
      ...s,
      accuracyRate: s.objectiveAttempted > 0 ? Math.round((s.objectiveCorrect / s.objectiveAttempted) * 100) : 0,
    };
  });

  const total = questions.length;
  return {
    total,
    attemptedCount,
    objectiveAttempted,
    objectiveCorrect,
    accuracyRate: objectiveAttempted > 0 ? Math.round((objectiveCorrect / objectiveAttempted) * 100) : 0,
    masteredCount,
    masteryRate: total > 0 ? Math.round((masteredCount / total) * 100) : 0,
    toReviewCount,
    bookmarkedCount,
    wrongBookCount,
    moduleBreakdown,
    typeBreakdown: typeOrder.map((t) => typeMap.get(t)!),
  };
}

export function drawRandomQuestions(
  pool: Question[],
  count: number,
  rng: () => number = Math.random,
): Question[] {
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(count, arr.length));
}

export function drawInterviewSimulationSet(
  questions: Question[],
  moduleFilter: 'ALL' | QuestionModule,
  count: number,
  includeScenario: boolean = false,
  rng: () => number = Math.random,
): Question[] {
  const pool = questions.filter((q) => {
    if (moduleFilter !== 'ALL' && q.module !== moduleFilter) return false;
    if (q.type === '面试口述题') return true;
    return includeScenario && q.type === '场景分析题';
  });
  return drawRandomQuestions(pool, count, rng);
}

export function getDayCompletion(day: StudyDay, completedPlanTasks: Record<string, boolean>) {
  const total = day.tasks.length;
  const done = day.tasks.filter((t) => Boolean(completedPlanTasks[t.id])).length;
  return {
    done,
    total,
    percent: total > 0 ? Math.round((done / total) * 100) : 0,
  };
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedProgress(rawJson: string): ProgressState {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('进度文件不是有效的 JSON 格式，导入已取消。');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('进度文件顶层结构必须是 JSON 对象。');
  }

  const obj = parsed as Record<string, unknown>;
  if (typeof obj.records !== 'object' || obj.records === null || Array.isArray(obj.records)) {
    throw new Error('进度文件缺少合法的 records 字典字段。');
  }

  const cleanRecords: Record<string, QuestionUserRecord> = {};
  for (const [id, val] of Object.entries(obj.records as Record<string, unknown>)) {
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const r = val as Record<string, unknown>;
    cleanRecords[id] = {
      userAnswer:
        typeof r.userAnswer === 'string' || Array.isArray(r.userAnswer)
          ? (r.userAnswer as string | string[])
          : undefined,
      isCorrect: typeof r.isCorrect === 'boolean' ? r.isCorrect : undefined,
      attempts: typeof r.attempts === 'number' && r.attempts >= 0 ? r.attempts : 0,
      wrongCount: typeof r.wrongCount === 'number' && r.wrongCount >= 0 ? r.wrongCount : 0,
      inWrongBook: Boolean(r.inWrongBook),
      mastered: Boolean(r.mastered),
      toReview: Boolean(r.toReview),
      bookmarked: Boolean(r.bookmarked),
      codeDraft: typeof r.codeDraft === 'string' ? r.codeDraft : undefined,
      subjectiveAnswer: typeof r.subjectiveAnswer === 'string' ? r.subjectiveAnswer : undefined,
      notes: typeof r.notes === 'string' ? r.notes : undefined,
      lastAttemptAt: typeof r.lastAttemptAt === 'string' ? r.lastAttemptAt : undefined,
    };
  }

  const cleanTasks: Record<string, boolean> = {};
  if (obj.completedPlanTasks && typeof obj.completedPlanTasks === 'object') {
    for (const [tid, v] of Object.entries(obj.completedPlanTasks as Record<string, unknown>)) {
      if (typeof v === 'boolean') cleanTasks[tid] = v;
    }
  }

  const cleanInterviews: Record<string, InterviewSelfRecord> = {};
  if (obj.interviewSelfScores && typeof obj.interviewSelfScores === 'object') {
    for (const [qid, v] of Object.entries(obj.interviewSelfScores as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue;
      const iv = v as Record<string, unknown>;
      cleanInterviews[qid] = {
        score: typeof iv.score === 'number' ? iv.score : 0,
        checkedPoints: Array.isArray(iv.checkedPoints)
          ? iv.checkedPoints.filter((x): x is string => typeof x === 'string')
          : [],
        selfNote: typeof iv.selfNote === 'string' ? iv.selfNote : '',
        updatedAt: typeof iv.updatedAt === 'string' ? iv.updatedAt : new Date().toISOString(),
      };
    }
  }

  return {
    version: typeof obj.version === 'number' ? obj.version : 1,
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
    records: cleanRecords,
    completedPlanTasks: cleanTasks,
    interviewSelfScores: cleanInterviews,
  };
}
