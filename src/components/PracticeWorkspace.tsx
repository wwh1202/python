import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Search, Shuffle } from 'lucide-react';
import type {
  Question,
  QuestionDifficulty,
  QuestionModule,
  QuestionType,
} from '../types/question';
import type { FilterCriteria, PracticeStatusFilter, QuestionUserRecord } from '../utils/practiceEngine';
import { filterQuestions, getQuestionDerivedStatus } from '../utils/practiceEngine';
import { QuestionDetailView } from './QuestionDetailView';

interface PracticeWorkspaceProps {
  questions: Question[];
  records: Record<string, QuestionUserRecord>;
  criteria: FilterCriteria;
  onChangeCriteria: (next: FilterCriteria) => void;
  onResetCriteria: () => void;
  customQueueIds: string[] | null;
  customQueueLabel: string | null;
  onClearCustomQueue: () => void;
  onStartRandomSet: (count: number, pool?: Question[]) => void;
  selectedQuestionId: string;
  onSelectQuestionId: (id: string) => void;
  onSubmitObjective: (question: Question, answer: string | string[]) => void;
  onSaveWork: (
    questionId: string,
    patch: { codeDraft?: string; subjectiveAnswer?: string; notes?: string; markAttempted?: boolean },
  ) => void;
  onToggleFlag: (
    questionId: string,
    flag: 'mastered' | 'toReview' | 'bookmarked' | 'removeFromWrongBook',
  ) => void;
}

const MODULES: ('ALL' | QuestionModule)[] = ['ALL', 'Python', 'Git', 'HTTP'];
const TYPES: ('ALL' | QuestionType)[] = [
  'ALL',
  '单选题',
  '多选题',
  '判断题',
  '填空题',
  '代码阅读题',
  '编程题',
  '场景分析题',
  '面试口述题',
];
const DIFFICULTIES: ('ALL' | QuestionDifficulty)[] = [
  'ALL',
  '入门',
  '基础应用',
  '进阶应用',
  '面试实战',
];
const STATUS_FILTERS: PracticeStatusFilter[] = ['ALL', '未做', '已做', '错误', '已掌握', '待复习'];
const PAGE_SIZE = 35;

export const PracticeWorkspace: React.FC<PracticeWorkspaceProps> = ({
  questions,
  records,
  criteria,
  onChangeCriteria,
  onResetCriteria,
  customQueueIds,
  customQueueLabel,
  onClearCustomQueue,
  onStartRandomSet,
  selectedQuestionId,
  onSelectQuestionId,
  onSubmitObjective,
  onSaveWork,
  onToggleFlag,
}) => {
  const [page, setPage] = useState<number>(1);

  // Cascading topics based on selected module
  const availableTopics = useMemo(() => {
    const set = new Set<string>();
    for (const q of questions) {
      if (!criteria.module || criteria.module === 'ALL' || q.module === criteria.module) {
        set.add(q.topic);
      }
    }
    return Array.from(set);
  }, [questions, criteria.module]);

  const studyDates = useMemo(() => {
    const set = new Set<string>();
    for (const q of questions) {
      set.add(q.studyDate);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'zh-CN'));
  }, [questions]);

  const filteredList = useMemo(() => {
    if (customQueueIds) {
      const byId = new Map(questions.map((q) => [q.id, q]));
      return customQueueIds.map((id) => byId.get(id)).filter((q): q is Question => Boolean(q));
    }
    return filterQuestions(questions, records, criteria);
  }, [questions, records, criteria, customQueueIds]);

  const totalPages = Math.max(1, Math.ceil(filteredList.length / PAGE_SIZE));

  // Keep selected question valid inside filteredList and sync page
  useEffect(() => {
    if (filteredList.length === 0) return;
    const idx = filteredList.findIndex((q) => q.id === selectedQuestionId);
    if (idx === -1) {
      onSelectQuestionId(filteredList[0].id);
      setPage(1);
    } else {
      const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
      setPage(targetPage);
    }
  }, [filteredList, selectedQuestionId, onSelectQuestionId]);

  const currentIdx = filteredList.findIndex((q) => q.id === selectedQuestionId);
  const activeQuestion = currentIdx >= 0 ? filteredList[currentIdx] : filteredList[0];

  const pageItems = useMemo(() => {
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredList.slice(start, start + PAGE_SIZE);
  }, [filteredList, page, totalPages]);

  const handleModuleChange = (mod: 'ALL' | QuestionModule) => {
    onChangeCriteria({
      ...criteria,
      module: mod,
      topic: 'ALL',
    });
    setPage(1);
  };

  return (
    <div className="space-y-5">
      {/* Custom Queue Banner (Random Draw or Wrong Book Retry) */}
      {customQueueIds && customQueueLabel && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-sky-900 font-medium">
            当前专题队列：{customQueueLabel}（共{' '}
            <span className="font-mono tabular-nums">{filteredList.length}</span> 题）
          </div>
          <button
            type="button"
            onClick={onClearCustomQueue}
            className="px-3 py-1.5 rounded-lg bg-white border border-sky-200 text-xs font-medium text-sky-800 hover:bg-sky-100 cursor-pointer"
          >
            退出专题队列，返回全部题库
          </button>
        </div>
      )}

      {/* Multi-Dimensional Filter Bar */}
      <section aria-label="题库筛选工具栏" className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Status Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="按做题状态筛选">
            {STATUS_FILTERS.map((st) => {
              const active = (criteria.status ?? 'ALL') === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    onClearCustomQueue();
                    onChangeCriteria({ ...criteria, status: st });
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st === 'ALL' ? '全部状态' : st}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onStartRandomSet(10, filteredList.length > 0 ? filteredList : questions)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>当前范围随机抽 10 题</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClearCustomQueue();
                onResetCriteria();
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置筛选</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div>
            <label htmlFor="filter-module" className="block text-xs font-medium text-slate-500 mb-1">
              模块
            </label>
            <select
              id="filter-module"
              value={criteria.module ?? 'ALL'}
              onChange={(e) => {
                onClearCustomQueue();
                handleModuleChange(e.target.value as 'ALL' | QuestionModule);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {MODULES.map((m) => (
                <option key={m} value={m}>
                  {m === 'ALL' ? '全部模块 (1000)' : m === 'HTTP' ? 'HTTP / REST / API' : m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-topic" className="block text-xs font-medium text-slate-500 mb-1">
              知识点
            </label>
            <select
              id="filter-topic"
              value={criteria.topic ?? 'ALL'}
              onChange={(e) => {
                onClearCustomQueue();
                onChangeCriteria({ ...criteria, topic: e.target.value });
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              <option value="ALL">全部知识点 ({availableTopics.length})</option>
              {availableTopics.map((tp) => (
                <option key={tp} value={tp}>
                  {tp}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-type" className="block text-xs font-medium text-slate-500 mb-1">
              题型
            </label>
            <select
              id="filter-type"
              value={criteria.type ?? 'ALL'}
              onChange={(e) => {
                onClearCustomQueue();
                onChangeCriteria({ ...criteria, type: e.target.value as 'ALL' | QuestionType });
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {TYPES.map((tp) => (
                <option key={tp} value={tp}>
                  {tp === 'ALL' ? '全部题型' : tp}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-diff" className="block text-xs font-medium text-slate-500 mb-1">
              难度
            </label>
            <select
              id="filter-diff"
              value={criteria.difficulty ?? 'ALL'}
              onChange={(e) => {
                onClearCustomQueue();
                onChangeCriteria({
                  ...criteria,
                  difficulty: e.target.value as 'ALL' | QuestionDifficulty,
                });
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {DIFFICULTIES.map((df) => (
                <option key={df} value={df}>
                  {df === 'ALL' ? '全部难度' : df}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-date" className="block text-xs font-medium text-slate-500 mb-1">
              学习日期
            </label>
            <select
              id="filter-date"
              value={criteria.studyDate ?? 'ALL'}
              onChange={(e) => {
                onClearCustomQueue();
                onChangeCriteria({ ...criteria, studyDate: e.target.value });
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              <option value="ALL">全部日期 (16天)</option>
              {studyDates.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-search" className="block text-xs font-medium text-slate-500 mb-1">
              关键词搜索
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="filter-search"
                type="search"
                value={criteria.search ?? ''}
                onChange={(e) => {
                  onClearCustomQueue();
                  onChangeCriteria({ ...criteria, search: e.target.value });
                  setPage(1);
                }}
                placeholder="编号 / 标题 / 场景..."
                className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-2.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(criteria.onlyBookmarked)}
                onChange={(e) => {
                  onClearCustomQueue();
                  onChangeCriteria({ ...criteria, onlyBookmarked: e.target.checked });
                  setPage(1);
                }}
                className="rounded border-slate-300 text-sky-600 focus:ring-sky-600"
              />
              <span>仅看已收藏</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(criteria.onlyWrongBook)}
                onChange={(e) => {
                  onClearCustomQueue();
                  onChangeCriteria({ ...criteria, onlyWrongBook: e.target.checked });
                  setPage(1);
                }}
                className="rounded border-slate-300 text-sky-600 focus:ring-sky-600"
              />
              <span>仅看错题本</span>
            </label>
          </div>

          <div className="font-mono tabular-nums text-slate-500">
            匹配结果：{filteredList.length} 题
          </div>
        </div>
      </section>

      {/* Main Master-Detail Split */}
      {filteredList.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <h3 className="text-base font-semibold text-slate-900">当前筛选条件下没有匹配的题目</h3>
          <p className="text-sm text-slate-500">
            请尝试放宽难度、清空关键词，或重置所有筛选条件查看完整 1,000 题库。
          </p>
          <button
            type="button"
            onClick={() => {
              onClearCustomQueue();
              onResetCriteria();
            }}
            className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 cursor-pointer"
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 items-start">
          {/* Left Question List Sidebar (paginated for clean DOM & speed) */}
          <aside aria-label="筛选题目列表" className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>题目列表</span>
              <span className="font-mono tabular-nums">
                第 {page}/{totalPages} 页
              </span>
            </div>

            <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
              {pageItems.map((q) => {
                const rec = records[q.id];
                const st = getQuestionDerivedStatus(rec);
                const isActive = activeQuestion?.id === q.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onSelectQuestionId(q.id)}
                    className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                      isActive ? 'bg-sky-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-mono font-semibold ${isActive ? 'text-sky-700' : 'text-slate-700'}`}>
                        {q.id}
                      </span>
                      <span
                        className={
                          st === '已掌握'
                            ? 'text-emerald-700 font-medium'
                            : st === '错误'
                              ? 'text-rose-700 font-medium'
                              : st === '待复习'
                                ? 'text-amber-700 font-medium'
                                : 'text-slate-400'
                        }
                      >
                        {st}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-medium text-slate-900 line-clamp-2 leading-snug">
                      {q.title}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500 truncate">
                      {q.module} · {q.topic} · {q.type}
                    </div>
                  </button>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="px-4 py-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>上一页</span>
                </button>
                <span className="font-mono tabular-nums text-slate-500">
                  {page} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <span>下一页</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </aside>

          {/* Right Single-Question Practice Detail */}
          {activeQuestion && (
            <QuestionDetailView
              question={activeQuestion}
              record={records[activeQuestion.id]}
              currentIndex={currentIdx >= 0 ? currentIdx : 0}
              totalFiltered={filteredList.length}
              onPrev={() => {
                if (currentIdx > 0) onSelectQuestionId(filteredList[currentIdx - 1].id);
              }}
              onNext={() => {
                if (currentIdx < filteredList.length - 1) {
                  onSelectQuestionId(filteredList[currentIdx + 1].id);
                }
              }}
              onSubmitObjective={onSubmitObjective}
              onSaveWork={onSaveWork}
              onToggleFlag={onToggleFlag}
            />
          )}
        </div>
      )}
    </div>
  );
};
