import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, Trash2 } from 'lucide-react';
import type { Question, QuestionModule } from '../types/question';
import type { QuestionUserRecord } from '../utils/practiceEngine';

interface WrongBookViewProps {
  questions: Question[];
  records: Record<string, QuestionUserRecord>;
  onStartWrongPractice: (moduleFilter: 'ALL' | QuestionModule) => void;
  onOpenQuestion: (questionId: string) => void;
  onToggleFlag: (
    questionId: string,
    flag: 'mastered' | 'toReview' | 'bookmarked' | 'removeFromWrongBook',
  ) => void;
}

export const WrongBookView: React.FC<WrongBookViewProps> = ({
  questions,
  records,
  onStartWrongPractice,
  onOpenQuestion,
  onToggleFlag,
}) => {
  const [moduleFilter, setModuleFilter] = useState<'ALL' | QuestionModule>('ALL');

  const wrongList = useMemo(() => {
    return questions.filter((q) => {
      const rec = records[q.id];
      if (!rec || !(rec.inWrongBook || rec.isCorrect === false)) return false;
      if (moduleFilter !== 'ALL' && q.module !== moduleFilter) return false;
      return true;
    });
  }, [questions, records, moduleFilter]);

  return (
    <div className="space-y-6">
      {/* Header Toolbar */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">错题本与重练队列</h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            所有做错过的客观题会自动收入错题本；点击“开始错题重练”按序刷完，答对后自动移出，或手动标记为已掌握。
          </p>
        </div>
        <button
          type="button"
          disabled={wrongList.length === 0}
          onClick={() => onStartWrongPractice(moduleFilter)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="w-4 h-4" />
          <span>开始错题重练 ({wrongList.length} 题)</span>
        </button>
      </section>

      {/* Module Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(['ALL', 'Python', 'Git', 'HTTP'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModuleFilter(m)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                moduleFilter === m ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m === 'ALL' ? '全部模块' : m}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-500">
          当前筛选错题数：{wrongList.length}
        </div>
      </div>

      {/* Wrong Questions List */}
      {wrongList.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <h2 className="text-base font-semibold text-slate-900">当前没有错题记录</h2>
          <p className="text-sm text-slate-500">
            去“刷题练习”挑战客观题或代码阅读题；若遇到做错的题目，这里会自动归档并支持一键重练。
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {wrongList.map((q) => {
            const rec = records[q.id]!;
            const userAnsText = Array.isArray(rec.userAnswer)
              ? rec.userAnswer.join(', ')
              : rec.userAnswer || '未记录';
            const expectedText = Array.isArray(q.answer) ? q.answer.join(', ') : String(q.answer);

            return (
              <div key={q.id} className="p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-900">{q.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.module}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-rose-700 font-medium font-mono tabular-nums">
                      累计错 {rec.wrongCount} 次
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{q.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                    <span>
                      上次作答：<code className="font-mono text-rose-700">{userAnsText}</code>
                    </span>
                    <span>
                      标准答案：<code className="font-mono text-emerald-700">{expectedText}</code>
                    </span>
                  </div>
                  {rec.notes && (
                    <div className="text-xs text-slate-500 pt-1">笔记：{rec.notes}</div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenQuestion(q.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 cursor-pointer"
                  >
                    <span>单题重做</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFlag(q.id, 'mastered')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>标记已掌握</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFlag(q.id, 'removeFromWrongBook')}
                    aria-label={`将 ${q.id} 移出错题本`}
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-slate-200 text-xs text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>移出</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
