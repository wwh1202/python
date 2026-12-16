import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Save,
} from 'lucide-react';
import type { Question } from '../types/question';
import type { QuestionUserRecord } from '../utils/practiceEngine';
import { getQuestionDerivedStatus, isObjectiveQuestion } from '../utils/practiceEngine';
import { RichText } from './RichText';

interface QuestionDetailViewProps {
  question: Question;
  record?: QuestionUserRecord;
  currentIndex: number;
  totalFiltered: number;
  onPrev: () => void;
  onNext: () => void;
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

export const QuestionDetailView: React.FC<QuestionDetailViewProps> = ({
  question,
  record,
  currentIndex,
  totalFiltered,
  onPrev,
  onNext,
  onSubmitObjective,
  onSaveWork,
  onToggleFlag,
}) => {
  const [singleChoice, setSingleChoice] = useState<string>('');
  const [multiChoice, setMultiChoice] = useState<string[]>([]);
  const [textInput, setTextInput] = useState<string>('');
  const [codeDraft, setCodeDraft] = useState<string>('');
  const [subjectiveDraft, setSubjectiveDraft] = useState<string>('');
  const [notesDraft, setNotesDraft] = useState<string>('');
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [showRefCode, setShowRefCode] = useState<boolean>(false);
  const [localSavedHint, setLocalSavedHint] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');

  // Sync local input drafts when switching question or external record reset
  useEffect(() => {
    setValidationError('');
    setLocalSavedHint('');
    setShowRefCode(false);

    if (question.type === '多选题') {
      setMultiChoice(Array.isArray(record?.userAnswer) ? record.userAnswer : []);
      setSingleChoice('');
      setTextInput('');
    } else if (question.options && question.options.length > 0) {
      setSingleChoice(typeof record?.userAnswer === 'string' ? record.userAnswer : '');
      setMultiChoice([]);
      setTextInput('');
    } else if (isObjectiveQuestion(question)) {
      setTextInput(typeof record?.userAnswer === 'string' ? record.userAnswer : '');
      setSingleChoice('');
      setMultiChoice([]);
    } else {
      setSingleChoice('');
      setMultiChoice([]);
      setTextInput('');
    }

    setCodeDraft(record?.codeDraft ?? '');
    setSubjectiveDraft(record?.subjectiveAnswer ?? '');
    setNotesDraft(record?.notes ?? '');
    setShowExplanation(Boolean(record && record.attempts > 0));
  }, [question.id, record?.attempts]);

  const statusText = getQuestionDerivedStatus(record);
  const isObj = isObjectiveQuestion(question);
  const hasChoices = Boolean(question.options && question.options.length > 0);

  const toggleMultiOption = (key: string) => {
    setValidationError('');
    setMultiChoice((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key].sort(),
    );
  };

  const handleObjectiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    if (question.type === '多选题') {
      if (multiChoice.length === 0) {
        setValidationError('请至少选择一个选项后再提交判分。');
        return;
      }
      onSubmitObjective(question, multiChoice);
      setShowExplanation(true);
      return;
    }

    if (hasChoices) {
      if (!singleChoice) {
        setValidationError('请先选择一个选项后再提交判分。');
        return;
      }
      onSubmitObjective(question, singleChoice);
      setShowExplanation(true);
      return;
    }

    if (!textInput.trim()) {
      setValidationError('请先填写你的答案后再提交判分。');
      return;
    }
    onSubmitObjective(question, textInput);
    setShowExplanation(true);
  };

  const handleSaveSubjectiveOrCode = (markAttempted: boolean) => {
    if (question.type === '编程题') {
      onSaveWork(question.id, { codeDraft, notes: notesDraft, markAttempted });
    } else {
      onSaveWork(question.id, { subjectiveAnswer: subjectiveDraft, notes: notesDraft, markAttempted });
    }
    setLocalSavedHint(markAttempted ? '已保存作答并计入已做' : '草稿已保存');
    setTimeout(() => setLocalSavedHint(''), 2500);
  };

  const handleSaveNotesOnly = () => {
    onSaveWork(question.id, { notes: notesDraft });
    setLocalSavedHint('学习笔记已保存');
    setTimeout(() => setLocalSavedHint(''), 2500);
  };

  const expectedAnswerDisplay = Array.isArray(question.answer)
    ? question.answer.join(', ')
    : String(question.answer);

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
      {/* Clean unboxed metadata header + Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-mono font-semibold text-slate-900">{question.id}</span>
          <span aria-hidden="true">·</span>
          <span>{question.module}</span>
          <span aria-hidden="true">·</span>
          <span>{question.topic}</span>
          <span aria-hidden="true">·</span>
          <span>{question.type}</span>
          <span aria-hidden="true">·</span>
          <span>{question.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{question.studyDate}</span>
          <span aria-hidden="true">·</span>
          <span
            className={
              statusText === '已掌握'
                ? 'text-emerald-700 font-semibold'
                : statusText === '错误'
                  ? 'text-rose-700 font-semibold'
                  : statusText === '待复习'
                    ? 'text-amber-700 font-semibold'
                    : 'text-slate-600 font-medium'
            }
          >
            状态：{statusText}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-slate-500 font-mono tabular-nums mr-1">
            {currentIndex + 1} / {totalFiltered}
          </span>
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex <= 0}
            aria-label="上一题"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>上一题</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex >= totalFiltered - 1}
            aria-label="下一题"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>下一题</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Title & Prompt */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 leading-snug">{question.title}</h2>
        <RichText text={question.prompt} className="text-sm sm:text-[15px]" />
      </div>

      {/* Action Flag Toolbar */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => onToggleFlag(question.id, 'mastered')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
            record?.mastered
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{record?.mastered ? '已掌握（点击取消）' : '标记已掌握'}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFlag(question.id, 'toReview')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
            record?.toReview
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{record?.toReview ? '待复习中（点击取消）' : '标记待复习'}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFlag(question.id, 'bookmarked')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
            record?.bookmarked
              ? 'bg-sky-50 border-sky-300 text-sky-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{record?.bookmarked ? '已收藏' : '收藏题目'}</span>
        </button>

        {record?.inWrongBook && (
          <button
            type="button"
            onClick={() => onToggleFlag(question.id, 'removeFromWrongBook')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-xs font-medium text-rose-800 hover:bg-rose-100 transition-colors cursor-pointer"
          >
            <span>移出错题本</span>
          </button>
        )}
      </div>

      {/* Interactive Answer Area */}
      {isObj ? (
        <form onSubmit={handleObjectiveSubmit} className="space-y-4 pt-2 border-t border-slate-100">
          {hasChoices && question.options ? (
            <div className="space-y-2.5" role={question.type === '多选题' ? 'group' : 'radiogroup'} aria-label="题目选项">
              {question.options.map((opt) => {
                const isSelected =
                  question.type === '多选题'
                    ? multiChoice.includes(opt.key)
                    : singleChoice === opt.key;
                return (
                  <label
                    key={opt.key}
                    className={`flex items-start gap-3 p-3.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50/70 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type={question.type === '多选题' ? 'checkbox' : 'radio'}
                      name={`q-opt-${question.id}`}
                      value={opt.key}
                      checked={isSelected}
                      onChange={() => {
                        setValidationError('');
                        if (question.type === '多选题') {
                          toggleMultiOption(opt.key);
                        } else {
                          setSingleChoice(opt.key);
                        }
                      }}
                      className="mt-1 h-4 w-4 text-sky-600 border-slate-300 focus:ring-sky-600"
                    />
                    <span className="font-mono font-semibold text-slate-900 shrink-0">
                      {opt.key}.
                    </span>
                    <span className="leading-relaxed break-words">{opt.text}</span>
                  </label>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor={`text-ans-${question.id}`} className="block text-xs font-semibold text-slate-700">
                {question.type === '代码阅读题' ? '填写程序运行输出结果' : '填写填空题答案'}
              </label>
              <input
                id={`text-ans-${question.id}`}
                type="text"
                value={textInput}
                onChange={(e) => {
                  setValidationError('');
                  setTextInput(e.target.value);
                }}
                placeholder={
                  question.type === '代码阅读题'
                    ? '输入代码的最终输出（如 [1, 2, 3] 或 KeyError）'
                    : '输入关键语法、关键字或答案'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
              />
            </div>
          )}

          {validationError && (
            <div role="alert" className="flex items-center gap-2 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              {record && record.attempts > 0 ? '重新提交判分' : '提交判分'}
            </button>
            <button
              type="button"
              onClick={() => setShowExplanation((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {showExplanation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showExplanation ? '收起解析' : '查看参考答案与解析'}</span>
            </button>
          </div>

          {record && record.attempts > 0 && record.isCorrect !== undefined && (
            <div
              role="status"
              className={`rounded-lg border px-4 py-3 text-sm ${
                record.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  {record.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-700" />
                  )}
                  <span>{record.isCorrect ? '回答正确' : '回答有误（已加入错题本）'}</span>
                </span>
                <span className="text-xs font-mono tabular-nums">
                  累计尝试 {record.attempts} 次 · 错误 {record.wrongCount} 次
                </span>
              </div>
              <div className="mt-1.5 text-xs space-x-4">
                <span>
                  你的作答：<strong className="font-mono">{Array.isArray(record.userAnswer) ? record.userAnswer.join(', ') : record.userAnswer}</strong>
                </span>
                <span>
                  标准答案：<strong className="font-mono">{expectedAnswerDisplay}</strong>
                </span>
              </div>
            </div>
          )}
        </form>
      ) : (
        <div className="space-y-5 pt-2 border-t border-slate-100">
          {/* Coding Specification if 编程题 */}
          {question.codingSpec && (
            <div className="space-y-3 text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="font-semibold text-slate-900">编程规格与验收标准</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
                <div>
                  <span className="font-semibold text-slate-900">输入要求：</span>
                  {question.codingSpec.inputReq}
                </div>
                <div>
                  <span className="font-semibold text-slate-900">输出要求：</span>
                  {question.codingSpec.outputReq}
                </div>
                <div className="md:col-span-2">
                  <span className="font-semibold text-slate-900">边界约束：</span>
                  {question.codingSpec.constraints}
                </div>
                <div className="md:col-span-2">
                  <span className="font-semibold text-slate-900">输入输出示例：</span>
                  <code className="font-mono text-slate-800">{question.codingSpec.example}</code>
                </div>
              </div>
              {question.codingSpec.testCases.length > 0 && (
                <div className="pt-2 border-t border-slate-200 space-y-1">
                  <div className="text-xs font-semibold text-slate-800">核心测试用例</div>
                  <ul className="space-y-1 text-xs font-mono text-slate-700">
                    {question.codingSpec.testCases.map((tc, idx) => (
                      <li key={idx}>
                        输入: {tc.input} → 期望: {tc.expected}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {question.codingSpec.acceptanceCriteria.length > 0 && (
                <div className="pt-2 border-t border-slate-200">
                  <div className="text-xs font-semibold text-slate-800 mb-1">验收要点</div>
                  <ul className="list-disc list-inside text-xs text-slate-600 space-y-0.5">
                    {question.codingSpec.acceptanceCriteria.map((ac, idx) => (
                      <li key={idx}>{ac}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Interview Rubric preview if 面试口述题 */}
          {question.interviewRubric && showExplanation && (
            <div className="space-y-3 text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="font-semibold text-slate-900">面试回答结构与得分要点</div>
              <div className="space-y-2 text-xs text-slate-700">
                <div>
                  <span className="font-semibold text-slate-900">推荐答题框架：</span>
                  {question.interviewRubric.structure.join(' → ')}
                </div>
                <div>
                  <div className="font-semibold text-slate-900 mb-1">核心得分点：</div>
                  <ul className="list-disc list-inside space-y-0.5">
                    {question.interviewRubric.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-slate-900 mb-1">高频踩坑提醒：</div>
                  <ul className="list-disc list-inside space-y-0.5 text-rose-800">
                    {question.interviewRubric.commonMistakes.map((cm, i) => (
                      <li key={i}>{cm}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Code Editor or Subjective Answer Textarea */}
          {question.type === '编程题' ? (
            <div className="space-y-2">
              <label htmlFor={`code-draft-${question.id}`} className="block text-xs font-semibold text-slate-700">
                你的 Python 代码实现草稿（自动保存至浏览器本地）
              </label>
              <textarea
                id={`code-draft-${question.id}`}
                rows={9}
                value={codeDraft}
                onChange={(e) => setCodeDraft(e.target.value)}
                placeholder="# 在此编写你的 Python 函数或类实现，或粘入 Inventory_Manager_test 验证代码..."
                className="w-full rounded-lg border border-slate-300 bg-slate-950 text-slate-100 p-3.5 text-[13px] leading-6 font-mono focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor={`subj-draft-${question.id}`} className="block text-xs font-semibold text-slate-700">
                {question.type === '面试口述题' ? '你的口述要点提纲' : '你的故障分析 / 方案拆解'}
              </label>
              <textarea
                id={`subj-draft-${question.id}`}
                rows={6}
                value={subjectiveDraft}
                onChange={(e) => setSubjectiveDraft(e.target.value)}
                placeholder="先写下你的排查思路、核心原因或口述要点，再展开参考答案自查..."
                className="w-full rounded-lg border border-slate-300 bg-white text-slate-900 p-3.5 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleSaveSubjectiveOrCode(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{question.type === '编程题' ? '保存代码草稿并标记已练' : '保存作答并标记已练'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowExplanation((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {showExplanation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showExplanation ? '收起参考答案与解析' : '查看参考答案与解析'}</span>
            </button>
            {question.referenceCode && (
              <button
                type="button"
                onClick={() => setShowRefCode((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>{showRefCode ? '隐藏参考代码' : '查看参考代码'}</span>
              </button>
            )}
            {localSavedHint && (
              <span role="status" className="text-xs font-medium text-emerald-700">
                {localSavedHint}
              </span>
            )}
          </div>

          {showRefCode && question.referenceCode && (
            <div className="rounded-lg border border-slate-200 bg-slate-900 text-slate-100 overflow-x-auto">
              <div className="px-3.5 py-1.5 text-xs font-mono text-slate-400 border-b border-slate-800 bg-slate-950/60">
                参考实现代码
              </div>
              <pre className="p-4 text-[13px] leading-6 font-mono overflow-x-auto">
                <code>{question.referenceCode}</code>
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Detailed Explanation Panel */}
      {showExplanation && (
        <section className="pt-5 border-t border-slate-200 space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-500">标准参考答案</div>
            <div className="text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
              {expectedAnswerDisplay}
            </div>
          </div>

          {question.codingSpec?.approach && (
            <div className="space-y-1">
              <div className="text-xs font-semibold text-slate-500">实现思路</div>
              <p className="text-sm text-slate-700 leading-relaxed">{question.codingSpec.approach}</p>
            </div>
          )}

          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-500">详细解析</div>
            <RichText text={question.explanation} className="text-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-slate-500">考察目标</div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{question.objective}</p>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-semibold text-slate-500">项目场景映射</div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{question.scenario}</p>
            </div>
          </div>

          <div className="pt-2 space-y-1">
            <div className="text-xs font-semibold text-slate-500">面试追问延伸</div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {question.interviewQuestion}
            </p>
          </div>

          <div className="text-xs text-slate-500 pt-1">来源：{question.source}</div>
        </section>
      )}

      {/* Personal Study Notes */}
      <section className="pt-5 border-t border-slate-100 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={`notes-${question.id}`} className="text-xs font-semibold text-slate-700">
            个人学习笔记 / 错因记录
          </label>
          <button
            type="button"
            onClick={handleSaveNotesOnly}
            className="text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
          >
            保存笔记
          </button>
        </div>
        <textarea
          id={`notes-${question.id}`}
          rows={2}
          value={notesDraft}
          onChange={(e) => setNotesDraft(e.target.value)}
          placeholder="记录本题的易错点、和 Inventory_Manager_test 的对应模块位置..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50/70 text-slate-900 p-3 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
        />
      </section>
    </article>
  );
};
