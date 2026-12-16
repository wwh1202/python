export type QuestionModule = 'Python' | 'Git' | 'HTTP';

export type QuestionType =
  | '单选题'
  | '多选题'
  | '判断题'
  | '填空题'
  | '代码阅读题'
  | '编程题'
  | '场景分析题'
  | '面试口述题';

export type QuestionDifficulty = '入门' | '基础应用' | '进阶应用' | '面试实战';

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface CodingSpec {
  inputReq: string;
  outputReq: string;
  constraints: string;
  example: string;
  testCases: { input: string; expected: string }[];
  acceptanceCriteria: string[];
  approach: string;
}

export interface InterviewRubric {
  structure: string[];
  keyPoints: string[];
  commonMistakes: string[];
  sampleAnswer: string;
}

export interface Question {
  id: string;
  module: QuestionModule;
  topic: string;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  studyDate: string; // '12月16日' .. '12月31日'
  title: string;
  prompt: string;
  options?: QuestionOption[];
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

export interface StudyDayTask {
  id: string;
  category: '知识背诵与输入' | '独立编码' | '项目实践' | '刷题与面试' | '累计复习';
  hours: number;
  label: string;
}

export interface StudyDayInterviewPrompt {
  question: string;
  keyPoints: string[];
  sampleAnswer: string;
}

export interface StudyDay {
  date: string; // '12月16日'
  dayNumber: number; // 1..16
  title: string;
  focusModules: QuestionModule[];
  totalHours: number;
  goals: string[];
  mustKnow: string[];
  codingTasks: string[];
  projectTasks: string[];
  practiceTarget: string;
  reviewTasks: string[];
  acceptanceCriteria: string[];
  interviewQuestions: StudyDayInterviewPrompt[];
  tasks: StudyDayTask[];
}
