import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import type { Question, StudyDay } from '../types/question';
import type { QuestionUserRecord } from '../utils/practiceEngine';
import { getDayCompletion } from '../utils/practiceEngine';

interface StudyPlanViewProps {
  studyPlan: StudyDay[];
  questions: Question[];
  records: Record<string, QuestionUserRecord>;
  completedPlanTasks: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
  onJumpToDayQuestions: (date: string) => void;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  studyPlan,
  questions,
  records,
  completedPlanTasks,
  onToggleTask,
  onJumpToDayQuestions,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(studyPlan[0]?.date ?? '12月16日');
  const [openInterviewIdx, setOpenInterviewIdx] = useState<Record<number, boolean>>({});

  const selectedDay = useMemo(
    () => studyPlan.find((d) => d.date === selectedDate) ?? studyPlan[0],
    [studyPlan, selectedDate],
  );

  const dayStatsMap = useMemo(() => {
    const map = new Map<string, { totalQ: number; doneQ: number }>();
    for (const d of studyPlan) {
      map.set(d.date, { totalQ: 0, doneQ: 0 });
    }
    for (const q of questions) {
      const entry = map.get(q.studyDate);
      if (entry) {
        entry.totalQ += 1;
        if (records[q.id]?.attempts > 0) entry.doneQ += 1;
      }
    }
    return map;
  }, [studyPlan, questions, records]);

  if (!selectedDay) return null;

  const dayComp = getDayCompletion(selectedDay, completedPlanTasks);
  const qStats = dayStatsMap.get(selectedDay.date) ?? { totalQ: 0, doneQ: 0 };

  const totalPlanTasks = studyPlan.reduce((acc, d) => acc + d.tasks.length, 0);
  const donePlanTasks = studyPlan.reduce(
    (acc, d) => acc + getDayCompletion(d, completedPlanTasks).done,
    0,
  );

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">16 天求职冲刺每日任务清单</h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            每天按 8 小时结构化推进：知识背诵与输入 · 独立编码 · Inventory_Manager_test 项目实践 · 刷题与面试 · 累计复习
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs text-slate-500">总清单进度</div>
          <div className="text-xl font-bold text-slate-900 font-mono tabular-nums">
            {donePlanTasks} / {totalPlanTasks}
          </div>
        </div>
      </section>

      {/* Main Split: 16-day selector (left) + Selected Day Details (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 items-start">
        {/* Day Selector List */}
        <aside aria-label="16天学习日历" className="bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
          {studyPlan.map((d) => {
            const comp = getDayCompletion(d, completedPlanTasks);
            const isSelected = d.date === selectedDay.date;
            return (
              <button
                key={d.date}
                type="button"
                onClick={() => {
                  setSelectedDate(d.date);
                  setOpenInterviewIdx({});
                }}
                className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                  isSelected ? 'bg-sky-50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={`font-mono font-semibold ${isSelected ? 'text-sky-700' : 'text-slate-700'}`}>
                    Day {String(d.dayNumber).padStart(2, '0')} · {d.date}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {comp.done}/{comp.total}
                  </span>
                </div>
                <div className="mt-1 text-xs font-medium text-slate-900 truncate">{d.title.replace(/^Day \d+ · /, '')}</div>
              </button>
            );
          })}
        </aside>

        {/* Selected Day Card */}
        <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="text-xs text-slate-500">
                {selectedDay.date} · 重点模块：{selectedDay.focusModules.join(' / ')} · 总时长{' '}
                <span className="font-mono tabular-nums">{selectedDay.totalHours}h</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-1">{selectedDay.title}</h2>
            </div>

            <button
              type="button"
              onClick={() => onJumpToDayQuestions(selectedDay.date)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                进入当日刷题 ({qStats.doneQ}/{qStats.totalQ} 题)
              </span>
            </button>
          </div>

          {/* Interactive 8h Task Checklist */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">当日 8 小时执行任务（勾选自动保存）</h3>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                完成 {dayComp.done}/{dayComp.total} ({dayComp.percent}%)
              </span>
            </div>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {selectedDay.tasks.map((task) => {
                const checked = Boolean(completedPlanTasks[task.id]);
                return (
                  <label
                    key={task.id}
                    className={`flex items-start gap-3 px-4 py-3 text-sm transition-colors cursor-pointer ${
                      checked ? 'bg-slate-50/70' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleTask(task.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-slate-800">{task.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{task.hours} 小时</span>
                      </div>
                      <div className={`mt-0.5 leading-relaxed ${checked ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {task.label}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Study Content Sections separated by clean hairlines */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">学习目标</h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {selectedDay.goals.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">核心必背知识点</h3>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700">
                {selectedDay.mustKnow.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">独立编码任务</h3>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700">
                {selectedDay.codingTasks.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">项目实战任务（Inventory_Manager_test）</h3>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700">
                {selectedDay.projectTasks.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">累计复习动作</h3>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700">
                {selectedDay.reviewTasks.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">当日验收标准</h3>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700">
                {selectedDay.acceptanceCriteria.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 pt-1">练习指标：{selectedDay.practiceTarget}</p>
            </div>
          </div>

          {/* Daily Interview Self-Check Questions */}
          <section className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">当日面试口述抽查题</h3>
            <div className="space-y-3">
              {selectedDay.interviewQuestions.map((iq, idx) => {
                const isOpen = Boolean(openInterviewIdx[idx]);
                return (
                  <div key={idx} className="border border-slate-200 rounded-lg p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="text-sm font-medium text-slate-900 leading-snug">
                        {idx + 1}. {iq.question}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenInterviewIdx((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{isOpen ? '收起要点' : '展开要点'}</span>
                        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {isOpen && (
                      <div className="pt-2 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-700">
                        <div>
                          <span className="font-semibold text-slate-900">回答要点：</span>
                          {iq.keyPoints.join('；')}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-900">参考口述：</span>
                          {iq.sampleAnswer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
