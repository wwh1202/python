import React, { useRef } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  RotateCcw,
  Shuffle,
  Upload,
} from 'lucide-react';
import type { Question, StudyDay } from '../types/question';
import type { FilterCriteria, ProgressState, StudyStats } from '../utils/practiceEngine';
import { getDayCompletion } from '../utils/practiceEngine';

interface OverviewDashboardProps {
  questions: Question[];
  studyPlan: StudyDay[];
  progress: ProgressState;
  stats: StudyStats;
  onNavigatePractice: (criteria?: Partial<FilterCriteria>) => void;
  onNavigateTab: (tab: 'plan' | 'wrong' | 'interview') => void;
  onStartRandomSet: (count: number) => void;
  onStartWrongPractice: () => void;
  onExportProgress: () => void;
  onImportProgressFile: (file: File) => void;
  onResetProgress: () => void;
  confirmResetOpen: boolean;
  onSetConfirmResetOpen: (open: boolean) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  studyPlan,
  progress,
  stats,
  onNavigatePractice,
  onNavigateTab,
  onStartRandomSet,
  onStartWrongPractice,
  onExportProgress,
  onImportProgressFile,
  onResetProgress,
  confirmResetOpen,
  onSetConfirmResetOpen,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalPlanTasks = studyPlan.reduce((acc, d) => acc + d.tasks.length, 0);
  const donePlanTasks = studyPlan.reduce(
    (acc, d) => acc + getDayCompletion(d, progress.completedPlanTasks).done,
    0,
  );
  const planPercent = totalPlanTasks > 0 ? Math.round((donePlanTasks / totalPlanTasks) * 100) : 0;

  // Determine active study day: first day with incomplete tasks, or Day 1
  const currentFocusDay =
    studyPlan.find((d) => {
      const comp = getDayCompletion(d, progress.completedPlanTasks);
      return comp.done < comp.total;
    }) ?? studyPlan[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportProgressFile(file);
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      {/* Hero Summary & Primary Action Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Inventory_Manager_test 实战映射 · 12月16日 — 12月31日（16 天冲刺）
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              从基础语法到后端求职实战的 1,000 题系统训练
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              覆盖 Python（600 题）、Git（150 题）与 HTTP / REST / API（250 题），按 42 条后端岗位技能分布与项目实际踩坑点编排，所有作答、代码草稿与学习笔记自动保存在本地浏览器。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePractice({ status: 'ALL', module: 'ALL' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>开始刷题练习</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onStartRandomSet(10)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>随机抽 10 题</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 Primary KPI Cards */}
      <section aria-label="核心学习指标" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-slate-500">总题量</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">{stats.total}</span>
            <span className="text-xs text-slate-500">道独立原创题</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 tabular-nums">
            Python 600 · Git 150 · HTTP 250
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-slate-500">已做题数</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">
              {stats.attemptedCount}
            </span>
            <span className="text-xs text-slate-500 tabular-nums">/ {stats.total}</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 tabular-nums">
            待复习 {stats.toReviewCount} · 已收藏 {stats.bookmarkedCount}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-slate-500">客观题正确率</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">
              {stats.accuracyRate}%
            </span>
            <span className="text-xs text-slate-500 tabular-nums">
              ({stats.objectiveCorrect}/{stats.objectiveAttempted})
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600 tabular-nums">
            错题本当前 {stats.wrongBookCount} 题
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div className="text-xs font-medium text-slate-500">已掌握率</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">
              {stats.masteryRate}%
            </span>
            <span className="text-xs text-slate-500 tabular-nums">
              ({stats.masteredCount}/{stats.total})
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-500 tabular-nums">
            16 天计划完成 {donePlanTasks}/{totalPlanTasks} 项 ({planPercent}%)
          </div>
        </div>
      </section>

      {/* Module Progress & Today's Focus Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Module Breakdown (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">三大核心模块进度</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  点击任意模块直接进入对应题库筛选视图
                </p>
              </div>
              <button
                type="button"
                onClick={onStartWrongPractice}
                className="text-xs font-medium text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                错题重练 ({stats.wrongBookCount}) →
              </button>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {stats.moduleBreakdown.map((m) => {
                const attemptedPct = m.total > 0 ? Math.round((m.attempted / m.total) * 100) : 0;
                const masteredPct = m.total > 0 ? Math.round((m.mastered / m.total) * 100) : 0;
                return (
                  <div key={m.module} className="py-4 first:pt-3 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <button
                        type="button"
                        onClick={() => onNavigatePractice({ module: m.module, topic: 'ALL' })}
                        className="text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors cursor-pointer"
                      >
                        {m.module === 'HTTP' ? 'HTTP / REST / API' : m.module}
                      </button>
                      <div className="text-xs text-slate-600 tabular-nums flex items-center gap-3">
                        <span>
                          已做 {m.attempted}/{m.total} ({attemptedPct}%)
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>掌握 {m.mastered} ({masteredPct}%)</span>
                        <span aria-hidden="true">·</span>
                        <span>正确率 {m.accuracyRate}%</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-sky-600 transition-all duration-200"
                        style={{ width: `${attemptedPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePractice({ status: '待复习' })}
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              待复习队列 ({stats.toReviewCount})
            </button>
            <button
              type="button"
              onClick={() => onNavigatePractice({ onlyBookmarked: true, status: 'ALL' })}
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              收藏夹 ({stats.bookmarkedCount})
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('interview')}
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              进入面试模拟模式
            </button>
          </div>
        </div>

        {/* Right: Current Study Day Focus (5 cols) */}
        {currentFocusDay && (
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs font-medium text-sky-700">当前冲刺推荐节点</div>
                  <h2 className="text-lg font-semibold text-slate-900 mt-0.5">
                    {currentFocusDay.title}
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                  {currentFocusDay.date} · {currentFocusDay.totalHours}h
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">今日核心目标</div>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {currentFocusDay.goals.map((g, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 text-xs text-slate-500 leading-relaxed">
                练习要求：{currentFocusDay.practiceTarget}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigatePractice({
                    studyDate: currentFocusDay.date,
                    module: 'ALL',
                    topic: 'ALL',
                    status: 'ALL',
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>刷 {currentFocusDay.date} 题目</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('plan')}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                打开 16 天任务清单
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Question Type Distribution Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">题型分布与完成度明细</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              包含客观自动判分（单选、多选、判断、填空、代码阅读）与主观实战练习（编程、场景分析、面试口述）
            </p>
          </div>
        </div>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">题型</th>
                <th className="py-2.5 px-4 text-right">总题数</th>
                <th className="py-2.5 px-4 text-right">已做</th>
                <th className="py-2.5 px-4 text-right">已掌握</th>
                <th className="py-2.5 pl-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.typeBreakdown.map((row) => (
                <tr key={row.type} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 pr-4 font-medium text-slate-800">{row.type}</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                    {row.total}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                    {row.attempted}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                    {row.mastered}
                  </td>
                  <td className="py-2.5 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigatePractice({ type: row.type, status: 'ALL' })}
                      className="text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
                    >
                      去练习
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Progress Backup, Import/Export & Windows Offline Package */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-base font-semibold text-slate-900">
              学习进度备份与 Windows 本地离线运行
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              所有作答记录、错题本、代码草稿与 16 天计划勾选状态默认保存在本地浏览器 <code className="px-1 py-0.5 rounded bg-slate-100 font-mono text-xs">localStorage</code>。建议定期导出 JSON 备份；在 Windows 电脑上可下载离线包解压后直接双击 <code className="px-1 py-0.5 rounded bg-slate-100 font-mono text-xs">刷题作战室/index.html</code> 离线使用，无需安装 Python 或 Node.js。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onExportProgress}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>导出进度 JSON</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
              aria-label="选择进度 JSON 文件导入"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>导入进度 JSON</span>
            </button>

            <a
              href="/刷题作战室.zip"
              download="刷题作战室.zip"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>下载 Windows 离线包 (.zip)</span>
            </a>

            {!confirmResetOpen ? (
              <button
                type="button"
                onClick={() => onSetConfirmResetOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>清空本地进度</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">
                <span className="text-xs text-rose-800 font-medium">确认清空全部作答与笔记？</span>
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="px-2.5 py-1 rounded bg-rose-600 text-white text-xs font-medium hover:bg-rose-700 cursor-pointer"
                >
                  确认清空
                </button>
                <button
                  type="button"
                  onClick={() => onSetConfirmResetOpen(false)}
                  className="px-2 py-1 rounded text-xs text-slate-600 hover:bg-white cursor-pointer"
                >
                  取消
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
