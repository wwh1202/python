import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Download, X } from 'lucide-react';
import questionsData from './data/questions.json';
import studyPlanData from './data/study_plan.json';
import type { Question, QuestionModule, StudyDay } from './types/question';
import {
  computeStudyStats,
  createEmptyProgressState,
  drawRandomQuestions,
  exportProgressJson,
  parseImportedProgress,
  saveInterviewSelfScore,
  saveWorkAndNotes,
  submitObjectiveAttempt,
  toggleQuestionFlag,
  toggleStudyTask,
  type FilterCriteria,
  type ProgressState,
} from './utils/practiceEngine';
import { OverviewDashboard } from './components/OverviewDashboard';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { StudyPlanView } from './components/StudyPlanView';
import { WrongBookView } from './components/WrongBookView';
import { InterviewModeView } from './components/InterviewModeView';

const STORAGE_KEY = 'python_backend_warroom_progress_v1';

type ActiveTab = 'overview' | 'practice' | 'plan' | 'wrong' | 'interview';

const ALL_QUESTIONS = questionsData as Question[];
const ALL_STUDY_PLAN = studyPlanData as StudyDay[];

const DEFAULT_CRITERIA: FilterCriteria = {
  module: 'ALL',
  topic: 'ALL',
  type: 'ALL',
  difficulty: 'ALL',
  studyDate: 'ALL',
  status: 'ALL',
  onlyBookmarked: false,
  onlyWrongBook: false,
  search: '',
};

function loadInitialProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgressState();
    return parseImportedProgress(raw);
  } catch {
    return createEmptyProgressState();
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [progress, setProgress] = useState<ProgressState>(loadInitialProgress);
  const [criteria, setCriteria] = useState<FilterCriteria>(DEFAULT_CRITERIA);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    ALL_QUESTIONS[0]?.id ?? 'PY-001',
  );
  const [customQueueIds, setCustomQueueIds] = useState<string[] | null>(null);
  const [customQueueLabel, setCustomQueueLabel] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState<boolean>(false);
  const [banner, setBanner] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  // Auto-save progress to localStorage whenever state updates
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [progress]);

  const stats = useMemo(
    () => computeStudyStats(ALL_QUESTIONS, progress.records),
    [progress.records],
  );

  const showBanner = (kind: 'success' | 'error', text: string) => {
    setBanner({ kind, text });
  };

  const handleNavigatePractice = (patch?: Partial<FilterCriteria>) => {
    setCustomQueueIds(null);
    setCustomQueueLabel(null);
    setCriteria({ ...DEFAULT_CRITERIA, ...(patch ?? {}) });
    setActiveTab('practice');
  };

  const handleStartRandomSet = (count: number, pool: Question[] = ALL_QUESTIONS) => {
    const drawn = drawRandomQuestions(pool, count);
    if (drawn.length === 0) {
      showBanner('error', '当前范围内没有可抽取的题目。');
      return;
    }
    setCustomQueueIds(drawn.map((q) => q.id));
    setCustomQueueLabel(`随机抽题 ${drawn.length} 题`);
    setSelectedQuestionId(drawn[0].id);
    setActiveTab('practice');
  };

  const handleStartWrongPractice = (moduleFilter: 'ALL' | QuestionModule = 'ALL') => {
    const wrong = ALL_QUESTIONS.filter((q) => {
      const rec = progress.records[q.id];
      if (!rec || !(rec.inWrongBook || rec.isCorrect === false)) return false;
      if (moduleFilter !== 'ALL' && q.module !== moduleFilter) return false;
      return true;
    });
    if (wrong.length === 0) {
      showBanner('error', '当前没有需要重练的错题。');
      return;
    }
    setCustomQueueIds(wrong.map((q) => q.id));
    setCustomQueueLabel(
      moduleFilter === 'ALL' ? '错题本全量重练' : `${moduleFilter} 错题重练`,
    );
    setSelectedQuestionId(wrong[0].id);
    setActiveTab('practice');
  };

  const handleOpenQuestion = (questionId: string) => {
    setCustomQueueIds(null);
    setCustomQueueLabel(null);
    setCriteria(DEFAULT_CRITERIA);
    setSelectedQuestionId(questionId);
    setActiveTab('practice');
  };

  const handleSubmitObjective = (q: Question, ans: string | string[]) => {
    setProgress((prev) => submitObjectiveAttempt(prev, q, ans).nextState);
  };

  const handleSaveWork = (
    questionId: string,
    patch: { codeDraft?: string; subjectiveAnswer?: string; notes?: string; markAttempted?: boolean },
  ) => {
    setProgress((prev) => saveWorkAndNotes(prev, questionId, patch));
  };

  const handleToggleFlag = (
    questionId: string,
    flag: 'mastered' | 'toReview' | 'bookmarked' | 'removeFromWrongBook',
  ) => {
    setProgress((prev) => toggleQuestionFlag(prev, questionId, flag));
  };

  const handleToggleTask = (taskId: string) => {
    setProgress((prev) => toggleStudyTask(prev, taskId));
  };

  const handleSaveInterviewScore = (
    questionId: string,
    record: { score: number; checkedPoints: string[]; selfNote: string },
  ) => {
    setProgress((prev) => saveInterviewSelfScore(prev, questionId, record));
  };

  const handleExportProgress = () => {
    const jsonStr = exportProgressJson(progress);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `warroom-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showBanner('success', '已导出学习进度 JSON 文件。');
  };

  const handleImportProgressFile = async (file: File) => {
    try {
      const text = await file.text();
      const imported = parseImportedProgress(text);
      setProgress(imported);
      showBanner(
        'success',
        `进度导入成功：共恢复 ${Object.keys(imported.records).length} 条题目记录与 ${Object.keys(imported.completedPlanTasks).filter((k) => imported.completedPlanTasks[k]).length} 项计划打卡。`,
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : '导入失败，请检查文件格式。';
      showBanner('error', msg);
    }
  };

  const handleResetProgress = () => {
    const empty = createEmptyProgressState();
    setProgress(empty);
    setConfirmResetOpen(false);
    showBanner('success', '已清空全部本地学习进度与笔记。');
  };

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'overview', label: '总览' },
    { id: 'practice', label: '刷题练习' },
    { id: 'plan', label: '每日计划' },
    { id: 'wrong', label: `错题本 (${stats.wrongBookCount})` },
    { id: 'interview', label: '面试模拟' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract (single row, non-sticky so 0% mobile sticky bloat) */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Python 后端求职刷题作战室
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="主导航" className="hidden md:flex items-center gap-6 h-full">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`h-full inline-flex items-center text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'border-sky-600 text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <a
              href="/刷题作战室.zip"
              download="刷题作战室.zip"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>下载离线包</span>
            </a>
          </div>
        </div>

        {/* Mobile Secondary Navigation Row (scrollable, non-sticky) */}
        <nav aria-label="移动端导航" className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`py-1.5 text-xs font-medium border-b-2 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'border-sky-600 text-slate-900'
                    : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {banner && (
          <div
            role={banner.kind === 'error' ? 'alert' : 'status'}
            className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm font-medium ${
              banner.kind === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <div className="flex items-center gap-2">
              {banner.kind === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-700" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
              )}
              <span>{banner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setBanner(null)}
              aria-label="关闭提示"
              className="p-1 rounded hover:bg-black/5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <OverviewDashboard
            questions={ALL_QUESTIONS}
            studyPlan={ALL_STUDY_PLAN}
            progress={progress}
            stats={stats}
            onNavigatePractice={handleNavigatePractice}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onStartRandomSet={(c) => handleStartRandomSet(c)}
            onStartWrongPractice={() => handleStartWrongPractice('ALL')}
            onExportProgress={handleExportProgress}
            onImportProgressFile={handleImportProgressFile}
            onResetProgress={handleResetProgress}
            confirmResetOpen={confirmResetOpen}
            onSetConfirmResetOpen={setConfirmResetOpen}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeWorkspace
            questions={ALL_QUESTIONS}
            records={progress.records}
            criteria={criteria}
            onChangeCriteria={setCriteria}
            onResetCriteria={() => setCriteria(DEFAULT_CRITERIA)}
            customQueueIds={customQueueIds}
            customQueueLabel={customQueueLabel}
            onClearCustomQueue={() => {
              setCustomQueueIds(null);
              setCustomQueueLabel(null);
            }}
            onStartRandomSet={(c, pool) => handleStartRandomSet(c, pool)}
            selectedQuestionId={selectedQuestionId}
            onSelectQuestionId={setSelectedQuestionId}
            onSubmitObjective={handleSubmitObjective}
            onSaveWork={handleSaveWork}
            onToggleFlag={handleToggleFlag}
          />
        )}

        {activeTab === 'plan' && (
          <StudyPlanView
            studyPlan={ALL_STUDY_PLAN}
            questions={ALL_QUESTIONS}
            records={progress.records}
            completedPlanTasks={progress.completedPlanTasks}
            onToggleTask={handleToggleTask}
            onJumpToDayQuestions={(date) =>
              handleNavigatePractice({ studyDate: date, module: 'ALL', status: 'ALL' })
            }
          />
        )}

        {activeTab === 'wrong' && (
          <WrongBookView
            questions={ALL_QUESTIONS}
            records={progress.records}
            onStartWrongPractice={handleStartWrongPractice}
            onOpenQuestion={handleOpenQuestion}
            onToggleFlag={handleToggleFlag}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewModeView
            questions={ALL_QUESTIONS}
            interviewSelfScores={progress.interviewSelfScores}
            onSaveInterviewScore={handleSaveInterviewScore}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Python 后端求职刷题作战室 · 1,000 道原创独立题目 · 16 天冲刺计划</span>
          <span>数据仅保存于本地浏览器 localStorage，支持 JSON 导出导入迁移</span>
        </div>
      </footer>
    </div>
  );
}
