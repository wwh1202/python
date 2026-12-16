import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OFFLINE_DIR = path.join(ROOT, '刷题作战室');
const QUESTIONS_PATH = path.join(OFFLINE_DIR, 'data', 'questions.json');
const PLAN_PATH = path.join(OFFLINE_DIR, 'data', 'study_plan.json');
const OUT_HTML = path.join(OFFLINE_DIR, 'index.html');

function safeJsonForInlineScript(rawJson: string): string {
  // Prevent premature </script> termination and Unicode line separator hazards
  return rawJson
    .replace(/<\/script/gi, '<\\/script')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function buildHtml(questionsJson: string, studyPlanJson: string): string {
  const safeQ = safeJsonForInlineScript(questionsJson);
  const safeP = safeJsonForInlineScript(studyPlanJson);

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Python 后端求职刷题作战室（离线单机版）</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #64748b;
      --accent: #0284c7;
      --accent-hover: #0369a1;
      --ok-bg: #ecfdf5;
      --ok-bd: #a7f3d0;
      --ok-tx: #065f46;
      --err-bg: #fff1f2;
      --err-bd: #fecdd3;
      --err-tx: #9f1239;
      --warn-bg: #fffbeb;
      --warn-bd: #fde68a;
      --warn-tx: #92400e;
      --font-sans: "PingFang SC", "Microsoft YaHei", "Segoe UI", system-ui, -apple-system, sans-serif;
      --font-mono: "JetBrains Mono", "Cascadia Code", Consolas, "Courier New", monospace;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      font-size: 14px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .tabular { font-variant-numeric: tabular-nums; }
    .mono { font-family: var(--font-mono); }
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }
    .header-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 20px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .brand {
      font-size: 17px;
      font-weight: 700;
      color: var(--text);
      background: none;
      border: 0;
      padding: 0;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    nav {
      display: flex;
      align-items: center;
      gap: 20px;
      height: 100%;
      overflow-x: auto;
    }
    .nav-btn {
      height: 100%;
      background: none;
      border: 0;
      border-bottom: 2px solid transparent;
      color: #475569;
      font-size: 14px;
      font-weight: 500;
      padding: 0 2px;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav-btn.active {
      color: var(--text);
      border-bottom-color: var(--accent);
    }
    .header-action {
      font-size: 12px;
      color: var(--muted);
      white-space: nowrap;
      flex-shrink: 0;
    }
    main {
      max-width: 1280px;
      margin: 0 auto;
      padding: 24px 20px 48px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
    }
    .grid-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 20px;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }
    .split-practice {
      display: grid;
      grid-template-columns: 330px minmax(0, 1fr);
      gap: 20px;
      align-items: start;
    }
    .split-plan {
      display: grid;
      grid-template-columns: 280px minmax(0, 1fr);
      gap: 20px;
      align-items: start;
    }
    .filter-grid {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 12px;
    }
    @media (max-width: 1024px) {
      .grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .grid-2, .split-practice, .split-plan { grid-template-columns: 1fr; }
      .filter-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 640px) {
      .grid-4, .filter-grid { grid-template-columns: 1fr; }
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: #334155;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn:hover { background: #f1f5f9; }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn-primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
      font-weight: 600;
    }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-dark {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
      font-weight: 600;
    }
    .btn-dark:hover { background: #1e293b; }
    .btn-active {
      background: #e0f2fe;
      border-color: #7dd3fc;
      color: #075985;
    }
    .btn-ok {
      background: var(--ok-bg);
      border-color: var(--ok-bd);
      color: var(--ok-tx);
    }
    .btn-warn {
      background: var(--warn-bg);
      border-color: var(--warn-bd);
      color: var(--warn-tx);
    }
    .btn-err {
      background: var(--err-bg);
      border-color: var(--err-bd);
      color: var(--err-tx);
    }
    .kpi-label { font-size: 12px; color: var(--muted); font-weight: 500; }
    .kpi-val { font-size: 28px; font-weight: 700; margin-top: 6px; line-height: 1.2; }
    .kpi-sub { font-size: 12px; color: var(--muted); margin-top: 8px; }
    .seg-bar {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 4px;
      background: #f1f5f9;
      padding: 4px;
      border-radius: 8px;
    }
    .seg-btn {
      border: 0;
      background: transparent;
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 500;
      color: #475569;
      cursor: pointer;
    }
    .seg-btn.active {
      background: #ffffff;
      color: var(--text);
      box-shadow: 0 1px 2px rgba(0,0,0,0.06);
    }
    label.field-lbl {
      display: block;
      font-size: 12px;
      color: var(--muted);
      margin-bottom: 4px;
      font-weight: 500;
    }
    select, input[type="text"], input[type="search"], textarea {
      width: 100%;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 13px;
      color: var(--text);
      background: #ffffff;
      font-family: inherit;
    }
    textarea.code-editor {
      background: #0f172a;
      color: #f8fafc;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.6;
    }
    .list-box {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
    }
    .list-scroll {
      max-height: 620px;
      overflow-y: auto;
    }
    .list-item {
      width: 100%;
      text-align: left;
      background: #ffffff;
      border: 0;
      border-bottom: 1px solid #f1f5f9;
      padding: 12px 14px;
      cursor: pointer;
      display: block;
    }
    .list-item:hover { background: #f8fafc; }
    .list-item.active { background: #f0f9ff; }
    .meta-line {
      font-size: 12px;
      color: var(--muted);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }
    pre.code-blk {
      background: #0f172a;
      color: #f8fafc;
      border-radius: 8px;
      padding: 12px 14px;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.55;
      margin: 8px 0;
    }
    code.inline-code {
      background: #f1f5f9;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      padding: 1px 5px;
      font-family: var(--font-mono);
      font-size: 0.9em;
    }
    .opt-row {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 12px 14px;
      border: 1px solid var(--border);
      border-radius: 8px;
      margin-bottom: 8px;
      cursor: pointer;
      background: #ffffff;
    }
    .opt-row.selected {
      border-color: var(--accent);
      background: #f0f9ff;
    }
    .banner {
      border-radius: 10px;
      padding: 12px 16px;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 13px;
      font-weight: 500;
    }
    .banner.ok { background: var(--ok-bg); border: 1px solid var(--ok-bd); color: var(--ok-tx); }
    .banner.err { background: var(--err-bg); border: 1px solid var(--err-bd); color: var(--err-tx); }
    .progress-track {
      width: 100%;
      height: 8px;
      background: #f1f5f9;
      border-radius: 999px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      background: var(--accent);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    th, td {
      padding: 10px 12px;
      border-bottom: 1px solid #f1f5f9;
      text-align: left;
    }
    th { color: var(--muted); font-size: 12px; font-weight: 600; border-bottom-color: var(--border); }
    td.num, th.num { text-align: right; font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
    .hr-top { border-top: 1px solid var(--border); padding-top: 16px; margin-top: 16px; }
    .row-wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .row-between { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <button type="button" class="brand" id="brandHome">Python 后端求职刷题作战室</button>
      <nav aria-label="主导航" id="mainNav"></nav>
      <div class="header-action">Windows 离线单机版</div>
    </div>
  </header>

  <main id="appRoot">正在加载题库数据...</main>

  <script>
    window.__EMBEDDED_QUESTIONS__ = ${safeQ};
    window.__EMBEDDED_STUDY_PLAN__ = ${safeP};
  </script>
  <script>
  (function() {
    'use strict';

    var STORAGE_KEY = 'python_backend_warroom_progress_v1';
    var QUESTIONS = Array.isArray(window.__EMBEDDED_QUESTIONS__) ? window.__EMBEDDED_QUESTIONS__ : [];
    var STUDY_PLAN = Array.isArray(window.__EMBEDDED_STUDY_PLAN__) ? window.__EMBEDDED_STUDY_PLAN__ : [];
    var Q_MAP = {};
    for (var i = 0; i < QUESTIONS.length; i++) {
      Q_MAP[QUESTIONS[i].id] = QUESTIONS[i];
    }

    function emptyProgress() {
      return {
        version: 1,
        updatedAt: new Date().toISOString(),
        records: {},
        completedPlanTasks: {},
        interviewSelfScores: {}
      };
    }

    function loadProgress() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return emptyProgress();
        return validateImported(raw);
      } catch (e) {
        return emptyProgress();
      }
    }

    function saveProgress() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
      } catch (e) {}
    }

    function validateImported(raw) {
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('进度文件顶层结构必须是 JSON 对象。');
      }
      if (!parsed.records || typeof parsed.records !== 'object' || Array.isArray(parsed.records)) {
        throw new Error('进度文件缺少合法的 records 字典字段。');
      }
      return {
        version: typeof parsed.version === 'number' ? parsed.version : 1,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
        records: parsed.records,
        completedPlanTasks: (parsed.completedPlanTasks && typeof parsed.completedPlanTasks === 'object') ? parsed.completedPlanTasks : {},
        interviewSelfScores: (parsed.interviewSelfScores && typeof parsed.interviewSelfScores === 'object') ? parsed.interviewSelfScores : {}
      };
    }

    var state = {
      tab: 'overview',
      progress: loadProgress(),
      criteria: {
        module: 'ALL',
        topic: 'ALL',
        type: 'ALL',
        difficulty: 'ALL',
        studyDate: 'ALL',
        status: 'ALL',
        onlyBookmarked: false,
        onlyWrongBook: false,
        search: ''
      },
      customQueueIds: null,
      customQueueLabel: null,
      selectedQId: QUESTIONS[0] ? QUESTIONS[0].id : '',
      page: 1,
      pageSize: 35,
      showExplanationByQ: {},
      showRefCodeByQ: {},
      selectedPlanDate: STUDY_PLAN[0] ? STUDY_PLAN[0].date : '12月16日',
      wrongModule: 'ALL',
      banner: null,
      confirmReset: false,
      interview: {
        module: 'ALL',
        count: 5,
        includeScenario: true,
        queue: [],
        idx: 0,
        elapsedSec: 0,
        running: false,
        finished: false,
        showRubric: false,
        draft: '',
        checked: []
      }
    };

    var ivTimer = null;
    function syncIvTimer() {
      if (state.interview.running && !ivTimer) {
        ivTimer = setInterval(function() {
          state.interview.elapsedSec += 1;
          var clockEl = document.getElementById('ivClock');
          if (clockEl) clockEl.textContent = formatClock(state.interview.elapsedSec);
        }, 1000);
      } else if (!state.interview.running && ivTimer) {
        clearInterval(ivTimer);
        ivTimer = null;
      }
    }

    function formatClock(sec) {
      var m = Math.floor(sec / 60);
      var s = sec % 60;
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function esc(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function renderInline(line) {
      var parts = line.split(/(\`[^\`]+\`|\\*\\*[^*]+\\*\\*)/g);
      return parts.map(function(tok) {
        if (!tok) return '';
        if (tok.charAt(0) === '\`' && tok.charAt(tok.length - 1) === '\`' && tok.length >= 2) {
          return '<code class="inline-code">' + esc(tok.slice(1, -1)) + '</code>';
        }
        if (tok.slice(0, 2) === '**' && tok.slice(-2) === '**' && tok.length >= 4) {
          return '<strong>' + esc(tok.slice(2, -2)) + '</strong>';
        }
        return esc(tok);
      }).join('');
    }

    function renderRichText(text) {
      if (!text) return '';
      var blocks = String(text).split(/(\`\`\`[a-zA-Z0-9_-]*\\n[\\s\\S]*?\`\`\`)/g);
      return blocks.map(function(blk) {
        if (!blk) return '';
        if (blk.slice(0, 3) === '\`\`\`' && blk.slice(-3) === '\`\`\`') {
          var nl = blk.indexOf('\\n');
          var body = nl !== -1 ? blk.slice(nl + 1, -3).replace(/\\n$/, '') : blk.slice(3, -3);
          return '<pre class="code-blk"><code>' + esc(body) + '</code></pre>';
        }
        return blk.split('\\n').map(function(ln) {
          if (!ln.trim()) return '<div style="height:6px"></div>';
          return '<p style="margin:4px 0;color:#334155">' + renderInline(ln) + '</p>';
        }).join('');
      }).join('');
    }

    function isObjective(q) {
      return q.type === '单选题' || q.type === '多选题' || q.type === '判断题' || q.type === '填空题' || q.type === '代码阅读题';
    }

    function normText(s) {
      return String(s || '').trim().replace(/^\`+|\`+$/g, '').replace(/\\s+/g, ' ');
    }

    function gradeObjective(q, userAns) {
      if (q.type === '多选题') {
        var sel = Array.isArray(userAns) ? userAns : [userAns];
        var clean = Array.from(new Set(sel.map(function(x) { return String(x).trim().toUpperCase(); }).filter(Boolean))).sort();
        var exp = Array.isArray(q.answer) ? Array.from(new Set(q.answer.map(function(x) { return String(x).trim().toUpperCase(); }))).sort() : [];
        var ok = clean.length === exp.length && clean.every(function(v, idx) { return v === exp[idx]; });
        return { isCorrect: ok, normalizedUser: clean };
      }
      var raw = Array.isArray(userAns) ? (userAns[0] || '') : String(userAns || '');
      if (q.options && q.options.length > 0) {
        var ch = raw.trim().toUpperCase();
        return { isCorrect: ch === String(q.answer).trim().toUpperCase(), normalizedUser: ch };
      }
      var nu = normText(raw);
      var cands = [String(q.answer)].concat(q.acceptableAnswers || []).map(normText);
      if (q.type === '填空题') {
        var lu = nu.toLowerCase();
        return { isCorrect: cands.some(function(c) { return c.toLowerCase() === lu; }), normalizedUser: nu };
      }
      return { isCorrect: cands.some(function(c) { return c === nu; }), normalizedUser: nu };
    }

    function getStatus(rec) {
      if (!rec) return '未做';
      if (rec.mastered) return '已掌握';
      if (rec.toReview) return '待复习';
      if (rec.inWrongBook || rec.isCorrect === false) return '错误';
      if (rec.attempts > 0) return '已做';
      return '未做';
    }

    function getRecord(qid) {
      return state.progress.records[qid];
    }

    function ensureRecord(qid) {
      if (!state.progress.records[qid]) {
        state.progress.records[qid] = {
          attempts: 0, wrongCount: 0, inWrongBook: false, mastered: false, toReview: false, bookmarked: false
        };
      }
      return state.progress.records[qid];
    }

    function computeStats() {
      var stats = {
        total: QUESTIONS.length, attempted: 0, objAttempted: 0, objCorrect: 0,
        mastered: 0, toReview: 0, bookmarked: 0, wrongBook: 0,
        byMod: {
          Python: { total: 0, attempted: 0, mastered: 0, objA: 0, objC: 0 },
          Git: { total: 0, attempted: 0, mastered: 0, objA: 0, objC: 0 },
          HTTP: { total: 0, attempted: 0, mastered: 0, objA: 0, objC: 0 }
        },
        byType: {}
      };
      var types = ['单选题','多选题','判断题','填空题','代码阅读题','编程题','场景分析题','面试口述题'];
      types.forEach(function(t) { stats.byType[t] = { total: 0, attempted: 0, mastered: 0 }; });
      QUESTIONS.forEach(function(q) {
        var rec = getRecord(q.id);
        var ms = stats.byMod[q.module];
        var ts = stats.byType[q.type];
        ms.total += 1; ts.total += 1;
        if (rec) {
          if (rec.attempts > 0) { stats.attempted += 1; ms.attempted += 1; ts.attempted += 1; }
          if (rec.mastered) { stats.mastered += 1; ms.mastered += 1; ts.mastered += 1; }
          if (rec.toReview) stats.toReview += 1;
          if (rec.bookmarked) stats.bookmarked += 1;
          if (rec.inWrongBook) stats.wrongBook += 1;
          if (isObjective(q) && rec.attempts > 0 && rec.isCorrect !== undefined) {
            stats.objAttempted += 1; ms.objA += 1;
            if (rec.isCorrect) { stats.objCorrect += 1; ms.objC += 1; }
          }
        }
      });
      return stats;
    }

    function getFilteredQuestions() {
      if (state.customQueueIds) {
        return state.customQueueIds.map(function(id) { return Q_MAP[id]; }).filter(Boolean);
      }
      var c = state.criteria;
      var s = (c.search || '').trim().toLowerCase();
      return QUESTIONS.filter(function(q) {
        if (c.module !== 'ALL' && q.module !== c.module) return false;
        if (c.topic !== 'ALL' && q.topic !== c.topic) return false;
        if (c.type !== 'ALL' && q.type !== c.type) return false;
        if (c.difficulty !== 'ALL' && q.difficulty !== c.difficulty) return false;
        if (c.studyDate !== 'ALL' && q.studyDate !== c.studyDate) return false;
        var rec = getRecord(q.id);
        if (c.status === '未做' && rec && rec.attempts > 0) return false;
        if (c.status === '已做' && !(rec && rec.attempts > 0)) return false;
        if (c.status === '错误' && !(rec && (rec.isCorrect === false || rec.inWrongBook))) return false;
        if (c.status === '已掌握' && !(rec && rec.mastered)) return false;
        if (c.status === '待复习' && !(rec && rec.toReview)) return false;
        if (c.onlyBookmarked && !(rec && rec.bookmarked)) return false;
        if (c.onlyWrongBook && !(rec && rec.inWrongBook)) return false;
        if (s) {
          var hay = (q.id + ' ' + q.title + ' ' + q.topic + ' ' + q.prompt + ' ' + q.scenario).toLowerCase();
          if (hay.indexOf(s) === -1) return false;
        }
        return true;
      });
    }

    function drawRandom(pool, count) {
      var arr = pool.slice();
      for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
      return arr.slice(0, Math.min(count, arr.length));
    }

    function renderNav(stats) {
      var nav = document.getElementById('mainNav');
      var items = [
        { id: 'overview', label: '总览' },
        { id: 'practice', label: '刷题练习' },
        { id: 'plan', label: '每日计划' },
        { id: 'wrong', label: '错题本 (' + stats.wrongBook + ')' },
        { id: 'interview', label: '面试模拟' }
      ];
      nav.innerHTML = items.map(function(it) {
        return '<button type="button" class="nav-btn ' + (state.tab === it.id ? 'active' : '') + '" data-nav="' + it.id + '">' + esc(it.label) + '</button>';
      }).join('');
      nav.querySelectorAll('[data-nav]').forEach(function(btn) {
        btn.onclick = function() {
          state.tab = btn.getAttribute('data-nav');
          render();
        };
      });
    }

    function renderBanner() {
      if (!state.banner) return '';
      return '<div class="banner ' + (state.banner.kind === 'err' ? 'err' : 'ok') + '">' +
        '<span>' + esc(state.banner.text) + '</span>' +
        '<button type="button" class="btn" id="closeBannerBtn">关闭</button>' +
      '</div>';
    }

    function renderOverview(stats) {
      var acc = stats.objAttempted > 0 ? Math.round((stats.objCorrect / stats.objAttempted) * 100) : 0;
      var mast = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;
      var totalTasks = 0, doneTasks = 0;
      STUDY_PLAN.forEach(function(d) {
        d.tasks.forEach(function(t) {
          totalTasks += 1;
          if (state.progress.completedPlanTasks[t.id]) doneTasks += 1;
        });
      });

      var focusDay = STUDY_PLAN.find(function(d) {
        return d.tasks.some(function(t) { return !state.progress.completedPlanTasks[t.id]; });
      }) || STUDY_PLAN[0];

      var html = '';
      html += '<section class="card"><div class="row-between">';
      html += '<div style="max-width:720px">';
      html += '<div style="font-size:12px;color:#64748b">Inventory_Manager_test 实战映射 · 12月16日 — 12月31日（16 天冲刺）</div>';
      html += '<h1 style="margin:6px 0 8px;font-size:24px">从基础语法到后端求职实战的 1,000 题系统训练</h1>';
      html += '<p style="margin:0;color:#475569">离线单机版已内嵌全部 1,000 道原创题与 16 天计划，作答与笔记自动保存至本地浏览器。</p>';
      html += '</div>';
      html += '<div class="row-wrap">' +
        '<button type="button" class="btn btn-primary" id="ovGoPractice">开始刷题练习 →</button>' +
        '<button type="button" class="btn" id="ovRandom10">随机抽 10 题</button>' +
      '</div></div></section>';

      html += '<section class="grid-4">';
      html += '<div class="card" style="margin:0"><div class="kpi-label">总题量</div><div class="kpi-val tabular">' + stats.total + '</div><div class="kpi-sub">Python 600 · Git 150 · HTTP 250</div></div>';
      html += '<div class="card" style="margin:0"><div class="kpi-label">已做题数</div><div class="kpi-val tabular">' + stats.attempted + ' <span style="font-size:13px;color:#64748b">/ ' + stats.total + '</span></div><div class="kpi-sub tabular">待复习 ' + stats.toReview + ' · 已收藏 ' + stats.bookmarked + '</div></div>';
      html += '<div class="card" style="margin:0"><div class="kpi-label">客观题正确率</div><div class="kpi-val tabular">' + acc + '%</div><div class="kpi-sub tabular">错题本当前 ' + stats.wrongBook + ' 题</div></div>';
      html += '<div class="card" style="margin:0"><div class="kpi-label">已掌握率</div><div class="kpi-val tabular">' + mast + '%</div><div class="kpi-sub tabular">16天计划完成 ' + doneTasks + '/' + totalTasks + ' 项</div></div>';
      html += '</section>';

      html += '<section class="grid-2">';
      html += '<div class="card" style="margin:0"><div class="row-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:16px">三大核心模块进度</h2><button type="button" class="btn" id="ovWrongRetry">错题重练 (' + stats.wrongBook + ')</button></div>';
      ['Python','Git','HTTP'].forEach(function(m) {
        var ms = stats.byMod[m];
        var pct = ms.total > 0 ? Math.round((ms.attempted / ms.total) * 100) : 0;
        var mAcc = ms.objA > 0 ? Math.round((ms.objC / ms.objA) * 100) : 0;
        html += '<div style="padding:10px 0;border-top:1px solid #f1f5f9">';
        html += '<div class="row-between" style="margin-bottom:6px"><button type="button" class="btn" style="padding:3px 8px;font-size:12px" data-jump-mod="' + m + '">' + (m === 'HTTP' ? 'HTTP / REST / API' : m) + '</button><span class="kpi-label tabular">已做 ' + ms.attempted + '/' + ms.total + ' (' + pct + '%) · 掌握 ' + ms.mastered + ' · 正确率 ' + mAcc + '%</span></div>';
        html += '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div></div>';
      });
      html += '</div>';

      html += '<div class="card" style="margin:0">';
      if (focusDay) {
        html += '<div style="font-size:12px;color:#0369a1;font-weight:600">当前冲刺推荐节点 · ' + esc(focusDay.date) + '</div>';
        html += '<h2 style="margin:4px 0 10px;font-size:16px">' + esc(focusDay.title) + '</h2>';
        html += '<ul style="padding-left:18px;margin:0 0 12px;color:#334155">' + focusDay.goals.map(function(g) { return '<li style="margin:4px 0">' + esc(g) + '</li>'; }).join('') + '</ul>';
        html += '<div class="row-wrap hr-top"><button type="button" class="btn btn-dark" id="ovJumpDay" data-day="' + esc(focusDay.date) + '">刷 ' + esc(focusDay.date) + ' 题目</button><button type="button" class="btn" id="ovGoPlan">打开 16 天任务清单</button></div>';
      }
      html += '</div></section>';

      html += '<section class="card" style="margin-top:20px"><h2 style="margin:0 0 12px;font-size:16px">题型分布与完成度明细</h2>';
      html += '<table><thead><tr><th>题型</th><th class="num">总题数</th><th class="num">已做</th><th class="num">已掌握</th><th class="num">操作</th></tr></thead><tbody>';
      Object.keys(stats.byType).forEach(function(tp) {
        var r = stats.byType[tp];
        html += '<tr><td>' + esc(tp) + '</td><td class="num">' + r.total + '</td><td class="num">' + r.attempted + '</td><td class="num">' + r.mastered + '</td><td class="num"><button type="button" class="btn" style="padding:3px 10px;font-size:12px" data-jump-type="' + esc(tp) + '">去练习</button></td></tr>';
      });
      html += '</tbody></table></section>';

      html += '<section class="card"><div class="row-between"><div><h2 style="margin:0 0 4px;font-size:15px">学习进度备份与迁移</h2><div style="font-size:12px;color:#64748b">支持导出 JSON 文件与联网版双向互通导入</div></div>';
      html += '<div class="row-wrap">' +
        '<button type="button" class="btn" id="exportJsonBtn">导出进度 JSON</button>' +
        '<input type="file" id="importJsonInput" accept=".json,application/json" style="display:none" />' +
        '<button type="button" class="btn" id="importJsonBtn">导入进度 JSON</button>' +
        (!state.confirmReset
          ? '<button type="button" class="btn" id="askResetBtn">清空本地进度</button>'
          : '<span class="row-wrap"><span style="font-size:12px;color:#9f1239">确认清空？</span><button type="button" class="btn btn-err" id="doResetBtn">确认清空</button><button type="button" class="btn" id="cancelResetBtn">取消</button></span>') +
      '</div></div></section>';
      return html;
    }

    function bindOverviewEvents() {
      var el;
      if ((el = document.getElementById('ovGoPractice'))) el.onclick = function() {
        state.customQueueIds = null; state.tab = 'practice'; render();
      };
      if ((el = document.getElementById('ovRandom10'))) el.onclick = function() {
        var d = drawRandom(QUESTIONS, 10);
        state.customQueueIds = d.map(function(x) { return x.id; });
        state.customQueueLabel = '随机抽题 ' + d.length + ' 题';
        state.selectedQId = d[0].id;
        state.tab = 'practice';
        render();
      };
      if ((el = document.getElementById('ovWrongRetry'))) el.onclick = function() { startWrongRetry('ALL'); };
      if ((el = document.getElementById('ovGoPlan'))) el.onclick = function() { state.tab = 'plan'; render(); };
      if ((el = document.getElementById('ovJumpDay'))) el.onclick = function() {
        state.customQueueIds = null;
        state.criteria.studyDate = el.getAttribute('data-day');
        state.criteria.module = 'ALL';
        state.tab = 'practice';
        render();
      };
      document.querySelectorAll('[data-jump-mod]').forEach(function(b) {
        b.onclick = function() {
          state.customQueueIds = null;
          state.criteria.module = b.getAttribute('data-jump-mod');
          state.criteria.topic = 'ALL';
          state.tab = 'practice';
          render();
        };
      });
      document.querySelectorAll('[data-jump-type]').forEach(function(b) {
        b.onclick = function() {
          state.customQueueIds = null;
          state.criteria.type = b.getAttribute('data-jump-type');
          state.tab = 'practice';
          render();
        };
      });
      if ((el = document.getElementById('exportJsonBtn'))) el.onclick = function() {
        var blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: 'application/json;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'warroom-progress-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
        state.banner = { kind: 'ok', text: '已导出学习进度 JSON 文件。' };
        render();
      };
      var fileInp = document.getElementById('importJsonInput');
      if ((el = document.getElementById('importJsonBtn')) && fileInp) {
        el.onclick = function() { fileInp.click(); };
        fileInp.onchange = function(e) {
          var f = e.target.files && e.target.files[0];
          if (!f) return;
          var reader = new FileReader();
          reader.onload = function() {
            try {
              state.progress = validateImported(String(reader.result || ''));
              saveProgress();
              state.banner = { kind: 'ok', text: '进度导入成功，共恢复 ' + Object.keys(state.progress.records).length + ' 条记录。' };
            } catch (err) {
              state.banner = { kind: 'err', text: err.message || '导入失败。' };
            }
            render();
          };
          reader.readAsText(f, 'utf-8');
        };
      }
      if ((el = document.getElementById('askResetBtn'))) el.onclick = function() { state.confirmReset = true; render(); };
      if ((el = document.getElementById('cancelResetBtn'))) el.onclick = function() { state.confirmReset = false; render(); };
      if ((el = document.getElementById('doResetBtn'))) el.onclick = function() {
        state.progress = emptyProgress(); saveProgress(); state.confirmReset = false;
        state.banner = { kind: 'ok', text: '已清空全部本地学习进度。' }; render();
      };
    }

    function startWrongRetry(mod) {
      var list = QUESTIONS.filter(function(q) {
        var r = getRecord(q.id);
        if (!r || !r.inWrongBook) return false;
        if (mod !== 'ALL' && q.module !== mod) return false;
        return true;
      });
      if (list.length === 0) {
        state.banner = { kind: 'err', text: '当前没有需要重练的错题。' };
        render(); return;
      }
      state.customQueueIds = list.map(function(x) { return x.id; });
      state.customQueueLabel = mod === 'ALL' ? '错题本全量重练' : (mod + ' 错题重练');
      state.selectedQId = list[0].id;
      state.tab = 'practice';
      render();
    }

    function renderPractice() {
      var topicsSet = {};
      var datesSet = {};
      QUESTIONS.forEach(function(q) {
        if (state.criteria.module === 'ALL' || q.module === state.criteria.module) topicsSet[q.topic] = true;
        datesSet[q.studyDate] = true;
      });
      var topics = Object.keys(topicsSet);
      var dates = Object.keys(datesSet).sort();

      var filtered = getFilteredQuestions();
      var totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
      var curIdx = -1;
      for (var i = 0; i < filtered.length; i++) {
        if (filtered[i].id === state.selectedQId) { curIdx = i; break; }
      }
      if (curIdx === -1 && filtered.length > 0) {
        curIdx = 0;
        state.selectedQId = filtered[0].id;
        state.page = 1;
      } else if (curIdx >= 0) {
        state.page = Math.floor(curIdx / state.pageSize) + 1;
      }

      var start = (state.page - 1) * state.pageSize;
      var pageItems = filtered.slice(start, start + state.pageSize);
      var q = curIdx >= 0 ? filtered[curIdx] : null;

      var html = '';
      if (state.customQueueIds && state.customQueueLabel) {
        html += '<div class="banner" style="background:#f0f9ff;border:1px solid #bae6fd;color:#0c4a6e"><span>专题队列：' + esc(state.customQueueLabel) + '（' + filtered.length + ' 题）</span><button type="button" class="btn" id="exitQueueBtn">退出专题队列</button></div>';
      }

      html += '<section class="card">';
      html += '<div class="row-between" style="margin-bottom:14px">';
      html += '<div class="seg-bar">' + ['ALL','未做','已做','错误','已掌握','待复习'].map(function(st) {
        return '<button type="button" class="seg-btn ' + (state.criteria.status === st ? 'active' : '') + '" data-st="' + st + '">' + (st === 'ALL' ? '全部状态' : st) + '</button>';
      }).join('') + '</div>';
      html += '<div class="row-wrap"><button type="button" class="btn" id="pRandom10">当前范围抽 10 题</button><button type="button" class="btn" id="pReset">重置筛选</button></div>';
      html += '</div>';

      html += '<div class="filter-grid">';
      html += '<div><label class="field-lbl" for="fMod">模块</label><select id="fMod">' +
        ['ALL','Python','Git','HTTP'].map(function(m) { return '<option value="' + m + '" ' + (state.criteria.module === m ? 'selected' : '') + '>' + (m === 'ALL' ? '全部模块' : m) + '</option>'; }).join('') +
      '</select></div>';
      html += '<div><label class="field-lbl" for="fTopic">知识点</label><select id="fTopic"><option value="ALL">全部知识点 (' + topics.length + ')</option>' +
        topics.map(function(t) { return '<option value="' + esc(t) + '" ' + (state.criteria.topic === t ? 'selected' : '') + '>' + esc(t) + '</option>'; }).join('') +
      '</select></div>';
      html += '<div><label class="field-lbl" for="fType">题型</label><select id="fType">' +
        ['ALL','单选题','多选题','判断题','填空题','代码阅读题','编程题','场景分析题','面试口述题'].map(function(t) { return '<option value="' + t + '" ' + (state.criteria.type === t ? 'selected' : '') + '>' + (t === 'ALL' ? '全部题型' : t) + '</option>'; }).join('') +
      '</select></div>';
      html += '<div><label class="field-lbl" for="fDiff">难度</label><select id="fDiff">' +
        ['ALL','入门','基础应用','进阶应用','面试实战'].map(function(d) { return '<option value="' + d + '" ' + (state.criteria.difficulty === d ? 'selected' : '') + '>' + (d === 'ALL' ? '全部难度' : d) + '</option>'; }).join('') +
      '</select></div>';
      html += '<div><label class="field-lbl" for="fDate">学习日期</label><select id="fDate"><option value="ALL">全部日期</option>' +
        dates.map(function(d) { return '<option value="' + esc(d) + '" ' + (state.criteria.studyDate === d ? 'selected' : '') + '>' + esc(d) + '</option>'; }).join('') +
      '</select></div>';
      html += '<div><label class="field-lbl" for="fSearch">关键词</label><input id="fSearch" type="search" value="' + esc(state.criteria.search) + '" placeholder="编号 / 标题 / 场景" /></div>';
      html += '</div>';

      html += '<div class="row-between" style="margin-top:12px;font-size:12px;color:#475569">';
      html += '<div class="row-wrap"><label><input type="checkbox" id="fBook" ' + (state.criteria.onlyBookmarked ? 'checked' : '') + ' /> 仅收藏</label><label><input type="checkbox" id="fWrong" ' + (state.criteria.onlyWrongBook ? 'checked' : '') + ' /> 仅错题本</label></div>';
      html += '<div class="mono tabular">匹配结果：' + filtered.length + ' 题</div></div>';
      html += '</section>';

      if (!q) {
        html += '<div class="card" style="text-align:center;padding:40px"><h3>当前筛选无匹配题目</h3><button type="button" class="btn btn-primary" id="emptyResetBtn">重置筛选</button></div>';
        return html;
      }

      html += '<div class="split-practice">';
      html += '<aside class="list-box"><div class="row-between" style="padding:10px 14px;border-bottom:1px solid #f1f5f9;font-size:12px;color:#64748b"><span>题目列表</span><span class="mono tabular">' + state.page + '/' + totalPages + '</span></div>';
      html += '<div class="list-scroll">' + pageItems.map(function(item) {
        var r = getRecord(item.id);
        var st = getStatus(r);
        return '<button type="button" class="list-item ' + (item.id === q.id ? 'active' : '') + '" data-qid="' + esc(item.id) + '">' +
          '<div class="row-between" style="font-size:12px"><span class="mono" style="font-weight:600;color:' + (item.id === q.id ? '#0369a1' : '#334155') + '">' + esc(item.id) + '</span><span style="color:#64748b">' + esc(st) + '</span></div>' +
          '<div style="font-weight:500;margin:4px 0;color:#0f172a">' + esc(item.title) + '</div>' +
          '<div style="font-size:11px;color:#64748b">' + esc(item.module + ' · ' + item.topic + ' · ' + item.type) + '</div></button>';
      }).join('') + '</div>';
      if (totalPages > 1) {
        html += '<div class="row-between" style="padding:10px 14px;border-top:1px solid #f1f5f9">' +
          '<button type="button" class="btn" id="pagePrev" ' + (state.page <= 1 ? 'disabled' : '') + '>上一页</button>' +
          '<span class="mono tabular" style="font-size:12px">' + state.page + ' / ' + totalPages + '</span>' +
          '<button type="button" class="btn" id="pageNext" ' + (state.page >= totalPages ? 'disabled' : '') + '>下一页</button></div>';
      }
      html += '</aside>';

      html += renderQuestionDetail(q, curIdx, filtered.length);
      html += '</div>';
      return html;
    }

    function renderQuestionDetail(q, idx, total) {
      var rec = getRecord(q.id);
      var st = getStatus(rec);
      var showExp = state.showExplanationByQ[q.id] !== undefined ? state.showExplanationByQ[q.id] : Boolean(rec && rec.attempts > 0);
      var showRef = Boolean(state.showRefCodeByQ[q.id]);
      var expText = Array.isArray(q.answer) ? q.answer.join(', ') : String(q.answer);

      var html = '<article class="card" style="margin:0">';
      html += '<div class="row-between" style="padding-bottom:14px;border-bottom:1px solid #f1f5f9">';
      html += '<div class="meta-line"><strong class="mono" style="color:#0f172a">' + esc(q.id) + '</strong><span>·</span><span>' + esc(q.module) + '</span><span>·</span><span>' + esc(q.topic) + '</span><span>·</span><span>' + esc(q.type) + '</span><span>·</span><span>' + esc(q.difficulty) + '</span><span>·</span><span>' + esc(q.studyDate) + '</span><span>·</span><span>状态：' + esc(st) + '</span></div>';
      html += '<div class="row-wrap"><span class="mono tabular" style="font-size:12px;color:#64748b">' + (idx + 1) + ' / ' + total + '</span>' +
        '<button type="button" class="btn" id="qPrevBtn" ' + (idx <= 0 ? 'disabled' : '') + '>上一题</button>' +
        '<button type="button" class="btn" id="qNextBtn" ' + (idx >= total - 1 ? 'disabled' : '') + '>下一题</button></div>';
      html += '</div>';

      html += '<h2 style="margin:16px 0 12px;font-size:20px">' + esc(q.title) + '</h2>';
      html += '<div>' + renderRichText(q.prompt) + '</div>';

      html += '<div class="row-wrap" style="margin:14px 0">';
      html += '<button type="button" class="btn ' + (rec && rec.mastered ? 'btn-ok' : '') + '" id="flagMastered">' + (rec && rec.mastered ? '已掌握（点击取消）' : '标记已掌握') + '</button>';
      html += '<button type="button" class="btn ' + (rec && rec.toReview ? 'btn-warn' : '') + '" id="flagReview">' + (rec && rec.toReview ? '待复习中（点击取消）' : '标记待复习') + '</button>';
      html += '<button type="button" class="btn ' + (rec && rec.bookmarked ? 'btn-active' : '') + '" id="flagBook">' + (rec && rec.bookmarked ? '已收藏' : '收藏题目') + '</button>';
      if (rec && rec.inWrongBook) html += '<button type="button" class="btn btn-err" id="flagRemoveWrong">移出错题本</button>';
      html += '</div>';

      if (isObjective(q)) {
        html += '<form id="objForm" class="hr-top">';
        if (q.options && q.options.length > 0) {
          q.options.forEach(function(opt) {
            var checked = q.type === '多选题'
              ? (Array.isArray(rec && rec.userAnswer) && rec.userAnswer.indexOf(opt.key) !== -1)
              : (rec && rec.userAnswer === opt.key);
            html += '<label class="opt-row ' + (checked ? 'selected' : '') + '"><input type="' + (q.type === '多选题' ? 'checkbox' : 'radio') + '" name="qOpt" value="' + esc(opt.key) + '" ' + (checked ? 'checked' : '') + ' />' +
              '<strong class="mono">' + esc(opt.key) + '.</strong><span>' + esc(opt.text) + '</span></label>';
          });
        } else {
          var val = (rec && typeof rec.userAnswer === 'string') ? rec.userAnswer : '';
          html += '<label class="field-lbl" for="qTextAns">' + (q.type === '代码阅读题' ? '填写程序运行输出结果' : '填写填空题答案') + '</label>';
          html += '<input type="text" id="qTextAns" class="mono" value="' + esc(val) + '" placeholder="输入答案后提交判分" />';
        }
        html += '<div id="qValErr" style="color:#be123c;font-size:12px;margin:6px 0"></div>';
        html += '<div class="row-wrap" style="margin-top:12px">' +
          '<button type="submit" class="btn btn-primary">' + (rec && rec.attempts > 0 ? '重新提交判分' : '提交判分') + '</button>' +
          '<button type="button" class="btn" id="toggleExpBtn">' + (showExp ? '收起解析' : '查看参考答案与解析') + '</button>' +
        '</div>';
        if (rec && rec.attempts > 0 && rec.isCorrect !== undefined) {
          html += '<div class="banner ' + (rec.isCorrect ? 'ok' : 'err') + '" style="margin-top:12px;display:block">' +
            '<div><strong>' + (rec.isCorrect ? '回答正确' : '回答有误（已加入错题本）') + '</strong> · 累计尝试 ' + rec.attempts + ' 次 · 错误 ' + rec.wrongCount + ' 次</div>' +
            '<div style="font-size:12px;margin-top:4px">你的作答：<span class="mono">' + esc(Array.isArray(rec.userAnswer) ? rec.userAnswer.join(', ') : rec.userAnswer) + '</span> &nbsp;|&nbsp; 标准答案：<span class="mono">' + esc(expText) + '</span></div>' +
          '</div>';
        }
        html += '</form>';
      } else {
        html += '<div class="hr-top">';
        if (q.codingSpec) {
          html += '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-bottom:12px;font-size:12px">' +
            '<div style="font-weight:600;margin-bottom:6px">编程规格与验收要点</div>' +
            '<div><strong>输入：</strong>' + esc(q.codingSpec.inputReq) + '</div>' +
            '<div><strong>输出：</strong>' + esc(q.codingSpec.outputReq) + '</div>' +
            '<div><strong>约束：</strong>' + esc(q.codingSpec.constraints) + '</div>' +
            '<div><strong>示例：</strong><span class="mono">' + esc(q.codingSpec.example) + '</span></div>' +
          '</div>';
        }
        if (q.type === '编程题') {
          html += '<label class="field-lbl" for="codeDraftArea">你的 Python 代码草稿</label>';
          html += '<textarea id="codeDraftArea" rows="8" class="code-editor" placeholder="# 在此编写代码草稿...">' + esc(rec && rec.codeDraft ? rec.codeDraft : '') + '</textarea>';
        } else {
          html += '<label class="field-lbl" for="subjDraftArea">你的思考 / 口述提纲</label>';
          html += '<textarea id="subjDraftArea" rows="5" placeholder="写下思路要点后再展开参考答案自查...">' + esc(rec && rec.subjectiveAnswer ? rec.subjectiveAnswer : '') + '</textarea>';
        }
        html += '<div class="row-wrap" style="margin-top:10px">' +
          '<button type="button" class="btn btn-primary" id="saveSubjBtn">' + (q.type === '编程题' ? '保存代码草稿并标记已练' : '保存作答并标记已练') + '</button>' +
          '<button type="button" class="btn" id="toggleExpBtn">' + (showExp ? '收起参考答案与解析' : '查看参考答案与解析') + '</button>' +
          (q.referenceCode ? '<button type="button" class="btn" id="toggleRefBtn">' + (showRef ? '隐藏参考代码' : '查看参考代码') + '</button>' : '') +
        '</div>';
        if (showRef && q.referenceCode) {
          html += '<pre class="code-blk"><code>' + esc(q.referenceCode) + '</code></pre>';
        }
        html += '</div>';
      }

      if (showExp) {
        html += '<section class="hr-top">';
        html += '<div class="kpi-label">标准参考答案</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px;margin:4px 0 12px;font-weight:500">' + esc(expText) + '</div>';
        if (q.interviewRubric) {
          html += '<div style="margin-bottom:10px;font-size:13px"><strong>口述结构：</strong>' + esc(q.interviewRubric.structure.join(' → ')) + '<br/><strong>得分要点：</strong>' + esc(q.interviewRubric.keyPoints.join('；')) + '</div>';
        }
        html += '<div class="kpi-label">详细解析</div>' + renderRichText(q.explanation);
        html += '<div class="grid-2" style="margin-top:12px"><div><div class="kpi-label">考察目标</div><div>' + esc(q.objective) + '</div></div><div><div class="kpi-label">项目场景映射</div><div>' + esc(q.scenario) + '</div></div></div>';
        html += '<div style="margin-top:10px"><div class="kpi-label">面试追问</div><div>' + esc(q.interviewQuestion) + '</div></div>';
        html += '<div class="kpi-label" style="margin-top:8px">来源：' + esc(q.source) + '</div>';
        html += '</section>';
      }

      html += '<section class="hr-top"><div class="row-between" style="margin-bottom:6px"><label class="field-lbl" for="qNotesArea" style="margin:0">个人学习笔记</label><button type="button" class="btn" style="padding:3px 10px;font-size:12px" id="saveNotesBtn">保存笔记</button></div>';
      html += '<textarea id="qNotesArea" rows="2" placeholder="记录本题易错点或项目映射位置...">' + esc(rec && rec.notes ? rec.notes : '') + '</textarea></section>';
      html += '</article>';
      return html;
    }

    function bindPracticeEvents() {
      var el;
      var filtered = getFilteredQuestions();
      var curIdx = filtered.findIndex(function(x) { return x.id === state.selectedQId; });
      var q = curIdx >= 0 ? filtered[curIdx] : null;

      if ((el = document.getElementById('exitQueueBtn'))) el.onclick = function() { state.customQueueIds = null; state.customQueueLabel = null; render(); };
      if ((el = document.getElementById('emptyResetBtn'))) el.onclick = resetCriteria;
      if ((el = document.getElementById('pReset'))) el.onclick = resetCriteria;
      if ((el = document.getElementById('pRandom10'))) el.onclick = function() {
        var d = drawRandom(filtered.length ? filtered : QUESTIONS, 10);
        state.customQueueIds = d.map(function(x) { return x.id; });
        state.customQueueLabel = '随机抽题 ' + d.length + ' 题';
        state.selectedQId = d[0].id;
        render();
      };

      document.querySelectorAll('[data-st]').forEach(function(b) {
        b.onclick = function() { state.customQueueIds = null; state.criteria.status = b.getAttribute('data-st'); render(); };
      });
      if ((el = document.getElementById('fMod'))) el.onchange = function() { state.customQueueIds = null; state.criteria.module = el.value; state.criteria.topic = 'ALL'; render(); };
      if ((el = document.getElementById('fTopic'))) el.onchange = function() { state.customQueueIds = null; state.criteria.topic = el.value; render(); };
      if ((el = document.getElementById('fType'))) el.onchange = function() { state.customQueueIds = null; state.criteria.type = el.value; render(); };
      if ((el = document.getElementById('fDiff'))) el.onchange = function() { state.customQueueIds = null; state.criteria.difficulty = el.value; render(); };
      if ((el = document.getElementById('fDate'))) el.onchange = function() { state.customQueueIds = null; state.criteria.studyDate = el.value; render(); };
      if ((el = document.getElementById('fSearch'))) el.oninput = function() { state.customQueueIds = null; state.criteria.search = el.value; render(); };
      if ((el = document.getElementById('fBook'))) el.onchange = function() { state.customQueueIds = null; state.criteria.onlyBookmarked = el.checked; render(); };
      if ((el = document.getElementById('fWrong'))) el.onchange = function() { state.customQueueIds = null; state.criteria.onlyWrongBook = el.checked; render(); };

      document.querySelectorAll('[data-qid]').forEach(function(b) {
        b.onclick = function() { state.selectedQId = b.getAttribute('data-qid'); render(); };
      });
      if ((el = document.getElementById('pagePrev'))) el.onclick = function() {
        var newIdx = Math.max(0, (state.page - 2) * state.pageSize);
        if (filtered[newIdx]) state.selectedQId = filtered[newIdx].id;
        render();
      };
      if ((el = document.getElementById('pageNext'))) el.onclick = function() {
        var newIdx = Math.min(filtered.length - 1, state.page * state.pageSize);
        if (filtered[newIdx]) state.selectedQId = filtered[newIdx].id;
        render();
      };

      if (!q) return;
      if ((el = document.getElementById('qPrevBtn'))) el.onclick = function() { if (curIdx > 0) { state.selectedQId = filtered[curIdx - 1].id; render(); } };
      if ((el = document.getElementById('qNextBtn'))) el.onclick = function() { if (curIdx < filtered.length - 1) { state.selectedQId = filtered[curIdx + 1].id; render(); } };

      if ((el = document.getElementById('flagMastered'))) el.onclick = function() {
        var r = ensureRecord(q.id); r.mastered = !r.mastered;
        if (r.mastered) { r.toReview = false; r.inWrongBook = false; r.attempts = Math.max(1, r.attempts); }
        saveProgress(); render();
      };
      if ((el = document.getElementById('flagReview'))) el.onclick = function() {
        var r = ensureRecord(q.id); r.toReview = !r.toReview;
        if (r.toReview) r.mastered = false;
        saveProgress(); render();
      };
      if ((el = document.getElementById('flagBook'))) el.onclick = function() {
        var r = ensureRecord(q.id); r.bookmarked = !r.bookmarked; saveProgress(); render();
      };
      if ((el = document.getElementById('flagRemoveWrong'))) el.onclick = function() {
        var r = ensureRecord(q.id); r.inWrongBook = false; saveProgress(); render();
      };
      if ((el = document.getElementById('toggleExpBtn'))) el.onclick = function() {
        var cur = state.showExplanationByQ[q.id] !== undefined ? state.showExplanationByQ[q.id] : Boolean(getRecord(q.id) && getRecord(q.id).attempts > 0);
        state.showExplanationByQ[q.id] = !cur; render();
      };
      if ((el = document.getElementById('toggleRefBtn'))) el.onclick = function() {
        state.showRefCodeByQ[q.id] = !state.showRefCodeByQ[q.id]; render();
      };
      if ((el = document.getElementById('objForm'))) {
        el.onsubmit = function(ev) {
          ev.preventDefault();
          var errBox = document.getElementById('qValErr');
          var ans;
          if (q.options && q.options.length > 0) {
            var checked = Array.from(document.querySelectorAll('input[name="qOpt"]:checked')).map(function(i) { return i.value; });
            if (checked.length === 0) { errBox.textContent = '请先选择答案后再提交判分。'; return; }
            ans = q.type === '多选题' ? checked : checked[0];
          } else {
            var ti = document.getElementById('qTextAns');
            if (!ti || !ti.value.trim()) { errBox.textContent = '请填写答案后再提交判分。'; return; }
            ans = ti.value;
          }
          var res = gradeObjective(q, ans);
          var r = ensureRecord(q.id);
          r.userAnswer = res.normalizedUser;
          r.isCorrect = res.isCorrect;
          r.attempts += 1;
          if (!res.isCorrect) { r.wrongCount += 1; r.inWrongBook = true; r.mastered = false; }
          else { r.inWrongBook = false; }
          r.lastAttemptAt = new Date().toISOString();
          state.showExplanationByQ[q.id] = true;
          saveProgress(); render();
        };
      }
      if ((el = document.getElementById('saveSubjBtn'))) el.onclick = function() {
        var r = ensureRecord(q.id);
        var cd = document.getElementById('codeDraftArea');
        var sd = document.getElementById('subjDraftArea');
        var nd = document.getElementById('qNotesArea');
        if (cd) r.codeDraft = cd.value;
        if (sd) r.subjectiveAnswer = sd.value;
        if (nd) r.notes = nd.value;
        r.attempts = Math.max(1, r.attempts);
        r.lastAttemptAt = new Date().toISOString();
        saveProgress();
        state.banner = { kind: 'ok', text: q.id + ' 作答草稿已保存。' };
        render();
      };
      if ((el = document.getElementById('saveNotesBtn'))) el.onclick = function() {
        var r = ensureRecord(q.id);
        var nd = document.getElementById('qNotesArea');
        if (nd) r.notes = nd.value;
        saveProgress();
        state.banner = { kind: 'ok', text: q.id + ' 学习笔记已保存。' };
        render();
      };
    }

    function resetCriteria() {
      state.customQueueIds = null;
      state.customQueueLabel = null;
      state.criteria = { module: 'ALL', topic: 'ALL', type: 'ALL', difficulty: 'ALL', studyDate: 'ALL', status: 'ALL', onlyBookmarked: false, onlyWrongBook: false, search: '' };
      render();
    }

    function renderPlan() {
      var day = STUDY_PLAN.find(function(d) { return d.date === state.selectedPlanDate; }) || STUDY_PLAN[0];
      if (!day) return '';
      var doneQ = 0, totalQ = 0;
      QUESTIONS.forEach(function(q) { if (q.studyDate === day.date) { totalQ += 1; var r = getRecord(q.id); if (r && r.attempts > 0) doneQ += 1; } });

      var html = '<div class="split-plan">';
      html += '<aside class="list-box">' + STUDY_PLAN.map(function(d) {
        var doneT = d.tasks.filter(function(t) { return state.progress.completedPlanTasks[t.id]; }).length;
        return '<button type="button" class="list-item ' + (d.date === day.date ? 'active' : '') + '" data-plan-date="' + esc(d.date) + '">' +
          '<div class="row-between" style="font-size:12px"><strong class="mono">Day ' + String(d.dayNumber).padStart(2,'0') + ' · ' + esc(d.date) + '</strong><span class="mono tabular">' + doneT + '/' + d.tasks.length + '</span></div>' +
          '<div style="font-size:12px;margin-top:3px;color:#0f172a">' + esc(d.title.replace(/^Day \\d+ · /, '')) + '</div></button>';
      }).join('') + '</aside>';

      html += '<article class="card" style="margin:0">';
      html += '<div class="row-between" style="padding-bottom:14px;border-bottom:1px solid #f1f5f9"><div><div style="font-size:12px;color:#64748b">' + esc(day.date + ' · ' + day.focusModules.join(' / ') + ' · ' + day.totalHours + 'h') + '</div><h2 style="margin:4px 0 0;font-size:20px">' + esc(day.title) + '</h2></div>' +
        '<button type="button" class="btn btn-primary" id="jumpDayQBtn" data-day="' + esc(day.date) + '">进入当日刷题 (' + doneQ + '/' + totalQ + ')</button></div>';

      html += '<h3 style="margin:16px 0 8px;font-size:14px">当日 8 小时执行任务</h3>';
      html += '<div style="border:1px solid #e2e8f0;border-radius:8px">' + day.tasks.map(function(t) {
        var ck = Boolean(state.progress.completedPlanTasks[t.id]);
        return '<label style="display:flex;gap:10px;padding:10px 12px;border-bottom:1px solid #f1f5f9;cursor:pointer;background:' + (ck ? '#f8fafc' : '#fff') + '">' +
          '<input type="checkbox" data-task-id="' + esc(t.id) + '" ' + (ck ? 'checked' : '') + ' />' +
          '<div><div style="font-size:12px;color:#64748b"><strong>' + esc(t.category) + '</strong> · <span class="mono tabular">' + t.hours + ' 小时</span></div><div style="' + (ck ? 'text-decoration:line-through;color:#94a3b8' : '') + '">' + esc(t.label) + '</div></div></label>';
      }).join('') + '</div>';

      html += '<div class="grid-2 hr-top">';
      html += '<div><h3 style="margin:0 0 6px;font-size:14px">学习目标</h3><ul style="padding-left:18px;margin:0">' + day.goals.map(function(x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      html += '<div><h3 style="margin:0 0 6px;font-size:14px">核心必背</h3><ul style="padding-left:18px;margin:0">' + day.mustKnow.map(function(x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      html += '<div><h3 style="margin:10px 0 6px;font-size:14px">独立编码任务</h3><ul style="padding-left:18px;margin:0">' + day.codingTasks.map(function(x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      html += '<div><h3 style="margin:10px 0 6px;font-size:14px">Inventory_Manager_test 实战</h3><ul style="padding-left:18px;margin:0">' + day.projectTasks.map(function(x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      html += '</div>';

      html += '<div class="hr-top"><h3 style="margin:0 0 8px;font-size:14px">当日面试抽查题</h3>' + day.interviewQuestions.map(function(iq, idx) {
        return '<details style="border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;margin-bottom:8px"><summary style="cursor:pointer;font-weight:500">' + (idx + 1) + '. ' + esc(iq.question) + '</summary>' +
          '<div style="margin-top:8px;font-size:13px;color:#334155"><strong>要点：</strong>' + esc(iq.keyPoints.join('；')) + '<br/><strong>参考：</strong>' + esc(iq.sampleAnswer) + '</div></details>';
      }).join('') + '</div>';
      html += '</article></div>';
      return html;
    }

    function bindPlanEvents() {
      document.querySelectorAll('[data-plan-date]').forEach(function(b) {
        b.onclick = function() { state.selectedPlanDate = b.getAttribute('data-plan-date'); render(); };
      });
      document.querySelectorAll('[data-task-id]').forEach(function(cb) {
        cb.onchange = function() {
          var tid = cb.getAttribute('data-task-id');
          state.progress.completedPlanTasks[tid] = cb.checked;
          saveProgress(); render();
        };
      });
      var jb = document.getElementById('jumpDayQBtn');
      if (jb) jb.onclick = function() {
        state.customQueueIds = null;
        state.criteria.studyDate = jb.getAttribute('data-day');
        state.criteria.module = 'ALL';
        state.tab = 'practice';
        render();
      };
    }

    function renderWrongBook() {
      var list = QUESTIONS.filter(function(q) {
        var r = getRecord(q.id);
        if (!r || !r.inWrongBook) return false;
        if (state.wrongModule !== 'ALL' && q.module !== state.wrongModule) return false;
        return true;
      });
      var html = '<section class="card"><div class="row-between"><div><h1 style="margin:0;font-size:20px">错题本与重练队列</h1><div style="font-size:13px;color:#64748b">做错的客观题自动收录于此，重做答对后自动移出。</div></div>' +
        '<button type="button" class="btn btn-primary" id="wbStartRetry" ' + (list.length === 0 ? 'disabled' : '') + '>开始错题重练 (' + list.length + ')</button></div></section>';

      html += '<div class="row-between" style="margin-bottom:14px"><div class="seg-bar">' + ['ALL','Python','Git','HTTP'].map(function(m) {
        return '<button type="button" class="seg-btn ' + (state.wrongModule === m ? 'active' : '') + '" data-wb-mod="' + m + '">' + (m === 'ALL' ? '全部模块' : m) + '</button>';
      }).join('') + '</div><span class="mono tabular" style="font-size:12px;color:#64748b">当前错题数：' + list.length + '</span></div>';

      if (list.length === 0) {
        html += '<div class="card" style="text-align:center;padding:40px"><h3>当前没有错题记录</h3></div>';
      } else {
        html += '<div class="list-box">' + list.map(function(q) {
          var r = getRecord(q.id);
          return '<div style="padding:14px 16px;border-bottom:1px solid #f1f5f9" class="row-between">' +
            '<div><div class="meta-line"><strong class="mono">' + esc(q.id) + '</strong><span>·</span><span>' + esc(q.module + ' · ' + q.topic) + '</span><span>·</span><span style="color:#9f1239">错 ' + r.wrongCount + ' 次</span></div>' +
            '<div style="font-weight:600;margin:4px 0">' + esc(q.title) + '</div>' +
            '<div style="font-size:12px;color:#475569">上次作答：<span class="mono">' + esc(Array.isArray(r.userAnswer) ? r.userAnswer.join(', ') : r.userAnswer) + '</span> | 标准答案：<span class="mono">' + esc(Array.isArray(q.answer) ? q.answer.join(', ') : q.answer) + '</span></div></div>' +
            '<div class="row-wrap"><button type="button" class="btn btn-dark" data-wb-open="' + esc(q.id) + '">单题重做</button><button type="button" class="btn" data-wb-master="' + esc(q.id) + '">标记已掌握</button><button type="button" class="btn" data-wb-remove="' + esc(q.id) + '">移出</button></div>' +
          '</div>';
        }).join('') + '</div>';
      }
      return html;
    }

    function bindWrongEvents() {
      var el;
      if ((el = document.getElementById('wbStartRetry'))) el.onclick = function() { startWrongRetry(state.wrongModule); };
      document.querySelectorAll('[data-wb-mod]').forEach(function(b) {
        b.onclick = function() { state.wrongModule = b.getAttribute('data-wb-mod'); render(); };
      });
      document.querySelectorAll('[data-wb-open]').forEach(function(b) {
        b.onclick = function() {
          resetCriteria();
          state.selectedQId = b.getAttribute('data-wb-open');
          state.tab = 'practice';
          render();
        };
      });
      document.querySelectorAll('[data-wb-master]').forEach(function(b) {
        b.onclick = function() {
          var r = ensureRecord(b.getAttribute('data-wb-master'));
          r.mastered = true; r.inWrongBook = false; r.toReview = false; r.attempts = Math.max(1, r.attempts);
          saveProgress(); render();
        };
      });
      document.querySelectorAll('[data-wb-remove]').forEach(function(b) {
        b.onclick = function() {
          var r = ensureRecord(b.getAttribute('data-wb-remove'));
          r.inWrongBook = false;
          saveProgress(); render();
        };
      });
    }

    function renderInterview() {
      var iv = state.interview;
      if (iv.queue.length === 0 || iv.finished) {
        var html = '<section class="card"><h1 style="margin:0 0 8px;font-size:20px">后端求职面试模拟模式</h1>';
        html += '<p style="color:#475569">抽取面试口述题与项目场景题进行限时口述与要点自评。</p>';
        if (iv.finished && iv.queue.length > 0) {
          html += '<div class="banner ok"><span>本轮模拟完成（' + iv.queue.length + ' 题 · 用时 ' + formatClock(iv.elapsedSec) + '）</span></div>';
        }
        html += '<div class="filter-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-top:16px">' +
          '<div><label class="field-lbl" for="ivMod">模块</label><select id="ivMod"><option value="ALL">全部</option><option value="Python" ' + (iv.module === 'Python' ? 'selected' : '') + '>Python</option><option value="Git" ' + (iv.module === 'Git' ? 'selected' : '') + '>Git</option><option value="HTTP" ' + (iv.module === 'HTTP' ? 'selected' : '') + '>HTTP</option></select></div>' +
          '<div><label class="field-lbl" for="ivCount">题数</label><select id="ivCount"><option value="3" ' + (iv.count === 3 ? 'selected' : '') + '>3 题</option><option value="5" ' + (iv.count === 5 ? 'selected' : '') + '>5 题</option><option value="10" ' + (iv.count === 10 ? 'selected' : '') + '>10 题</option></select></div>' +
          '<div style="display:flex;align-items:flex-end;padding-bottom:8px"><label><input type="checkbox" id="ivIncScen" ' + (iv.includeScenario ? 'checked' : '') + ' /> 包含场景分析题</label></div>' +
        '</div><div style="margin-top:16px"><button type="button" class="btn btn-primary" id="ivStartBtn">开始面试模拟</button></div></section>';
        return html;
      }

      var q = iv.queue[iv.idx];
      var kps = (q.interviewRubric && q.interviewRubric.keyPoints && q.interviewRubric.keyPoints.length)
        ? q.interviewRubric.keyPoints
        : [q.objective, q.scenario, q.interviewQuestion].filter(Boolean);
      var score = kps.length > 0 ? Math.round((iv.checked.length / kps.length) * 100) : 0;

      var html = '<section class="card row-between"><div><strong>面试模拟进行中</strong> · <span class="mono tabular">第 ' + (iv.idx + 1) + ' / ' + iv.queue.length + ' 题</span> · <span id="ivClock" class="mono tabular">' + formatClock(iv.elapsedSec) + '</span></div>' +
        '<button type="button" class="btn" id="ivEndBtn">结束本轮</button></section>';
      html += '<article class="card"><div class="meta-line"><strong class="mono">' + esc(q.id) + '</strong><span>·</span><span>' + esc(q.module + ' · ' + q.topic + ' · ' + q.type) + '</span></div>';
      html += '<h2 style="margin:10px 0">' + esc(q.title) + '</h2>' + renderRichText(q.prompt);
      html += '<div class="hr-top"><label class="field-lbl" for="ivDraftArea">你的回答提纲</label><textarea id="ivDraftArea" rows="5">' + esc(iv.draft) + '</textarea></div>';
      html += '<div class="row-wrap" style="margin-top:12px"><button type="button" class="btn" id="ivToggleRubric">' + (iv.showRubric ? '收起评分标准' : '核对评分要点与参考答案') + '</button>' +
        '<button type="button" class="btn btn-primary" id="ivNextBtn">' + (iv.idx + 1 < iv.queue.length ? '保存并下一题' : '保存并完成') + '</button></div>';

      if (iv.showRubric) {
        html += '<div class="hr-top"><div class="row-between" style="margin-bottom:8px"><strong>勾选你口述命中的得分点：</strong><span class="mono tabular">得分 ' + score + '%</span></div>';
        html += kps.map(function(pt, i) {
          var ck = iv.checked.indexOf(pt) !== -1;
          return '<label style="display:flex;gap:8px;padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;cursor:pointer;background:' + (ck ? '#ecfdf5' : '#fff') + '"><input type="checkbox" data-iv-kp="' + i + '" ' + (ck ? 'checked' : '') + ' /><span>' + esc(pt) + '</span></label>';
        }).join('');
        html += '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px;margin-top:10px"><strong>参考示范回答：</strong><br/>' + esc(q.interviewRubric ? q.interviewRubric.sampleAnswer : q.answer) + '</div></div>';
      }
      html += '</article>';
      return html;
    }

    function bindInterviewEvents() {
      var iv = state.interview;
      var el;
      if ((el = document.getElementById('ivStartBtn'))) el.onclick = function() {
        iv.module = document.getElementById('ivMod').value;
        iv.count = Number(document.getElementById('ivCount').value);
        iv.includeScenario = document.getElementById('ivIncScen').checked;
        var pool = QUESTIONS.filter(function(q) {
          if (iv.module !== 'ALL' && q.module !== iv.module) return false;
          return q.type === '面试口述题' || (iv.includeScenario && q.type === '场景分析题');
        });
        iv.queue = drawRandom(pool, iv.count);
        iv.idx = 0; iv.elapsedSec = 0; iv.finished = false; iv.running = iv.queue.length > 0;
        iv.showRubric = false; iv.draft = ''; iv.checked = [];
        syncIvTimer(); render();
      };
      if ((el = document.getElementById('ivEndBtn'))) el.onclick = function() {
        iv.running = false; iv.queue = []; iv.finished = false; syncIvTimer(); render();
      };
      if ((el = document.getElementById('ivToggleRubric'))) el.onclick = function() {
        var da = document.getElementById('ivDraftArea'); if (da) iv.draft = da.value;
        iv.showRubric = !iv.showRubric; render();
      };
      document.querySelectorAll('[data-iv-kp]').forEach(function(cb) {
        cb.onchange = function() {
          var da = document.getElementById('ivDraftArea'); if (da) iv.draft = da.value;
          var q = iv.queue[iv.idx];
          var kps = (q.interviewRubric && q.interviewRubric.keyPoints && q.interviewRubric.keyPoints.length)
            ? q.interviewRubric.keyPoints
            : [q.objective, q.scenario, q.interviewQuestion].filter(Boolean);
          var pt = kps[Number(cb.getAttribute('data-iv-kp'))];
          if (cb.checked) { if (iv.checked.indexOf(pt) === -1) iv.checked.push(pt); }
          else { iv.checked = iv.checked.filter(function(x) { return x !== pt; }); }
          render();
        };
      });
      if ((el = document.getElementById('ivNextBtn'))) el.onclick = function() {
        var da = document.getElementById('ivDraftArea'); if (da) iv.draft = da.value;
        var q = iv.queue[iv.idx];
        var kps = (q.interviewRubric && q.interviewRubric.keyPoints && q.interviewRubric.keyPoints.length)
          ? q.interviewRubric.keyPoints
          : [q.objective, q.scenario, q.interviewQuestion].filter(Boolean);
        var sc = kps.length > 0 ? Math.round((iv.checked.length / kps.length) * 100) : 0;
        var r = ensureRecord(q.id);
        r.attempts = Math.max(1, r.attempts);
        r.subjectiveAnswer = iv.draft || r.subjectiveAnswer;
        state.progress.interviewSelfScores[q.id] = {
          score: sc, checkedPoints: iv.checked.slice(), selfNote: iv.draft, updatedAt: new Date().toISOString()
        };
        saveProgress();
        if (iv.idx + 1 < iv.queue.length) {
          iv.idx += 1; iv.showRubric = false; iv.draft = ''; iv.checked = [];
        } else {
          iv.running = false; iv.finished = true; syncIvTimer();
        }
        render();
      };
    }

    function render() {
      var stats = computeStats();
      renderNav(stats);
      var root = document.getElementById('appRoot');
      var bodyHtml = renderBanner();
      if (state.tab === 'overview') bodyHtml += renderOverview(stats);
      else if (state.tab === 'practice') bodyHtml += renderPractice();
      else if (state.tab === 'plan') bodyHtml += renderPlan();
      else if (state.tab === 'wrong') bodyHtml += renderWrongBook();
      else if (state.tab === 'interview') bodyHtml += renderInterview();
      root.innerHTML = bodyHtml;

      var cb = document.getElementById('closeBannerBtn');
      if (cb) cb.onclick = function() { state.banner = null; render(); };
      document.getElementById('brandHome').onclick = function() { state.tab = 'overview'; render(); };

      if (state.tab === 'overview') bindOverviewEvents();
      else if (state.tab === 'practice') bindPracticeEvents();
      else if (state.tab === 'plan') bindPlanEvents();
      else if (state.tab === 'wrong') bindWrongEvents();
      else if (state.tab === 'interview') bindInterviewEvents();
    }

    render();
  })();
  </script>
</body>
</html>`;
}

function main() {
  const qRaw = fs.readFileSync(QUESTIONS_PATH, 'utf-8');
  const pRaw = fs.readFileSync(PLAN_PATH, 'utf-8');
  const html = buildHtml(qRaw, pRaw);
  fs.writeFileSync(OUT_HTML, html, 'utf-8');
  console.log(`Generated standalone offline HTML: ${OUT_HTML} (${(html.length / 1024).toFixed(1)} KB)`);
}

main();
