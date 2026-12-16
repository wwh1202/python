import type {
  CodingSpec,
  InterviewRubric,
  Question,
  QuestionDifficulty,
  QuestionModule,
  QuestionOption,
  QuestionType,
} from '../../src/types/question';

export const SOURCES = {
  PY_DOCS: 'Python 官方文档 (https://docs.python.org/3/)',
  PY_JSON: 'Python json 模块文档 (https://docs.python.org/3/library/json.html)',
  PY_PATHLIB: 'Python pathlib 文档 (https://docs.python.org/3/library/pathlib.html)',
  PY_DATETIME: 'Python datetime 文档 (https://docs.python.org/3/library/datetime.html)',
  PY_DECIMAL: 'Python decimal 文档 (https://docs.python.org/3/library/decimal.html)',
  PY_CSV: 'Python csv 文档 (https://docs.python.org/3/library/csv.html)',
  PYNATIVE: 'PYnative Python 练习体系 (https://pynative.com/python-exercises-with-solutions/)',
  EXERCISM: 'Exercism Python Track 教学大纲 (https://exercism.org/tracks/python)',
  HACKERRANK: 'HackerRank Python 子域练习体系 (https://www.hackerrank.com/domains/python)',
  PYTEST: 'pytest 官方文档 (https://docs.pytest.org/)',
  GIT_DOCS: 'Git 官方文档 (https://git-scm.com/docs)',
  GITHUB_SKILLS: 'GitHub Skills 官方教程 (https://skills.github.com/)',
  LEARN_GIT: 'Learn Git Branching 交互式图解 (https://learngitbranching.js.org/)',
  MDN_HTTP: 'MDN Web Docs HTTP 协议文档 (https://developer.mozilla.org/en-US/docs/Web/HTTP)',
  REQUESTS: 'Python Requests 官方文档 (https://requests.readthedocs.io/)',
} as const;

export interface RawQ {
  id: string;
  module: QuestionModule;
  topic: string;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  studyDate: string;
  title: string;
  prompt: string;
  opts?: [string, string, string, string];
  answer: string | string[];
  acceptableAnswers?: string[];
  explanation: string;
  objective: string;
  scenario: string;
  referenceCode?: string;
  interviewQuestion: string;
  source: string;
  codingSpec?: CodingSpec;
  interviewRubric?: InterviewRubric;
}

const KEYS: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

export function buildBatch(items: RawQ[]): Question[] {
  return items.map((item) => {
    let options: QuestionOption[] | undefined;
    if (item.opts) {
      options = item.opts.map((text, idx) => ({ key: KEYS[idx], text }));
    }
    return {
      id: item.id,
      module: item.module,
      topic: item.topic,
      type: item.type,
      difficulty: item.difficulty,
      studyDate: item.studyDate,
      title: item.title,
      prompt: item.prompt,
      ...(options ? { options } : {}),
      answer: item.answer,
      ...(item.acceptableAnswers ? { acceptableAnswers: item.acceptableAnswers } : {}),
      explanation: item.explanation,
      objective: item.objective,
      scenario: item.scenario,
      ...(item.referenceCode ? { referenceCode: item.referenceCode } : {}),
      interviewQuestion: item.interviewQuestion,
      source: item.source,
      ...(item.codingSpec ? { codingSpec: item.codingSpec } : {}),
      ...(item.interviewRubric ? { interviewRubric: item.interviewRubric } : {}),
    };
  });
}
