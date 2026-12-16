import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronRight, Clock, Eye, EyeOff, Play, RotateCcw } from 'lucide-react';
import type { Question, QuestionModule } from '../types/question';
import type { InterviewSelfRecord } from '../utils/practiceEngine';
import { drawInterviewSimulationSet } from '../utils/practiceEngine';
import { RichText } from './RichText';

interface InterviewModeViewProps {
  questions: Question[];
  interviewSelfScores: Record<string, InterviewSelfRecord>;
  onSaveInterviewScore: (
    questionId: string,
    record: Omit<InterviewSelfRecord, 'updatedAt'>,
  ) => void;
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const InterviewModeView: React.FC<InterviewModeViewProps> = ({
  questions,
  interviewSelfScores,
  onSaveInterviewScore,
}) => {
  const [moduleFilter, setModuleFilter] = useState<'ALL' | QuestionModule>('ALL');
  const [count, setCount] = useState<number>(5);
  const [includeScenario, setIncludeScenario] = useState<boolean>(true);
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [draftText, setDraftText] = useState<string>('');
  const [showRubric, setShowRubric] = useState<boolean>(false);
  const [checkedPoints, setCheckedPoints] = useState<string[]>([]);
  const [savedNotice, setSavedNotice] = useState<string>('');
  const [sessionFinished, setSessionFinished] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const activeQ = sessionQuestions[currentIdx];

  const loadQuestionState = (q: Question | undefined) => {
    if (!q) return;
    const existing = interviewSelfScores[q.id];
    setDraftText(existing?.selfNote ?? '');
    setCheckedPoints(existing?.checkedPoints ?? []);
    setShowRubric(false);
    setSavedNotice('');
  };

  const handleStartSession = () => {
    const drawn = drawInterviewSimulationSet(questions, moduleFilter, count, includeScenario);
    setSessionQuestions(drawn);
    setCurrentIdx(0);
    setElapsedSec(0);
    setSessionFinished(false);
    setIsRunning(drawn.length > 0);
    loadQuestionState(drawn[0]);
  };

  const getKeyPointsForQuestion = (q: Question): string[] => {
    if (q.interviewRubric?.keyPoints?.length) return q.interviewRubric.keyPoints;
    return [q.objective, q.scenario, q.interviewQuestion].filter(Boolean);
  };

  const computeScorePercent = (q: Question, selected: string[]): number => {
    const pts = getKeyPointsForQuestion(q);
    if (pts.length === 0) return selected.length > 0 ? 100 : 0;
    return Math.round((selected.length / pts.length) * 100);
  };

  const handleSaveCurrent = () => {
    if (!activeQ) return;
    const score = computeScorePercent(activeQ, checkedPoints);
    onSaveInterviewScore(activeQ.id, {
      score,
      checkedPoints,
      selfNote: draftText,
    });
    setSavedNotice(`已保存本题自评得分：${score}%`);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleNextOrFinish = () => {
    if (activeQ) {
      const score = computeScorePercent(activeQ, checkedPoints);
      onSaveInterviewScore(activeQ.id, {
        score,
        checkedPoints,
        selfNote: draftText,
      });
    }
    if (currentIdx + 1 < sessionQuestions.length) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      loadQuestionState(sessionQuestions[nextIdx]);
    } else {
      setIsRunning(false);
      setSessionFinished(true);
    }
  };

  const toggleKeyPoint = (pt: string) => {
    setCheckedPoints((prev) =>
      prev.includes(pt) ? prev.filter((item) => item !== pt) : [...prev, pt],
    );
  };

  // Setup screen before starting or after finishing
  if (sessionQuestions.length === 0 || sessionFinished) {
    const avgScore =
      sessionQuestions.length > 0
        ? Math.round(
            sessionQuestions.reduce(
              (acc, q) => acc + (interviewSelfScores[q.id]?.score ?? 0),
              0,
            ) / sessionQuestions.length,
          )
        : 0;

    return (
      <div className="space-y-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">后端求职面试模拟模式</h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              从 50 道深度面试口述题（及可选 100 道场景故障分析题）中随机抽取指定题数，计时口述或写下答题提纲，对照评分要点清单逐条自评打分。
            </p>
          </div>

          {sessionFinished && sessionQuestions.length > 0 && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>本轮面试模拟已完成</span>
              </div>
              <div className="text-xs sm:text-sm text-emerald-800 font-mono tabular-nums">
                完成题数：{sessionQuestions.length} 题 · 总用时：{formatClock(elapsedSec)} · 本轮平均要点命中率：{avgScore}%
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label htmlFor="iv-module" className="block text-xs font-medium text-slate-600 mb-1.5">
                考察模块范围
              </label>
              <select
                id="iv-module"
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value as 'ALL' | QuestionModule)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="ALL">全部模块混合考察</option>
                <option value="Python">Python 专项</option>
                <option value="Git">Git 协作专项</option>
                <option value="HTTP">HTTP / REST / API 专项</option>
              </select>
            </div>

            <div>
              <label htmlFor="iv-count" className="block text-xs font-medium text-slate-600 mb-1.5">
                抽取题数
              </label>
              <select
                id="iv-count"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value={3}>3 题（快速热身 · 约 10 分钟）</option>
                <option value={5}>5 题（标准一面 · 约 20 分钟）</option>
                <option value={10}>10 题（深度加面 · 约 40 分钟）</option>
              </select>
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeScenario}
                  onChange={(e) => setIncludeScenario(e.target.checked)}
                  className="rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                />
                <span>同时纳入项目场景分析题</span>
              </label>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={handleStartSession}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{sessionFinished ? '再抽一轮模拟面试' : '开始面试模拟'}</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  const keyPoints = getKeyPointsForQuestion(activeQ);
  const currentScore = computeScorePercent(activeQ, checkedPoints);

  return (
    <div className="space-y-6">
      {/* Live Interview Header Strip */}
      <section className="bg-white border border-slate-200 rounded-xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm">
          <span className="font-semibold text-slate-900">
            面试模拟进行中
          </span>
          <span className="font-mono tabular-nums text-slate-600">
            第 {currentIdx + 1} / {sessionQuestions.length} 题
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-slate-700">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>{formatClock(elapsedSec)}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsRunning(false);
            setSessionQuestions([]);
            setSessionFinished(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>结束并重新配置</span>
        </button>
      </section>

      {/* Active Interview Question Card */}
      <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
          <span className="font-mono font-semibold text-slate-900">{activeQ.id}</span>
          <span aria-hidden="true">·</span>
          <span>{activeQ.module}</span>
          <span aria-hidden="true">·</span>
          <span>{activeQ.topic}</span>
          <span aria-hidden="true">·</span>
          <span>{activeQ.type}</span>
          <span aria-hidden="true">·</span>
          <span>{activeQ.difficulty}</span>
        </div>

        <h2 className="text-xl font-bold text-slate-900">{activeQ.title}</h2>
        <RichText text={activeQ.prompt} className="text-sm sm:text-[15px]" />

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label htmlFor="iv-draft" className="block text-xs font-semibold text-slate-700">
            先开口口述，或在此快速记录你的回答提纲（不要先偷看评分要点）
          </label>
          <textarea
            id="iv-draft"
            rows={5}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="建议按“结论一句话 -> 核心原理/源码机制 -> Inventory_Manager_test 实际场景 -> 边界与追问”作答..."
            className="w-full rounded-lg border border-slate-300 bg-white text-slate-900 p-3.5 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowRubric((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            {showRubric ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showRubric ? '收起评分标准与参考口述' : '核对评分要点与参考答案'}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveCurrent}
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            保存本题自评 ({currentScore}%)
          </button>

          <button
            type="button"
            onClick={handleNextOrFinish}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 ml-auto cursor-pointer"
          >
            <span>{currentIdx + 1 < sessionQuestions.length ? '保存并进入下一题' : '完成本轮面试'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {savedNotice && (
          <div role="status" className="text-xs font-medium text-emerald-700">
            {savedNotice}
          </div>
        )}

        {/* Rubric & Self-Scoring Checklist */}
        {showRubric && (
          <section className="pt-5 border-t border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                勾选你刚才真正讲清楚的得分要点：
              </h3>
              <span className="text-xs font-mono tabular-nums font-semibold text-sky-700">
                当前要点命中：{checkedPoints.length}/{keyPoints.length} ({currentScore}%)
              </span>
            </div>

            <div className="space-y-2">
              {keyPoints.map((pt, i) => {
                const checked = checkedPoints.includes(pt);
                return (
                  <label
                    key={i}
                    className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs sm:text-sm cursor-pointer ${
                      checked ? 'border-emerald-300 bg-emerald-50/70' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleKeyPoint(pt)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                    />
                    <span className="text-slate-800">{pt}</span>
                  </label>
                );
              })}
            </div>

            {activeQ.interviewRubric?.structure && (
              <div className="text-xs text-slate-700">
                <span className="font-semibold text-slate-900">建议回答结构：</span>
                {activeQ.interviewRubric.structure.join(' → ')}
              </div>
            )}

            <div className="space-y-1">
              <div className="text-xs font-semibold text-slate-500">高分参考示范回答</div>
              <div className="text-xs sm:text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed">
                {activeQ.interviewRubric?.sampleAnswer ?? String(activeQ.answer)}
              </div>
            </div>

            <div className="text-xs text-slate-700">
              <span className="font-semibold text-slate-900">追问延伸：</span>
              {activeQ.interviewQuestion}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
