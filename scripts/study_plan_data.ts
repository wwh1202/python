import type { StudyDay } from '../src/types/question';

export const STUDY_PLAN: StudyDay[] = [
  {
    date: '12月16日',
    dayNumber: 1,
    title: 'Day 01 · Python 环境与变量基础 + Git 工作区初始化',
    focusModules: ['Python', 'Git'],
    totalHours: 8,
    goals: [
      '彻底打牢 Python 变量引用语义、基础数据类型、运算符与输入输出规范',
      '厘清 bool 与 int 继承关系、浮点数精度及 is vs == 本质差异',
      '用 Git 初始化并规范跟踪 Inventory_Manager_test 仓库基础工作流',
    ],
    mustKnow: [
      'Python 变量是对象引用而非固定内存盒子；is 比对象地址，== 比值相等',
      'bool 是 int 子类：isinstance(True, int) 为 True，校验整数必须排除 bool',
      'input() 恒返回 str；整数/浮点运算与 f-string 格式化（:.2f）',
      'Git 三大区域（工作区、暂存区、本地仓库）及 init / status / add / commit',
    ],
    codingTasks: [
      '手写商品信息录入解析函数：清洗输入并安全转换价格（>0）与库存（非负整数且排除 bool）',
      '练习 f-string 对齐打印商品价目表小票格式与数值校验边界',
      '独立完成 12月16日 Python 与 Git 对应编码题且无语法提示报错',
    ],
    projectTasks: [
      '核查 Inventory_Manager_test 目录结构并初始化/整理 Git 仓库提交历史',
      '配置基础 .gitignore 忽略 __pycache__/、.venv/、.pytest_cache/ 等衍生文件',
      '在 main.py 或校验入口排查所有 input() 转数字未校验或 is == 误用处',
    ],
    practiceTarget: '完成 12月16日对应全部题目（Python PY-001..060 + Git 基础），客观题正确率 ≥ 85%',
    reviewTasks: [
      '默写 Python 不可变 vs 可变基础类型清单与 is vs == 判断口诀',
      '重刷今日全部错题并口述 2 道面试提问直至不看参考答案能讲清因果',
    ],
    acceptanceCriteria: [
      '能脱口而出“为什么校验整数时要先排除 bool”和“Git 暂存区存在的价值”',
      'Inventory_Manager_test 工作区 git status 干净且忽略规则已生效',
    ],
    interviewQuestions: [
      {
        question: 'Python 里 `a == b` 和 `a is b` 有什么区别？为什么写 `if x is 1000:` 是危险写法？',
        keyPoints: ['== 调用 __eq__ 比较值相等', 'is 比较 id() 内存身份标识', 'CPython 小整数缓存仅覆盖 [-5, 256] 且属实现细节，判断 None 才用 is None'],
        sampleAnswer: '`==` 比较两个对象的值是否相等，`is` 比较两者是不是同一个内存对象。虽然 CPython 对 -5 到 256 的小整数有缓存复用导致有时 `is` 凑巧为 True，但超过范围或不同表达式算出的整数往往不是同一对象，所以除了单例 `None` 用 `is None` 外，数值与字符串比较一律用 `==`。',
      },
      {
        question: 'Git 中的工作区、暂存区（Index）和本地仓库分别负责什么？为什么不直接一步 commit 省掉 git add？',
        keyPoints: ['工作区编辑目录、暂存区决定下次提交快照内容、仓库保存不可变提交树', 'git add 允许把同一批改动拆分成逻辑独立的干净提交', '支持 git add -p 精细挑选片段并拦截临时调试代码混入提交'],
        sampleAnswer: '工作区是磁盘当前代码，暂存区是准备打包进下一次快照的“发货清单”，本地仓库则是永久历史版本库。保留暂存区让我们能在一堆同时改动的文件里拆出逻辑清晰的独立提交（比如先提交修复、再单独提交测试），还能在 `git diff --staged` 复查把关，避免把临时调试代码一块带进历史。',
      },
    ],
    tasks: [
      { id: 'd01-t1', category: '知识背诵与输入', hours: 1.5, label: '精读 Python 变量模型/类型/运算符与 Git 三区概念笔记，梳理易混坑点' },
      { id: 'd01-t2', category: '独立编码', hours: 2.0, label: '独立手写商品单条字段类型与数值边界校验函数 + f-string 报表输出' },
      { id: 'd01-t3', category: '项目实践', hours: 1.5, label: '为 Inventory_Manager_test 整理 .gitignore 与规范初始 Git 提交' },
      { id: 'd01-t4', category: '刷题与面试', hours: 1.0, label: '刷完 12月16日全部题库并录音自测 2 道核心面试口述题' },
      { id: 'd01-t5', category: '累计复习', hours: 2.0, label: '整理首日错题本、复写出错代码并完成全天知识结构化复盘' },
    ],
  },
  {
    date: '12月17日',
    dayNumber: 2,
    title: 'Day 02 · 条件判断与循环控制 + Git 日志与 diff 对比',
    focusModules: ['Python', 'Git'],
    totalHours: 8,
    goals: [
      '掌握卫语句（Guard Clauses）消除深层嵌套 if/else 提升代码可读性',
      '精通 for / while / enumerate / zip 与循环中安全修改列表陷阱',
      '熟练使用 git log / git diff 审查历史变更与暂存前后差异',
    ],
    mustKnow: [
      'and/or 短路求值与真值表（0、""、[]、{}、None 为假）',
      'for...else 只有在循环未被 break 中断时才触发（适合查找未命中处理）',
      '绝不在正序遍历列表的同时 remove() 删除元素（会跳过紧邻后一位）',
      'git diff（工作区 vs 暂存区）与 git diff --staged（暂存区 vs HEAD）',
    ],
    codingTasks: [
      '用卫语句重构多分支库存扣减/订单折扣校验逻辑，消除 4 层嵌套缩进',
      '使用 enumerate 与列表推导式安全过滤下架/零库存商品，避免边遍历边删除 Bug',
      '实现命令行交互菜单 while True 循环的安全退出、非法输入重试与最大尝试保护',
    ],
    projectTasks: [
      '排查 Inventory_Manager_test 中检索与批量删除商品循环是否存在边迭代边删除隐患',
      '用 git diff --staged 在提交前审查每一行改动并完善历史 commit 信息',
    ],
    practiceTarget: '完成 12月17日全部题目（Python PY-061..120 + Git log/diff），巩固边界与循环追踪能力',
    reviewTasks: [
      '累计复习 12月16日全部错题与标记待复习题（1.0h）',
      '抽查默写 Python 真值假值边界（`0` vs `None` 区别）并重写昨日易错校验函数（1.0h）',
    ],
    acceptanceCriteria: [
      '不再写出 `if ok == True:` 或超过 3 层缩进的条件分支',
      '能靠 git log --oneline -n 10 与 git diff 快速定位改错了哪行代码',
    ],
    interviewQuestions: [
      {
        question: '为什么在 Python 里不能在 `for item in items:` 遍历列表的同时直接调用 `items.remove(item)` 删除元素？正确写法有哪些？',
        keyPoints: ['删除元素导致后续元素左移而内部索引指针依然+1递增，跳过相邻元素', '推荐用列表推导式生成新列表', '或切片副本遍历 `items[:]` / 倒序索引删除 / 原地切片赋值 `items[:] = [...]`'],
        sampleAnswer: '遍历时底层迭代器按索引 0,1,2... 递增读取，当删掉下标 0 的元素后，原来下标 1 的元素会立刻往前挤到下标 0，但下一步迭代器直接跳去读下标 1，结果原本紧挨着的第二个目标元素被漏检跳过！工程上最推荐用列表推导式重建新列表；如果必须原地修改供外部引用可见，就写 `items[:] = [x for x in items if keep(x)]`。',
      },
      {
        question: '在实际项目中，`git diff`、`git diff --staged` 和 `git diff HEAD` 分别在看哪两份状态的差异？',
        keyPoints: ['git diff 看工作区相对暂存区的未暂存修改', 'git diff --staged/--cached 看暂存区相对 HEAD 的待提交改动', 'git diff HEAD 看工作区+暂存区全部未提交改动相对最新提交'],
        sampleAnswer: '日常提交前我一定会习惯跑一下 `git diff --staged` 确认将要打进本次 Commit 的准确变动，防止误把 `print` 调试语句塞进去；而 `git diff` 只看还没 `git add` 的改动，`git diff HEAD` 则是直接对比当前工作目录与最近一次提交的总差异。',
      },
    ],
    tasks: [
      { id: 'd02-t1', category: '知识背诵与输入', hours: 1.5, label: '学习短路求值、卫语句重构、for...else 与 git log/diff 常用组合参数' },
      { id: 'd02-t2', category: '独立编码', hours: 2.0, label: '手写卫语句订单检验与无漏删安全批量清理商品算法' },
      { id: 'd02-t3', category: '项目实践', hours: 1.5, label: '重构 Inventory_Manager_test 菜单主循环与批量清理循环，提交前跑 git diff 审查' },
      { id: 'd02-t4', category: '刷题与面试', hours: 1.0, label: '完成 12月17日题库训练与面试口述自测' },
      { id: 'd02-t5', category: '累计复习', hours: 2.0, label: '累计滚动复习 Day 01 错题 + Day 02 核心代码阅读追踪复盘' },
    ],
  },
  {
    date: '12月18日',
    dayNumber: 3,
    title: 'Day 03 · 字符串深度处理与清洗 + Git 撤销恢复（restore / reset）',
    focusModules: ['Python', 'Git'],
    totalHours: 8,
    goals: [
      '精通字符串不可变性、切片、strip/split/join、大小写规范化与模糊匹配清洗',
      '清晰分辨 Git restore、reset（--soft/--mixed/--hard）与 revert 的破坏边界',
    ],
    mustKnow: [
      'str 不可变：循环大量 += 拼串时间复杂度 O(n^2)，推荐收集进列表再 "".join()',
      'strip("ab") 剥除的是字符集合而非整串前缀，去准确前缀/后缀用 removeprefix/removesuffix',
      'git restore 撤销工作区或取消暂存（--staged）；reset 移动当前分支指针，严禁对已推送公共分支强改写',
    ],
    codingTasks: [
      '实现商品 SKU 编码规范化清洗函数（去首尾空白、统一大写、校验合法字符集与长度）',
      '编写日志关键词检索与库存表格文本对齐格式化函数（处理中英文及大小写不敏感匹配）',
    ],
    projectTasks: [
      '在 Inventory_Manager_test 中统一商品名称和 SKU 的输入清洗入口，防止 `" p001 "` 和 `"P001"` 重复建档',
      '在临时分支演练 git restore --staged 与 git reset --soft 整理凌乱提交而不丢工作成果',
    ],
    practiceTarget: '完成 12月18日全部题目（PY-121..180 + Git restore/reset），掌握字符串高频切片与清洗陷阱',
    reviewTasks: [
      '累计重刷 Day 01—Day 02 错题本记录并复写对应编码题（1.0h）',
      '对比默写 `removeprefix` vs `lstrip`、`git reset` 三参数 vs `git revert`（1.0h）',
    ],
    acceptanceCriteria: [
      '能一眼避开 `str.lstrip("sku_")` 误删字符与循环 `+=` 拼串陷阱',
      '明确知道已 push 到远端协作分支时必须用 `git revert` 而非 `reset --hard`',
    ],
    interviewQuestions: [
      {
        question: '为什么在 Python 循环里用 `s += chunk` 拼接成千上万段文本效率很差，推荐怎么写？',
        keyPoints: ['Python str 不可变，每次 += 都需重新分配新内存并复制全部已有字符', '整体累积拷贝开销 O(n^2)', '将片段存入 list 后一次 `"".join(parts)` 达到线性 O(n) 且更省内存'],
        sampleAnswer: '因为字符串是不可变对象，循环里写 `s += chunk` 每次都可能新建一块越来越大的内存并把旧内容整体复制一遍，大数据量下退化成 $O(n^2)$。把片段先放进列表，最后用 `"".join(parts)` 一次算出总长度并拷贝，复杂度降到稳定的 $O(n)$。',
      },
      {
        question: '`git reset --soft`、`--mixed`、`--hard` 有什么区别？什么情况下绝对不能用 `git reset`？',
        keyPoints: ['--soft 只移动分支指针，保留暂存区和工作区', '--mixed（默认）移动指针并重置暂存区，保留工作区代码', '--hard 同时强行覆盖暂存区与工作区，未追踪外易丢代码', '已 push 到他人共享分支的提交禁止 reset 强推，必须改用 git revert'],
        sampleAnswer: '`--soft` 只回退提交指针但保留所有暂存和代码改动，最适合合并或重写本地还没 push 的几条碎提交；`--mixed` 是默认模式，退回未暂存状态但文件还在；`--hard` 会连磁盘工作区代码一并清回旧版本，容易弄丢未提交代码。只要代码已经推送到多人共享的远端分支，就绝不能用 reset 改写历史强推，应使用 `git revert` 产生反向提交保证协作安全。',
      },
    ],
    tasks: [
      { id: 'd03-t1', category: '知识背诵与输入', hours: 1.5, label: '研读 Python 字符串方法边界（join/split/strip/removeprefix）与 Git restore/reset/revert' },
      { id: 'd03-t2', category: '独立编码', hours: 2.0, label: '独立实现 SKU 规范化清洗器、多格式商品文本解析器与安全模糊搜索' },
      { id: 'd03-t3', category: '项目实践', hours: 1.5, label: '在 Inventory_Manager_test 加入大小写/空白归一化校验消除重复 SKU' },
      { id: 'd03-t4', category: '刷题与面试', hours: 1.0, label: '完成 12月18日题库与撤销恢复策略口述演练' },
      { id: 'd03-t5', category: '累计复习', hours: 2.0, label: '滚动复习 Day 01—02 错题并巩固字符串/Git 核心差异卡片' },
    ],
  },
  {
    date: '12月19日',
    dayNumber: 4,
    title: 'Day 04 · 集合数据结构（list/tuple/dict/set/嵌套）+ Git 分支创建切换',
    focusModules: ['Python', 'Git'],
    totalHours: 8,
    goals: [
      '掌握 list/tuple/dict/set 的时间复杂度选型、哈希约束与嵌套数据结构遍历',
      '深入避开可变默认参数 `def f(x=[])`、浅拷贝 `[[]]*3` 与字典遍历修改踩坑',
      '养成基于特性分支（feature branch）隔离开发新功能的 Git 习惯',
    ],
    mustKnow: [
      'in 查找成员：set/dict 平均 O(1)，list/tuple O(n)；dict 键与 set 元素必须可哈希',
      '单元素元组必须带逗号 `(1,)`；命名元组/数据类结构化表示多字段',
      'dict.get() / setdefault() / defaultdict() / Counter() 选型场景',
      'git branch / git switch -c 创建切换分支，分支指针本质是指向 Commit 的轻量移动指针',
    ],
    codingTasks: [
      '手写商品集合按 SKU 索引建字典、多条件去重（保持原顺序）与订单按分类聚合统计报表',
      '手写嵌套订单数据结构（订单含多行商品明细）的库存校验与总金额汇总',
    ],
    projectTasks: [
      '在 Inventory_Manager_test 新建分支 `feat/order-summary`，优化商品索引查找与分类统计',
      '检查项目字典取值逻辑，用 `.get()` 或显式 `KeyError` 边界处理替代裸下标崩溃风险',
    ],
    practiceTarget: '完成 12月19日全部题目（PY-181..240 + Git 分支基础），熟练操作嵌套 dict/list',
    reviewTasks: [
      '滚动复习 Day 01—Day 03 错题及标记待复习题（1.2h）',
      '对比 list/tuple/dict/set 底层查找、去重与可变性，自测手写 `[[]]*3` 陷阱（0.8h）',
    ],
    acceptanceCriteria: [
      '能用 `dict[sku]` O(1) 替代大列表中每条订单 `for p in products` 嵌套慢查询',
      '熟练用 `git switch -c` 切分支隔离工作，不再全部堆在 main 分支',
    ],
    interviewQuestions: [
      {
        question: '为什么在需要频繁判断 `if sku in existing_skus:` 时要用 `set` 或 `dict` 而不是 `list`？底层原理是什么？',
        keyPoints: ['list 线性扫描 O(n)', 'set/dict 基于哈希表（Hash Table）平均 O(1)', '前提是元素必须不可变可哈希（实现 __hash__ 与 __eq__）'],
        sampleAnswer: '`list` 的成员判断需要从头到尾逐个对比，复杂度是 $O(n)$；而 `set` 和 `dict` 底层是哈希表，通过计算对象的哈希值直接定位槽位，平均查找时间复杂度是常数级 $O(1)$。数据上万条时性能差距立竿见影。但这也决定了放进 set 或作 dict 键的对象必须可哈希不可变（如 str/int/tuple，而不能是 list/dict）。',
      },
      {
        question: '为什么 `rows = [{}] * 3` 后修改 `rows[0]["a"] = 1` 会让 3 行全都变成 `{"a": 1}`？',
        keyPoints: ['序列乘法复制的是内部同一个可变对象的引用而非独立副本', '三项指向同一个内存字典对象', '正确做法是用列表推导式 `[{} for _ in range(3)]`'],
        sampleAnswer: '列表乘法 `[{}] * 3` 并没有创建 3 个独立的空字典，而是把同一个空字典对象的内存引用复制了 3 份放进外层列表里。所以无论改哪一行都在修改同一块内存。必须使用列表推导式 `[{} for _ in range(3)]` 在每次迭代生成独立的新字典。',
      },
    ],
    tasks: [
      { id: 'd04-t1', category: '知识背诵与输入', hours: 1.5, label: '梳理四大容器复杂度/可哈希性/嵌套结构访问与 Git 分支模型原理' },
      { id: 'd04-t2', category: '独立编码', hours: 2.0, label: '实现商品分类聚合、保序去重与多层嵌套订单金额总览生成器' },
      { id: 'd04-t3', category: '项目实践', hours: 1.5, label: '开 Git 分支优化 Inventory_Manager_test 订单查找与分类汇总性能' },
      { id: 'd04-t4', category: '刷题与面试', hours: 1.0, label: '完成 12月19日刷题并与参考代码逐行对照重构' },
      { id: 'd04-t5', category: '累计复习', hours: 2.0, label: '回顾 Day 01—03 错题，重敲最容易混淆的嵌套结构读写题目' },
    ],
  },
  {
    date: '12月20日',
    dayNumber: 5,
    title: 'Day 05 · 函数、作用域、*args/**kwargs 与类型注解 + Git Merge/Rebase 与冲突解决',
    focusModules: ['Python', 'Git'],
    totalHours: 8,
    goals: [
      '吃透 LEGB 作用域规则、闭包与可变默认参数 `def f(items=[])` 陷阱',
      '熟练应用位置/关键字/仅限关键字 `*` 参数、`*args/**kwargs` 解包及现代类型注解',
      '彻底掌握 Git Fast-Forward / 三路合并（Merge）、变基（Rebase）与手工解决冲突实战',
    ],
    mustKnow: [
      '函数默认参数在 def 定义时仅求值一次：可变默认值一律设 None 并在函数体内初始化',
      'LEGB 作用域（Local -> Enclosing -> Global -> Builtin），`nonlocal`/`global` 谨慎原则',
      'Python 3.10+ 类型注解（`dict[str, int] | None`），仅限关键字参数 `*, strict: bool = False`',
      'Merge 保留分叉拓扑历史，Rebase 线性重放提交（黄金法则：绝不 Rebase 已推送给他人的公共分支）',
    ],
    codingTasks: [
      '重构商品动态筛选器：用命名参数与类型注解支持可选价格区间、分类与排序策略',
      '编写带 `*, force: bool = False` 的严格参数接口及安全合并覆盖配置的 `**kwargs` 装饰/辅助函数',
    ],
    projectTasks: [
      '为 Inventory_Manager_test 的 managers 核心函数补齐清晰类型注解（Type Hints）与文档字符串',
      '故意制造并亲手在分支上解决一次 Git Merge Conflict，核查冲突标记后完整跑通测试再提交',
    ],
    practiceTarget: '完成 12月20日全部题目（PY-241..300 + Git merge/rebase/冲突），彻底告别函数作用域坑',
    reviewTasks: [
      '累计重做 Day 01—Day 04 重点错题与待复习收藏题（1.2h）',
      '口述复盘 Merge vs Rebase 选型及“绝对禁止对公共分支 Rebase”的原因（0.8h）',
    ],
    acceptanceCriteria: [
      '绝不再写出 `def add(item, cache=[]):` 这种隐藏状态炸弹',
      '面对 `<<<<<<< HEAD` 冲突标记时镇定定位双方修改、手工裁剪后 `git add` 完成合并',
    ],
    interviewQuestions: [
      {
        question: '为什么 Python 函数参数绝对不能写 `def add_item(item, target=[]):`？底层为什么会“串数据”？',
        keyPoints: ['def 是可执行语句，默认参数对象在模块加载定义函数那一刻求值生成一次并保存在 `__defaults__` 中', '每次省略该参数调用都共享修改同一个列表对象', '标准写法是设为 `target: list | None = None`，内部写 `if target is None: target = []`'],
        sampleAnswer: '在 Python 中函数是一等对象，默认参数是在 `def` 执行定义函数时**只求值一次**并绑定在函数对象的 `__defaults__` 元组里的。如果默认值是个可变列表，每次不传参调用都在往同一份历史列表里追加，导致不同调用甚至不同用户请求之间互相串数据。正确做法永远是默认值设 `None`，在函数体内 `if target is None: target = []` 按需新建。',
      },
      {
        question: '`git merge` 和 `git rebase` 有什么区别？什么情况下绝对不能使用 `git rebase`？',
        keyPoints: ['merge 生成新的合并节点保留原分叉时间线', 'rebase 把当前分支提交逐一拿下来接在目标主干顶端形成线性整洁历史', 'rebase 会生成全新的 Commit SHA-1 哈希等于改写历史', '黄金法则：已推送到多人共享远端分支的提交绝对不能 rebase'],
        sampleAnswer: '`merge` 会忠实保留各分支原本的分叉轨迹并产生一个合并提交；`rebase` 则是把本地开发分支的提交重新应用到最新主干顶端，让项目历史成一条清晰线性直线，非常方便以后查日志。但因为 rebase 会彻底改写原提交的哈希值，一旦某分支已经被别人拉走协作开发，再强行 rebase 强推会导致团队历史分叉冲突灾难，所以只建议在自己的私有本地开发分支上整理使用 rebase。',
      },
    ],
    tasks: [
      { id: 'd05-t1', category: '知识背诵与输入', hours: 1.5, label: '吃透 LEGB 作用域、默认参数求值时机、类型注解与 Merge/Rebase 黄金法则' },
      { id: 'd05-t2', category: '独立编码', hours: 2.0, label: '编写强类型注解商品筛选函数与解包传参装饰器/转发器' },
      { id: 'd05-t3', category: '项目实践', hours: 1.5, label: '补全 Inventory_Manager_test managers 函数类型注解并实战演练解决一次 Merge 冲突' },
      { id: 'd05-t4', category: '刷题与面试', hours: 1.0, label: '刷完 12月20日全部题目并自测 2 道面试高频题' },
      { id: 'd05-t5', category: '累计复习', hours: 2.0, label: '系统复盘 Day 01—04 错题并二刷重难点函数与分支题' },
    ],
  },
  {
    date: '12月21日',
    dayNumber: 6,
    title: 'Day 06 · 模块包导入、异常体系、自定义异常、datetime 与深浅拷贝',
    focusModules: ['Python'],
    totalHours: 8,
    goals: [
      '掌握包/模块导入机制（`if __name__ == "__main__":`、绝对导入与循环导入解耦）',
      '熟练设计业务自定义异常体系与异常链（`raise ... from exc`），严防裸 `except:` 吞错',
      '彻底分辨浅拷贝 vs 深拷贝共享嵌套子对象陷阱，规范使用带时区 `timezone.utc` datetime',
    ],
    mustKnow: [
      '严禁裸 `except:` 或宽泛 `except Exception: pass` 静默吞异常（会连 KeyboardInterrupt/拼写 Bug 一起掩盖）',
      'Custom Exception 继承自 Exception，附带结构化业务字段（sku/available/requested）',
      'copy.copy() 浅拷贝仍共享内层可变 list/dict；copy.deepcopy() 彻底递归隔离',
      'datetime.now(timezone.utc) 显式带时区取代已淘汰无时区 naive utcnow()',
    ],
    codingTasks: [
      '为库存系统设计清晰异常基类与子类（ProductNotFoundError / InsufficientStockError / DuplicateSkuError）',
      '实现安全库存批量预演沙盒（用 deepcopy 复制状态模拟扣减，失败不污染真实库存）',
      '手写商品订单到期/促销有效期校验函数，正确比较带时区 UTC 时间与 ISO-8601 字符串解析',
    ],
    projectTasks: [
      '把 Inventory_Manager_test 里混乱的 `ValueError`/`print("出错")` 升级为语义清晰的自定义业务异常并在入口统一捕获展示',
      '排查并统一项目内的导入方式与 `__main__` 入口保护，消除相对导入在直接运行时报 `ImportError`',
    ],
    practiceTarget: '完成 12月21日全部题目（PY-301..360），精通异常设计与深浅拷贝隔离',
    reviewTasks: [
      '累计重刷 Day 01—Day 05 错题本记录，清理已掌握题目，保留易忘知识点卡片（1.2h）',
      '不看笔记独立手写一次自定义异常类体系 + deepcopy 快照演练（0.8h）',
    ],
    acceptanceCriteria: [
      '项目中不再出现裸 `except:` 或吞错误 `pass`',
      '能清晰向他人解释浅拷贝修改内层列表为什么会把原库存表一起改坏',
    ],
    interviewQuestions: [
      {
        question: '在业务代码里为什么要单独定义 `InsufficientStockError` 这类自定义异常，而不是全用 `ValueError` 或直接返回 `False`？',
        keyPoints: ['返回 False/None 丢失了失败原因且极易被调用方忽略判断', '全抛 ValueError 让上层无法区分“参数格式不对（应返422）”和“库存冲突（应返409）”', '自定义异常携带 sku/库存上下文字段且精准分离捕获分支'],
        sampleAnswer: '直接返回 `False` 很容易被调用方忘了检查而把流程跑下去，且完全丢掉了失败原因上下文；全都抛内置 `ValueError` 则混为一谈——参数传负数是输入校验错（未来在 API 层对应 `422`），而商品不存在对应 `404`、库存不足对应 `409`。定义语义清晰的自定义异常并附带 `sku`、`requested` 等属性，能让调用方分层精准拦截处理、打日志并映射到正确状态码。',
      },
      {
        question: 'Python 里的 `copy.copy()` 浅拷贝和 `copy.deepcopy()` 深拷贝有什么本质区别？什么时候会发生修改副本却把原数据改坏？',
        keyPoints: ['浅拷贝只新建最外层容器，里面嵌套的可变子容器仍指向同一内存对象', '只要修改嵌套字典或二维列表里的元素，原件与副本会同时被改', 'deepcopy 递归复制整棵对象图完全隔离'],
        sampleAnswer: '浅拷贝 `dict.copy()` 或 `list[:]` 只复制了最外层的壳，里面放着的子列表或子字典依然只是引用指向原来那份内部对象。比如把一份含商品明细列表的订单做浅拷贝后修改其中某条明细数量，原订单也会跟着变！需要真正隔离修改嵌套结构（如库存预演、配置快照备份）时，必须使用 `copy.deepcopy()`。',
      },
    ],
    tasks: [
      { id: 'd06-t1', category: '知识背诵与输入', hours: 1.5, label: '精读模块导入机制、自定义异常与异常链、带时区 datetime 与深浅拷贝' },
      { id: 'd06-t2', category: '独立编码', hours: 2.0, label: '手写库存异常层次树、deepcopy 试算沙盒与时区安全促销过期判定器' },
      { id: 'd06-t3', category: '项目实践', hours: 1.5, label: '升级 Inventory_Manager_test 异常体系并规范入口统一异常处理' },
      { id: 'd06-t4', category: '刷题与面试', hours: 1.0, label: '完成 12月21日 60 道专项题及面试口述自检' },
      { id: 'd06-t5', category: '累计复习', hours: 2.0, label: '累计复习前 5 天错题本并抽检本周核心语法陷阱' },
    ],
  },
  {
    date: '12月22日',
    dayNumber: 7,
    title: 'Day 07 · 文件读写、pathlib 与 JSON 原子持久化（Inventory 核心基石）',
    focusModules: ['Python'],
    totalHours: 8,
    goals: [
      '掌握 `pathlib.Path` 跨平台路径操作（Windows/Linux 无缝兼容）',
      '彻底搞懂为什么修改 JSON 必须重新 `save_json`、为什么不能用 `"a"` 模式追加 JSON',
      '写出工业级防半截坏文件原子持久化（同目录 `.tmp` + `flush/fsync` + `os.replace`）',
    ],
    mustKnow: [
      'JSON 是单根节点整体文档，用 "a" 追加会在末尾贴出两个拼接对象直接破坏语法报 JSONDecodeError',
      '所有文本/JSON 读写必须显式传 `encoding="utf-8"`，消除 Windows 默认 GBK 跨平台隐患',
      '文件尚未存在（首次启动）与文件为空/损坏的防御策略，区别“不存在默认为空”与“真损坏勿静默覆写”',
      'pathlib.Path / 拼接、`mkdir(parents=True, exist_ok=True)` 与路径穿越安全校验 `is_relative_to`',
    ],
    codingTasks: [
      '从零独立默写出带异常区分、原子写盘与备份保护的 `load_json` 与 `safe_save_json`',
      '实现自动定位项目根目录 `Path(__file__).resolve().parent.parent` 摆脱对运行 cwd 工作目录的脆弱依赖',
    ],
    projectTasks: [
      '全面重构 `Inventory_Manager_test/utils/file_handler.py`：引入 `pathlib`、`encoding="utf-8"` 与原子 `os.replace` 替换',
      '检查项目所有写数据路径（商品/订单），确认每处内存变更后都可靠持久化到磁盘',
    ],
    practiceTarget: '完成 12月22日全部题目（PY-361..420），把 `file_handler.py` 打磨到面试能现场白板写出的水平',
    reviewTasks: [
      '累计复习 Day 01—Day 06 错题本，重点攻克前期容器与异常组合题（1.2h）',
      '遮住答案完整手敲一遍 `safe_save_json` 原子写入与目录穿越检验（0.8h）',
    ],
    acceptanceCriteria: [
      '哪怕写到一半手动抛模拟异常中断，原 `products.json` 依然保持完整可读丝毫无损',
      '无论从哪级子目录执行脚本，程序都能准确找到 `data/products.json`',
    ],
    interviewQuestions: [
      {
        question: '在你的 `Inventory_Manager_test` 项目中，为什么修改了内存商品列表后还要重新调用 `save_json`，为什么不能用 `"a"` 追加模式往 `products.json` 里写一条新商品？',
        keyPoints: ['Python 变量改的只是进程易失内存对象，进程退出即销毁', 'JSON 语法要求整个文件只能有一个单一顶层根节点（如 `[...]`）', '用 "a" 模式追加会在 `[...]` 外面再粘一个 `{...}` 导致语法崩坏报错', '而且直接用 "w" 覆写半途中断会毁坏原文件，应写同目录临时文件再 os.replace 原子替换'],
        sampleAnswer: '我们读取进内存的列表只是操作系统的进程内存副本，修改它并不会自动同步到硬盘，程序一退出数据就丢了。而往 `products.json` 保存时绝对不能偷懒用 `"a"` 追加模式：因为标准 JSON 要求整个文件是一个合法的单根节点（比如整个大数组 `[...]`），如果在闭合方括号后面直接追加新字典会变成非法语法，下次 `json.load` 直接报错崩溃。更进一步，在覆盖保存整份 JSON 时也不能直接 `"w"` 打开覆写，为了防写一半断电变半截坏文件，我在 `file_handler.py` 里用的是写同目录 `.tmp` 临时文件并 `os.replace` 原子替换。',
      },
      {
        question: '为什么在 Windows 上写 Python 读写文件几乎永远强调要显式写上 `encoding="utf-8"`？',
        keyPoints: ['不传 encoding 时 Python 沿用操作系统区域默认编码', '中文 Windows 默认常是 cp936/GBK，Linux/macOS 则是 UTF-8', '同一份 UTF-8 JSON 在 Windows 不指定编码打开直接乱码或抛 UnicodeDecodeError'],
        sampleAnswer: '如果不传 `encoding`，Python 会采用操作系统的默认 locale 编码——Linux 下通常是 UTF-8，而中文版 Windows 默认常常是 GBK（cp936）。把一台电脑生成的包含中文商品名的 UTF-8 JSON 文件拿到 Windows 上用默认 `open()` 打开就会直接报 `UnicodeDecodeError` 或写出乱码。因此所有文件操作强制指定 `encoding="utf-8"` 是跨平台的最基本铁律。',
      },
    ],
    tasks: [
      { id: 'd07-t1', category: '知识背诵与输入', hours: 1.5, label: '精读 Python pathlib/json/os.replace 文档与 JSON 文件损坏经典事故解析' },
      { id: 'd07-t2', category: '独立编码', hours: 2.0, label: '默写工业级 load_json 与原子写入 safe_save_json，带目录穿越及坏文件保护' },
      { id: 'd07-t3', category: '项目实践', hours: 1.5, label: '全面重构升级 Inventory_Manager_test/utils/file_handler.py 持久化底层' },
      { id: 'd07-t4', category: '刷题与面试', hours: 1.0, label: '完成 12月22日 60 题刷题与本项目核心面试追问演练' },
      { id: 'd07-t5', category: '累计复习', hours: 2.0, label: '第一周中期大复盘：滚动消灭 Day 01—06 遗留错题与薄弱知识点' },
    ],
  },
  {
    date: '12月23日',
    dayNumber: 8,
    title: 'Day 08 · 面向对象核心（类/实例属性、@property、继承与组合）',
    focusModules: ['Python'],
    totalHours: 8,
    goals: [
      '精准分辨类属性（尤其可变类属性全实例共享坑）与实例属性',
      '用 `@property` + `@prop.setter` 守护对象状态不变式（防负库存/负价格）',
      '理解继承（`super()`、MRO）与“组合优于继承（Composition over Inheritance）”架构选型',
    ],
    mustKnow: [
      '在 class 下直接定义 `items = []` 会被所有实例共享！可变成员必须在 `__init__` 里绑定到 `self`',
      '`@property` 的 setter 陷阱：`__init__` 中要赋 `self.price = price` 才会走过 setter 校验！',
      '`__repr__`（给开发者调试看的明确表示）vs `__str__`（面向用户的友好展示）',
      'Manager 管理类通常组合持有 Repository/Storage 实例，而不是奇怪地去继承文件类',
    ],
    codingTasks: [
      '手写完整领域实体类 `Product` 与 `Order`（含 `@property` 校验单价/库存、受控 `adjust_stock` 扣减方法与 `to_dict`/`from_dict`）',
      '用组合方式重构 `ProductManager`，使存储层可插拔替换',
    ],
    projectTasks: [
      '审查 `Inventory_Manager_test/managers/` 下的 `ProductManager` 与 `OrderManager`，排查是否存在可变类属性误用或绕过校验直改属性问题',
      '给核心数据模型补充清晰的 `__repr__` 与边界不变式保护',
    ],
    practiceTarget: '完成 12月23日全部题目（PY-421..480），掌握 OOP 工程建模精髓',
    reviewTasks: [
      '累计复习 Day 01—Day 07 重点错题，特别回顾自定义异常与文件持久化联动（1.2h）',
      '白板默写一遍带 `__init__` 走 setter 校验的 `@property` 商品类模板（0.8h）',
    ],
    acceptanceCriteria: [
      '初始化 `Product(sku="P1", price=-5)` 在构造瞬间即触发异常拦截',
      '能结合库存项目实例流畅说明“组合优于继承”的实际设计依据',
    ],
    interviewQuestions: [
      {
        question: '在 Python 类里定义 `class Cart: items = []` 和在 `__init__` 里写 `self.items = []` 有什么致命区别？',
        keyPoints: ['类体直接赋值是类属性，挂在类对象命名空间上', '所有实例未重写同名实例属性前都共享读取并修改同一个 list', '__init__ 中赋值挂载到每个独立实例 self.__dict__ 上互不干扰'],
        sampleAnswer: '写在类体里的 `items = []` 是**类属性**，它在类定义时只创建一份列表对象，之后创建的 100 个购物车实例如果都直接调用 `.append()` 是在往同一份共享内存里塞数据，造成严重串号！而把可变集合放进 `__init__` 里用 `self.items = []` 初始化，才会为每个实例分配完全独立的内存空间。',
      },
      {
        question: 'Python 里的 `@property` 装饰器有什么工程作用？在 `__init__` 里面怎么保证也能触发 `@property` 的校验逻辑？',
        keyPoints: ['把方法调用伪装成普通属性读取，保持 API 简洁同时隐藏计算与验证逻辑', '可以在不破坏外部 `p.stock` 调用方代码的前提下随时升级内部校验规则', '__init__ 里必须写 `self.price = price` 而非直接跳过写 `self._price = price` 才会走过 setter'],
        sampleAnswer: '`@property` 允许我们用优雅的 `product.price` 读写语法，背后却悄悄执行合法性验证（比如拒绝负数或布尔值）或按需动态计算只读派生值（如 `total_value`）。要特别注意在 `__init__` 里赋值时要写 `self.price = price`（公有属性名），这样创建对象的第一刻就会自动触发 `@price.setter` 校验，而不能直接写 `self._price = price` 绕过防线。',
      },
    ],
    tasks: [
      { id: 'd08-t1', category: '知识背诵与输入', hours: 1.5, label: '精读 Python OOP 类/实例属性、@property、魔法方法与组合 vs 继承原则' },
      { id: 'd08-t2', category: '独立编码', hours: 2.0, label: '独立实现带强不变式守护的 Product / Order 模型与组合式 Manager' },
      { id: 'd08-t3', category: '项目实践', hours: 1.5, label: '梳理加固 Inventory_Manager_test/managers/ 类设计并消除状态绕过漏洞' },
      { id: 'd08-t4', category: '刷题与面试', hours: 1.0, label: '完成 12月23日 60 道 OOP 题目与口述练习' },
      { id: 'd08-t5', category: '累计复习', hours: 2.0, label: '滚动回顾 Day 01—07 错题本与昨日 `file_handler.py` 核心逻辑' },
    ],
  },
  {
    date: '12月24日',
    dayNumber: 9,
    title: 'Day 09 · pytest 自动化测试体系、调试排错与模块组织',
    focusModules: ['Python'],
    totalHours: 8,
    goals: [
      '熟练编写高质量 `pytest` 用例：fixture、tmp_path、raises、parametrize 与 monkeypatch',
      '保证测试之间彻底文件/状态隔离（绝不让测试跑去误删改真实 `data/products.json`！）',
      '学会利用 `logging` 与调试断点替代随手乱写的 `print`，提升系统排错效率',
    ],
    mustKnow: [
      'pytest.raises(InsufficientStockError, match=...) 断言精确异常类型与关键错误信息',
      'tmp_path 内置 fixture 自动为每个用例创建干净独立临时目录，用完不脏真实项目库',
      '@pytest.mark.parametrize 一份逻辑优雅驱动 10 组边界测试用例',
      '测试金字塔覆盖：正常路径 + 空库/零边界 + 负值/类型异常 + 故障防损坏',
    ],
    codingTasks: [
      '手写一套完整的 `test_product_manager.py`（涵盖增删改查、防重 SKU、防负库存扣减与参数化边界测试）',
      '用 `tmp_path` + `pytest.fixture` 测试 `file_handler` 在文件不存在、空文件和损坏 JSON 下的行为',
    ],
    projectTasks: [
      '在 `Inventory_Manager_test/tests/` 建立完整测试集并确保 `pytest -v` 全部绿色通过',
      '核查旧测试是否直接硬编码读取 `data/products.json`，全部改造为 `tmp_path` 彻底隔离',
    ],
    practiceTarget: '完成 12月24日全部题目（PY-481..540），把“测一遍再提交”养成习惯',
    reviewTasks: [
      '累计清理 Day 01—Day 08 错题本中仍未稳固的题目，尤其异常 + OOP 综合题（1.2h）',
      '默写 `@pytest.mark.parametrize` 与 `tmp_path` + `conftest.py` 共享 fixture 写法（0.8h）',
    ],
    acceptanceCriteria: [
      '项目 `pytest -v` 测试用例全绿，且运行完测试后真实 `data/` 目录修改时间毫无变动',
      '能熟练说出并写出至少 4 个核心 pytest 内置特性解决测试隔离痛点',
    ],
    interviewQuestions: [
      {
        question: '编写 `pytest` 测试像库存管理系统这种带 JSON 文件读写的代码时，如何保证跑测试既不会把真实生产/开发数据删坏，又能每次以干净状态重跑？',
        keyPoints: ['使用 pytest 内置 tmp_path fixture 提供每次运行隔离的新鲜临时路径', '通过依赖注入（把文件路径传入 Manager 或 FileHandler）代替写死全局路径', '借助 fixture setup 初始化标准样本库，用完自动清理互不污染'],
        sampleAnswer: '核心靠**路径依赖注入 + `tmp_path` fixture**。设计 `ProductManager` 或 `FileHandler` 时绝不能把 `"data/products.json"` 死硬编码在内部，而是通过初始化参数传入路径。这样在测试里我们利用 pytest 自带的 `tmp_path` 为每一个测试函数生成完全独立的临时文件夹下的 JSON 文件——不管测试里怎么增删清空甚至故意写坏数据，都完全隔离在临时目录内，绝对不会污染项目真实 `data/` 数据，也保证了所有测试无论并行还是打乱顺序跑 100 次结果都稳定一致。',
      },
      {
        question: '`@pytest.mark.parametrize` 和 `pytest.raises` 各自解决测试中的什么痛点？',
        keyPoints: ['parametrize 用数据表格驱动替代重复复制粘贴多个几乎一样的 test_* 函数', '报错时明确指出哪一组输入参数失败，互不阻断其余组运行', 'pytest.raises 验证系统按设计准确抛出预期业务异常并可用 match 校验信息'],
        sampleAnswer: '测边界条件时比如校验 SKU 或价格，往往要测空串、负数、0、布尔值、超大值等十来种输入。不用 `@pytest.mark.parametrize` 就得写十个复制粘贴的测试函数，或者写进一个 `for` 循环里一旦第 2 个挂了后面 8 个根本跑不到。参数化让一份清晰逻辑自动分裂成独立测试项清晰报告每组对错；而 `pytest.raises` 不仅验证“应该报错”，还能卡死必须是哪一类精确异常（如 `InsufficientStockError`）和关键报错文案，防止因为其他低级 Bug（如 `KeyError`）意外报错蒙混过关。',
      },
    ],
    tasks: [
      { id: 'd09-t1', category: '知识背诵与输入', hours: 1.5, label: '系统研读 pytest fixture/tmp_path/parametrize/monkeypatch 与 Python logging 模块' },
      { id: 'd09-t2', category: '独立编码', hours: 2.0, label: '独立编写参数化边界测试与带 tmp_path 的文件异常恢复单元测试集' },
      { id: 'd09-t3', category: '项目实践', hours: 1.5, label: '完善 Inventory_Manager_test/tests/ 全覆盖测试并运行 pytest -v 排查修复' },
      { id: 'd09-t4', category: '刷题与面试', hours: 1.0, label: '刷完 12月24日 60 道测试与调试专项题' },
      { id: 'd09-t5', category: '累计复习', hours: 2.0, label: '滚动清扫 Day 01—08 错题，确保 Python 基础阶段核心知识点全盘牢固' },
    ],
  },
  {
    date: '12月25日',
    dayNumber: 10,
    title: 'Day 10 · 数据清洗、Decimal 金融精度、CSV 报表与 Python 阶段大考',
    focusModules: ['Python'],
    totalHours: 8,
    goals: [
      '掌握脏数据全面校验清洗管道：类型防御、`NaN`/`inf` 拦截、白名单过滤',
      '吃透金额计算禁用二进制 `float` 改用 `Decimal(str(...))` 或整数分（分）的原因',
      '打通 `csv` 模块读写中文表格（Excel UTF-8-SIG BOM）与 Python 模块整体阶段性检验',
    ],
    mustKnow: [
      '二进制浮点误差：`0.1 + 0.2 != 0.3`，且绝不能传 `Decimal(0.1)` 要传字符串 `Decimal("0.1")`',
      '导出给 Windows Excel 打开的中文 CSV 优先使用 `encoding="utf-8-sig"` 与 `newline=""`',
      '校验外部数据时务必防住 `bool` 混充 `int` 与 `math.isnan`/`isinf` 逃逸不等式比较',
      'logging 五大级别与结构化记录规范，告别生产环境无级别裸 print',
    ],
    codingTasks: [
      '编写精确财务级订单汇总计算器（使用 `Decimal` + `ROUND_HALF_UP` 保留 2 位小数分摊计算）',
      '编写支持 Excel 无乱码中文表头的商品/订单 `csv` 双向导入导出清洗管道',
    ],
    projectTasks: [
      '为 Inventory_Manager_test 增加安全的 CSV 导出库存盘点表功能与高精度金额汇总',
      '做一次 Python 模块全知识图谱闭卷自查，把尚未掌握标签的题全部收入集中重刷',
    ],
    practiceTarget: '完成 12月25日全部题目并实现 Python 模块前 580 题阶段汇总复盘',
    reviewTasks: [
      '对 Day 01—Day 09 全部高频错题进行集中二刷考核（1.5h）',
      '总结 Python 后端工程十大高频踩坑清单笔记（0.5h）',
    ],
    acceptanceCriteria: [
      '写出 `Decimal`、`csv` (`newline=""`) 与脏数据清洗毫无低级漏洞',
      'Python 阶段抽测 30 题准确率稳定达到 88% 以上',
    ],
    interviewQuestions: [
      {
        question: '为什么订单金额和库存价格计算不建议直接用 Python 原生 `float`？如果改用 `Decimal`，为什么还要写成 `Decimal("0.1")` 而不是 `Decimal(0.1)`？',
        keyPoints: ['IEEE 754 二进制浮点无法精确表示 0.1 等十进制小数导致舍入误差累积', '传入 float 0.1 给 Decimal() 会把本来就已经不准的 0.10000000000000000555 原封不动转过去', '工程上统一用整数分（cents）或从字符串构建 Decimal(str(x)) 并明确 ROUND_HALF_UP 舍入规则'],
        sampleAnswer: '计算机底层用 IEEE 754 二进制浮点数表示小数时，像 0.1、0.2 这种十进制小数是无限循环二进制，因此出现 `0.1 + 0.2 == 0.30000000000000004` 的经典误差，做订单对账或优惠拆分差一分钱就对不上账。在后端金融计算里，要么统一用整数“分”为单位存储运算，要么用 `decimal.Decimal`；而且构造时**必须传字符串 `Decimal("0.1")`**（或者先转 `str`），绝不能写 `Decimal(0.1)`，否则会把二进制 float 本身带有的精度误差一并装进 Decimal 里。',
      },
      {
        question: '用 Python `csv` 模块往外导出中文商品报表给运营同事在 Windows Excel 里双击打开时，有哪两个最容易忘的参数细节？',
        keyPoints: ['打开文件必须带 newline="" 防止 Windows 下多出一行空行隔行跳行', '编码选用 utf-8-sig（带 BOM 的 UTF-8）避免 Windows Excel 误判为 ANSI 导致中文变乱码'],
        sampleAnswer: '第一是 `open(..., "w", encoding="utf-8-sig", newline="")` 中的 **`newline=""`**，如果不写它，Python `csv.writer` 在 Windows 下写入的 `\r\n` 会再被文本层转一次，导致 Excel 打开每行数据之间空出一整行；第二是选用 **`utf-8-sig`**，因为普通不带 BOM 的 UTF-8 文件在 Windows 版 Excel 直接双击打开往往会用系统默认 GBK 解码把中文全显示成乱码。',
      },
    ],
    tasks: [
      { id: 'd10-t1', category: '知识背诵与输入', hours: 1.5, label: '研读 Decimal 精确计算、CSV 格式陷阱、数据清洗防线与 logging 配置' },
      { id: 'd10-t2', category: '独立编码', hours: 2.0, label: '实现 Decimal 订单对账精度引擎与防空行防乱码 CSV 批量导入导出器' },
      { id: 'd10-t3', category: '项目实践', hours: 1.5, label: '给 Inventory_Manager_test 接上导出 CSV 盘点表与日志升级模块' },
      { id: 'd10-t4', category: '刷题与面试', hours: 1.0, label: '刷完 12月25日 Python 专题题并模拟财务精度面试提问' },
      { id: 'd10-t5', category: '累计复习', hours: 2.0, label: 'Python 前十天全模块总结与历史错题二刷巩固' },
    ],
  },
  {
    date: '12月26日',
    dayNumber: 11,
    title: 'Day 11 · Python requests 实战、Session 连接池、超时与文件流式传输',
    focusModules: ['HTTP'],
    totalHours: 8,
    goals: [
      '彻底掌握 `requests` 发起 GET/POST/PATCH/DELETE 及 `params=` vs `json=` vs `data=` 差异',
      '把“永远显式传 `timeout=(connect, read)`”与“显式 `raise_for_status()`”刻入习惯',
      '精通 `requests.Session` 连接池复用、`HTTPAdapter/Retry`、流式下载与安全 `files=` 上传',
    ],
    mustKnow: [
      '`requests` 默认 `timeout=None` 永不超时；`(connect, read)` 限制单次等待间隙非总时长',
      '`data=dict` 发的是表单（422 陷阱元凶！），发 JSON 必须用 `json=dict`',
      '4xx/5xx 不自动抛异常，必调 `resp.raise_for_status()`；非幂等 POST 严禁盲目 Retry',
      '上传 `files=` 需 `"rb"` + `with open` 且绝不手写覆盖含 boundary 的 `Content-Type`；大下载走 `stream=True` + `.tmp` 原子替换',
    ],
    codingTasks: [
      '独立手写带超时、异常分层、防 502 HTML 页 `.json()` 二次崩的通用 `fetch_json` 客户端',
      '手写 `create_http_session` 工厂（配置 `pool_maxsize` 与排除 POST 的 `Retry`）及安全流式 `download_file_safely`',
    ],
    projectTasks: [
      '在 `Inventory_Manager_test/utils/` 新增 `http_client.py` 原型并在本地/模拟测试验证超时、204 空体和 422 解析',
    ],
    practiceTarget: '完成 12月26日全部 `requests` 基础与进阶题（HTTP-151..248 中当日题目）',
    reviewTasks: [
      '回顾 Day 06—Day 10 重点 Python 错题（异常链 + 文件原子读写 + 测试隔离）（1.2h）',
      '梳理 `requests` 十大在线事故级踩坑备忘录（0.8h）',
    ],
    acceptanceCriteria: [
      '不再遗漏 `timeout`、不把 `json` 传成 `data`、能正确对敏感 Token 做日志脱敏',
      '能讲透 `read_timeout` 与总体下载超时区别以及如何用 `stream=True` + `monotonic` 限制总耗时',
    ],
    interviewQuestions: [
      {
        question: '生产环境使用 Python `requests` 调用第三方接口时有哪些常见坑？怎么保证稳定性和不拖垮整个服务？',
        keyPoints: ['必传双元 timeout 防无限挂死', '区分 data= 与 json=、用 params= 编码查询参数', '调用 raise_for_status() 与按子类先捕获超时/HTTP 错并防非 JSON 报错页', '复用 Session 连接池、按幂等性谨慎分级重试、流式限额、日志凭证脱敏与禁用 verify=False'],
        sampleAnswer: '在生产里调 `requests` 最容易踩四个坑：一是忘传 `timeout`（库默认是 None 永不超时），对方服务一卡死直接耗尽我方工作线程雪崩；二是 `data=` 当 `json=` 传导致接口报错 422；三是遇到 404/502 时 library 默认不抛异常，不调 `raise_for_status()` 或在 502 HTML 上调 `.json()` 直接崩溃；四是不管幂等性无脑对 POST 超时重发造成重复下单。因此我的客户端封装必传双元超时、复用 `Session` 连接池、精准分类状态码做带抖动退避重试、大包开 `stream=True` 限大小总时长，并禁止 `verify=False` 且脱敏日志。',
      },
      {
        question: '为什么多线程并发下不能把同一个全局 `requests.Session()` 随便丢给几十个线程共用？怎么优雅解决？',
        keyPoints: ['Session 内部 CookieJar 与部分适配状态非严格线程安全', '可用 threading.local() 为每个线程懒加载复用专属 Session 并最终统一 close', '异步场景（FastAPI）改用 httpx.AsyncClient'],
        sampleAnswer: '`requests.Session` 官方并不保证严格线程安全，多线程并发同时读写其中的 CookieJar 或内部状态可能触发竞态异常。标准同步并发解法是结合 `threading.local()` 给每个工作线程各自维护一份独立 Session，这样既享受到单线程连接池 Keep-Alive 复用红利，又彻底零并发冲突，在 `finally` 里统一全部 `close()` 释放套接字；如果是异步协程场景则直接选用 `httpx.AsyncClient`。',
      },
    ],
    tasks: [
      { id: 'd11-t1', category: '知识背诵与输入', hours: 1.5, label: '精读 Requests 官方文档核心章节：Timeout、Session、Retry、Streams 与 Files' },
      { id: 'd11-t2', category: '独立编码', hours: 2.0, label: '手写 fetch_json、指数退避重试器、create_http_session 与流式安全下载器' },
      { id: 'd11-t3', category: '项目实践', hours: 1.5, label: '为 Inventory_Manager_test 搭建规范可测试的 utils/http_client.py 雏形' },
      { id: 'd11-t4', category: '刷题与面试', hours: 1.0, label: '集中攻克 12月26日 requests 全套选择题/代码阅读/编程与口述题' },
      { id: 'd11-t5', category: '累计复习', hours: 2.0, label: '交叉回顾 Day 07—10（原子保存 + 异常 + pytest + Decimal）并重刷错题' },
    ],
  },
  {
    date: '12月27日',
    dayNumber: 12,
    title: 'Day 12 · HTTP 协议底层：URL、报文结构、方法语义与状态码精讲',
    focusModules: ['HTTP'],
    totalHours: 8,
    goals: [
      '彻底看懂 HTTP 请求报文与响应报文的纯文本结构（起始行 + Headers + 空行 + Body）',
      '精准掌握 GET/POST/PUT/PATCH/DELETE 的安全性（Safe）与幂等性（Idempotent）本质',
      '熟记核心 2xx/3xx/4xx/5xx 状态码准确语义（201/204/301/302/304/400/401/403/404/409/422/429/502/504）',
    ],
    mustKnow: [
      'Host 请求头在 HTTP/1.1 的必要性（单 IP 托管多域名虚拟主机）与大小写不敏感头名',
      '401 Unauthorized（未登录/认证凭证无效）vs 403 Forbidden（已识身份但权限不足）',
      'PUT（全量替换、幂等）vs PATCH（局部修改）vs POST（非幂等创建/动作）',
      '409 Conflict（SKU 冲突/库存不足乐观锁）vs 422 Unprocessable Entity（字段验证失败）',
    ],
    codingTasks: [
      '手写简易 HTTP 原始请求报文解析器（拆解方法、路径、Headers、Body 及查询串）',
      '编写业务异常到标准 REST 状态码精确映射路由表函数（对接库存自定义异常）',
    ],
    projectTasks: [
      '为 Inventory_Manager_test 整理一份完整的未来接口状态码与异常映射设计清单文档',
    ],
    practiceTarget: '完成 12月27日全部题目（HTTP-001..050），打通协议报文与业务语义',
    reviewTasks: [
      '累计复习 Day 09—Day 11（pytest + requests 实战错题）并自查状态码易混对（1.2h）',
      '口述训练“401 vs 403”、“GET vs POST”、“幂等性真实含义”（0.8h）',
    ],
    acceptanceCriteria: [
      '不再把 401/403、400/422、PUT/PATCH 语义混用',
      '能现场画出一个完整 HTTP 请求/响应报文的四段构成并说出空行 CRLF 的分界作用',
    ],
    interviewQuestions: [
      {
        question: 'HTTP 状态码里 `401` 和 `403` 有什么区别？前端遇到它们各自应该怎么交互处理？',
        keyPoints: ['401 表示未认证（还没登录、Token 缺失/过期/签名不对），前端应跳登录或尝试刷新 Token', '403 表示已认出身份但权限不够（普通员工点删库），重新登录也无用应提示无权限或联系管理员'],
        sampleAnswer: '虽然 `401` 的英文名字历史遗留叫 Unauthorized，但它在规范上其实是**Unauthenticated（未通过身份认证）**——比如没传 Token 或 Token 过期失效，前端收到 401 应该尝试用 Refresh Token 续签或跳转登录页。而 `403 Forbidden` 才是真正的**无权限**——服务器已经通过认证认出你是谁了，但你的角色（比如普通库管员）无权删除全店数据，此时重登录也没用，前端应提示“权限不足”。',
      },
      {
        question: '什么是 HTTP 方法的“安全性”和“幂等性”？`POST`、`PUT`、`DELETE` 分别是幂等的吗？',
        keyPoints: ['安全方法：不改变服务器资源状态（GET/HEAD/OPTIONS）', '幂等性：同一请求发 1 次和重复发 N 次对服务器资源产生的最终副作用相同（不要求每次响应完全一致）', 'GET/PUT/DELETE 在规范意义上均是幂等的；POST 不是幂等的（连调两次可能创建两条订单）'],
        sampleAnswer: '“安全”指只读不改变服务端状态（如 GET、HEAD）；“幂等”是指对同一个合法请求执行 1 次和连续重复执行 N 次，在服务端留下的**最终资源状态结果是一样的**（注意不要求响应一模一样，比如 `DELETE /p/1` 第 1 次返 200/204 删掉了，第 2 次返 404，但库里 P1 都不存在了所以 DELETE 仍是幂等的）。`GET`、`PUT`（全量覆盖）、`DELETE` 都是幂等的；而 `POST` 不是幂等的，所以弱网重传下保护 `POST` 必须靠 `Idempotency-Key` 幂等键。',
      },
    ],
    tasks: [
      { id: 'd12-t1', category: '知识背诵与输入', hours: 1.5, label: '系统精读 MDN HTTP 报文结构、请求方法安全性/幂等性与全部高频状态码' },
      { id: 'd12-t2', category: '独立编码', hours: 2.0, label: '实现 HTTP 原始报文字符串解析器与库存业务异常->HTTP 状态码映射处理器' },
      { id: 'd12-t3', category: '项目实践', hours: 1.5, label: '将 Inventory_Manager_test 所有异常整理对应为清晰 REST 状态码规范表' },
      { id: 'd12-t4', category: '刷题与面试', hours: 1.0, label: '刷完 12月27日 HTTP 协议底层 50 题与面试口述自检' },
      { id: 'd12-t5', category: '累计复习', hours: 2.0, label: '回顾 Day 09—11 错题并二刷 `requests` 超时/异常分类编程题' },
    ],
  },
  {
    date: '12月28日',
    dayNumber: 13,
    title: 'Day 13 · REST API 设计规范与认证体系（Cookie / Session / Token / JWT）',
    focusModules: ['HTTP'],
    totalHours: 8,
    goals: [
      '熟练设计 RESTful URI 资源路径、Path 参数 vs Query 参数及分页排序白名单防注入',
      '彻底打通 Cookie（HttpOnly/Secure/SameSite）、Session（Redis 共享）与 JWT 三段式结构',
      '掌握接口安全防线：XSS vs CSRF、防篡改价格、防水平越权 IDOR 与 Idempotency-Key 防重',
    ],
    mustKnow: [
      'REST 用复数名词标识资源 + HTTP 方法表动作，避免 `/getProduct` 式动词路径',
      'JWT Header.Payload.Signature 前两段只是 Base64URL 明文编码！绝不放密码，验签必须定死 `algorithms` 白名单防 `alg=none`',
      '多实例集群下 Session 不能存本机内存字典，应集中放 Redis 或用无状态令牌',
      '下单只收 `sku` 和 `qty`，单价服务端查、用户取 Token `sub`、带 `Idempotency-Key` 防弱网连点扣两次库存',
    ],
    codingTasks: [
      '编写 REST 列表 Query 分页与排序字段白名单校验解析器（`page_size<=100` 且拦截排序注入）',
      '编写高安全 API Key 签发与 SHA-256 哈希恒定时间验证器，以及模拟幂等下单保护处理器',
    ],
    projectTasks: [
      '设计一份 `Inventory_Manager_test` 完整 RESTful API 接口契约草图（商品 CRUD + 订单创建 + 分页筛选 + 统一错误结构）',
    ],
    practiceTarget: '完成 12月28日全部题目（HTTP-051..100），熟练完成系统设计与认证对比面试题',
    reviewTasks: [
      '累计复习 Day 10—Day 12 错题与待复习收藏（1.2h）',
      '完整结构化背诵演练“Cookie vs Session vs Token/JWT”与“JWT 为何不保密及常见漏洞”（0.8h）',
    ],
    acceptanceCriteria: [
      '能独立给任意新业务画出规范 REST 路由并精准处理 Path/Query/Body 与状态码',
      '面对 JWT 与 Session 选型对比能讲清无状态优劣与强制踢人下线补救机制',
    ],
    interviewQuestions: [
      {
        question: 'Cookie、Session 和 Token（JWT）有什么区别？各自适用于什么业务场景？',
        keyPoints: ['Cookie 是浏览器存储与随请求自动携带载体，安全需配 HttpOnly/Secure/SameSite', 'Session 是服务端有状态方案（Redis 存会话，Cookie 带 session_id），强控制易随时踢下线', 'JWT 是客户端主动放在 Authorization: Bearer 里的签名自包含令牌，前两段明文仅防篡改，易于微服务扩展但难以单点即时吊销'],
        sampleAnswer: 'Cookie 只是浏览器端的存储与自动发送载体；Session 则是服务端有状态方案（把身份与权限存在共享 Redis，下发随机 `session_id` 放进带 `HttpOnly; Secure; SameSite=Lax` 的 Cookie），优势是服务端随时删键就能强制用户下线，缺点是依赖共享存储。Token/JWT 通常走 `Authorization: Bearer` 头天然支持多端 App 和防传统 Cookie CSRF，其三段式结构靠 Signature 防篡改、前两段只是 Base64URL 可逆明文（绝不能存密码），服务端可本地无状态直接验签，但痛点是签发后过期前难以提前强制失效，线上常配合短 Access Token + 可控 Refresh Token 或高危黑名单来折中。',
      },
      {
        question: '如何设计一套安全的 RESTful 下单 API 防止前端改单价、别人偷看我订单以及弱网连点扣两次库存？',
        keyPoints: ['请求体只收 sku 与正整数 qty，单价从服务端实时查取（防篡改金额）', '用户身份只从认证 Token 解析，查删查单核对归属权防 IDOR 越权', '配合下单页预先生成的 Idempotency-Key 保证重发不重复扣库存'],
        sampleAnswer: '首先在契约上只允许客户端传商品 `sku` 和正整数购买数量 `qty`，绝不接收前端传来的单价、总价或 `user_id`——价格由后端实时查商品库结算、用户身份以服务端验签 Token 的 `sub` 为准；其次查订单 `GET /orders/{id}` 时必定校验 `order.owner_id == current_user_id` 防止水平越权；最后要求下单请求携带前端下单会话生成的 `Idempotency-Key`，后端以原子保护缓存首次成功结果，遇到网络抖动重试直接返回原成功结果而不二次扣库存。',
      },
    ],
    tasks: [
      { id: 'd13-t1', category: '知识背诵与输入', hours: 1.5, label: '精读 RESTful URI/参数契约、Cookie 三安全属性、Redis Session 与 JWT 攻防要点' },
      { id: 'd13-t2', category: '独立编码', hours: 2.0, label: '实现分页排序白名单解析器、SHA-256 API Key 验证器与 422 校验错误聚合器' },
      { id: 'd13-t3', category: '项目实践', hours: 1.5, label: '编写 Inventory_Manager_test RESTful API 设计契约与权限/防重安全核查表' },
      { id: 'd13-t4', category: '刷题与面试', hours: 1.0, label: '刷完 12月28日 50 道 REST/Auth 专项题并录音口述 Cookie/Session/JWT' },
      { id: 'd13-t5', category: '累计复习', hours: 2.0, label: '回顾 Day 10—12 错题，巩固 HTTP 状态码映射与 requests 健壮写法' },
    ],
  },
  {
    date: '12月29日',
    dayNumber: 14,
    title: 'Day 14 · CORS、强/协商缓存（ETag）、HTTP/1.1 -> 2 -> 3 + Git 协作防泄密',
    focusModules: ['HTTP', 'Git'],
    totalHours: 8,
    goals: [
      '彻底搞懂 CORS 同源规则、`OPTIONS` 预检触发、凭证与 `*` 冲突及 4xx/5xx 响应也须带头',
      '区分强缓存（`max-age`）与协商缓存（`no-cache` + `ETag`/`If-None-Match` -> `304`）及 `no-store`',
      '理清 HTTP/1.1 -> HTTP/2 -> HTTP/3（QUIC）解决两代队头阻塞的演进脉络',
      '掌握 GitHub Fork/PR 协作流、remote/fetch/pull 及严守密钥绝不进入 Git 历史的安全红线',
    ],
    mustKnow: [
      'CORS `Allow-Credentials: true` 时严禁 `Allow-Origin: *`；OPTIONS 预检必须跳过登录鉴权放行',
      '`no-cache` = 可存本地但每次必协商校验；`no-store` = 彻底不留任何缓存副本',
      'HTTP/2 二进制分帧+多路复用消除了 HTTP 应用层队头阻塞，但仍受困于单条 TCP 丢包阻塞；HTTP/3 基于 UDP+QUIC 根治 TCP 队头阻塞',
      '一旦把密钥提交进 Git 历史，仅新加一个 delete 提交毫无用处，必须立即**吊销轮换新密钥**并清洗历史',
    ],
    codingTasks: [
      '手写 Origin 白名单 CORS 响应头生成与预检 `OPTIONS` 校验处理器',
      '手写服务端 `ETag`/`If-None-Match` 304 处理器与 `If-Match` 412 乐观锁并发调价器',
    ],
    projectTasks: [
      '彻底审计 `Inventory_Manager_test` 全 Git 仓库历史及 `.gitignore`（屏蔽 `.env` / 密钥 / 本地临时文件）',
      '模拟一次 Fork/Branch -> PR 审查协作提交流程及设置 `git fetch` 清理远程失效分支',
    ],
    practiceTarget: '完成 12月29日全部题目（HTTP-101..150 + Git 协作安全部分），打通前端联调与网络协议瓶颈认知',
    reviewTasks: [
      '累计复习 Day 11—Day 13 重点错题，把易忘的缓存指令与 CORS 头配对记忆（1.2h）',
      '独立复述“三代 HTTP 协议演变因果链”与“误提密钥进 Git 后的应急三步”（0.8h）',
    ],
    acceptanceCriteria: [
      '不再混淆 `no-cache` 与 `no-store`、不再写出 `*` + `credentials=True` 的非法配置',
      '仓库绝无 `.env` 或硬编码明文密钥被 Git 追踪',
    ],
    interviewQuestions: [
      {
        question: '什么是跨域（CORS）？什么时候触发 `OPTIONS` 预检请求，前后端携带 Cookie 联调最容易踩什么坑？',
        keyPoints: ['同源三要素（协议+主机+端口），CORS 是服务端授权放松浏览器同源读拦截', '非简单请求（JSON体/Authorization/PUT/DELETE）先发 OPTIONS 预检，鉴权中间件不能拦成 401', '带凭证不能配 Allow-Origin: * 且需 Vary: Origin；错误响应 4xx/5xx 也须保留 CORS 头'],
        sampleAnswer: '只要协议、域名、端口任一不同就触发浏览器同源策略，CORS 由**目标服务端**返回 `Access-Control-Allow-*` 响应头授权放行。我们后端常用的 `application/json`、`Authorization` 头或 `PATCH/DELETE` 会触发浏览器先发一次 `OPTIONS` 预检请求问路——千万别把 `OPTIONS` 拦进登录鉴权返回 401，并可加 `Access-Control-Max-Age` 缓存预检减少往返。此外带 Cookie 凭证时绝不能设 `Allow-Origin: *`，必须用白名单精准回显对应 Origin 并加 `Vary: Origin`，且 4xx/5xx 报错响应（包括 Nginx `always`）同样要带上 CORS 头。',
      },
      {
        question: 'HTTP/1.1、HTTP/2、HTTP/3 各自解决了什么问题？为什么说 HTTP/2 还没有完全消灭队头阻塞？',
        keyPoints: ['1.1 Keep-Alive 复用连接但有应用层顺序应答队头阻塞', '2.0 二进制分帧+Stream 多路复用+HPACK 消除应用层阻塞，但共用单条 TCP 丢包仍卡住全部流', '3.0 基于 UDP+QUIC（内嵌 TLS 1.3）独立流重传根治 TCP 队头阻塞并支持连接迁移'],
        sampleAnswer: 'HTTP/1.1 用 Keep-Alive 省掉了每请求新建 TCP 握手，但单条连接只能一问一答按序回来，产生应用层队头阻塞。HTTP/2 引入二进制分帧与独立 `Stream ID` 在单条连接上乱序交错收发，再用 HPACK 压缩头部，完美解决了应用层阻塞；但它底层仍跑在一条公共 TCP 连接上，只要路上丢了一个 TCP 包重传，整条连接的所有流全部卡住等待——这就是 TCP 队头阻塞。于是 HTTP/3 改用基于 UDP 的 QUIC 协议（内置 TLS 1.3），让各条流在传输层各自独立可靠重传互不连坐，还带来了 1-RTT/0-RTT 快建连以及靠 `Connection ID` 实现手机切网不断线的连接迁移。',
      },
    ],
    tasks: [
      { id: 'd14-t1', category: '知识背诵与输入', hours: 1.5, label: '精读 CORS、Cache-Control/ETag、HTTP1/2/3 演进与 GitHub 安全/远程协作文档' },
      { id: 'd14-t2', category: '独立编码', hours: 2.0, label: '实现安全 CORS 头中间件、ETag 304 与 If-Match 412 乐观锁并发调价器' },
      { id: 'd14-t3', category: '项目实践', hours: 1.5, label: '全面安全审计 Inventory_Manager_test Git 仓库密钥与 .gitignore 防护规则' },
      { id: 'd14-t4', category: '刷题与面试', hours: 1.0, label: '刷完 12月29日题库并录音自检 CORS 与三代 HTTP 演进面试口述' },
      { id: 'd14-t5', category: '累计复习', hours: 2.0, label: '滚动复习 Day 11—13 错题并梳理网络协议完整知识树' },
    ],
  },
  {
    date: '12月30日',
    dayNumber: 15,
    title: 'Day 15 · 综合项目实战：Python + HTTP 外部 API 同步与全链路单元测试',
    focusModules: ['Python', 'Git', 'HTTP'],
    totalHours: 8,
    goals: [
      '完成“requests 拉取外部接口 -> 清洗校验 -> 异常隔离日志 -> 原子保存进 Inventory_Manager_test”完整集成',
      '掌握使用 `pytest` `monkeypatch` / `FakeSession` 对网络调用代码做 100% 离线确定性测试',
      '完成跨文件、跨模块代码联调并用 Git 特性分支完整走完一次高质量 PR 级提交',
    ],
    mustKnow: [
      '对外部 API 返回同样坚持 Zero-Trust 防御校验（防空列表清库、防 bool/NaN 脏数据）',
      '单元测试绝不连真外网，遵循“Patch where it is looked up”或直接依赖注入测试对象',
      '同步异常时用 `logger.exception` 记录堆栈，同时彻底脱敏 URL 与 Header 密钥',
      '远端故障或超时时必须保证本地现有 `products.json` 毫发无损',
    ],
    codingTasks: [
      '编写完整端到端 `sync_products_from_api` 同步与增量合并落盘模块',
      '编写覆盖正常合并、跳过脏数据、空返回保护与 `ReadTimeout` 不毁旧库的完整离线 pytest 用例',
    ],
    projectTasks: [
      '在 `feat/external-sync` 分支将外部同步器及脱敏日志、离线 `tests/test_sync.py` 集成进 `Inventory_Manager_test`',
      '本地运行全量 `pytest -v` 通过、审查 `git diff` 并规范合并进 `main`',
    ],
    practiceTarget: '完成 12月30日全部综合集成题（含 Python + HTTP + Git 当日专题），实战验证全链路连通',
    reviewTasks: [
      '清扫前 14 天所有仍标记“待复习”或错题本未消化的题目（1.5h）',
      '逐一梳理“我如何在 Inventory_Manager_test 中体现工程质量”的项目阐述提纲（0.5h）',
    ],
    acceptanceCriteria: [
      '新增外部同步模块可在零真外网依赖下由 `pytest` 毫秒级全绿跑通所有成功与故障分支',
      '能流畅、有细节地讲述自己项目的三层解耦、原子存储与防御式校验',
    ],
    interviewQuestions: [
      {
        question: '请介绍一下你的 `Inventory_Manager_test` 项目，你在里面是怎样保证数据不会损坏、外部同步失败也不会污染库存的？',
        keyPoints: ['三层解耦（入口 main / 领域及自定义异常 managers / 原子文件与 HTTP utils）', '写盘采用同目录 .tmp + os.replace 原子替换，绝不直接覆写或 "a" 追加', '外部同步坚持防空列表保护、防 bool/NaN 白名单清洗、单条异常隔离、超时绝不破坏原文件', '用 pytest tmp_path + FakeSession 离线验证全部成功与失败边界'],
        sampleAnswer: '`Inventory_Manager_test` 我按入口层、领域业务层和工具持久化层做了清晰解耦，业务层的商品校验、扣库存以及自定义异常不直接绑死命令行或文件细节。在防数据损坏上，本地保存一律采用同目录写入 `.tmp` 临时文件再 `os.replace` 原子替换；对接外部 HTTP 接口同步时，客户端 `Session` 必设连接/读超时，返回体不仅要防空列表清零本地库存，还要逐条过白名单防住 `bool` 混充整数和 `NaN` 脏数据，单条跳过记录日志而合格数据正常合入。而且我用 `pytest` 的 `tmp_path` 和离线模拟 Session 把正常合并、脏数据跳过和 `ReadTimeout` 回滚保护全部覆盖成了自动化测试。',
      },
      {
        question: '为什么在写调用 `requests` 的函数单元测试时，有时明明用了 `monkeypatch.setattr(requests, "get", ...)` 却拦截失败、测试依然试图真联网？',
        keyPoints: ['被测模块顶部写了 `from requests import get` 在模块内绑死局部名称引用', 'Patch 原则：Patch where an object is looked up, not where it is defined', '比 monkeypatch 更干净的是给业务函数设计可选 `session` / `requester` 依赖注入参数'],
        sampleAnswer: '这是因为被测文件里如果写的是 `from requests import get`，它已经在自己模块的全局字典里复制绑定了 `get` 这个名称引用；测试里去替换 `requests.get` 改不动被测模块早已拿在手里的那份引用，必须 patch `"sync_module.get"`（也就是查找它的地方，而非定义它的地方）。更好的设计是在函数签名留出 `session` 或 `requester` 依赖注入参数，测试时直接传伪造对象，完全零全局污染。',
      },
    ],
    tasks: [
      { id: 'd15-t1', category: '知识背诵与输入', hours: 1.5, label: '梳理端到端数据同步防线、pytest monkeypatch 作用域规则与结构化日志脱敏' },
      { id: 'd15-t2', category: '独立编码', hours: 2.0, label: '独立编码 sync_products_from_api 同步器与完整离线 pytest 回归测试' },
      { id: 'd15-t3', category: '项目实践', hours: 1.5, label: '在 feat 分支将同步模块和全量 pytest 集成到 Inventory_Manager_test 并合并主干' },
      { id: 'd15-t4', category: '刷题与面试', hours: 1.0, label: '完成 12月30日综合题与 3 分钟项目陈述模拟面试' },
      { id: 'd15-t5', category: '累计复习', hours: 2.0, label: '总清查前 14 天全部错题与待复习薄弱环节，确保无硬伤盲区' },
    ],
  },
  {
    date: '12月31日',
    dayNumber: 16,
    title: 'Day 16 · 全库终极闭卷大检阅、错题清零与模拟实战面试收官',
    focusModules: ['Python', 'Git', 'HTTP'],
    totalHours: 8,
    goals: [
      '打通跨模块全链路故障定位能力（浏览器抓包 -> HTTP/CORS -> Python 后端日志 -> Git 变更溯源）',
      '完成跨平台部署/开发避坑总复盘与下一阶段 FastAPI + SQL 演进路线衔接',
      '进行综合随机抽题闭卷自测 + 高压模拟面试验收，实现 1000 题核心能力稳态输出',
    ],
    mustKnow: [
      '线上全链路排查顺序：前端 Console/Network -> CORS/鉴权/状态码 -> 后端结构化日志/校验 -> Git log/bisect & revert 止血',
      'Windows vs Linux 开发三大雷区：显式 `encoding="utf-8"`、`pathlib.Path`、`.gitattributes` LF 换行与文件句柄 `with` 释放',
      '从单机 JSON 脚本向 FastAPI + SQL/Redis 演进原因：解决并发写锁冲突与扣库存超卖事务一致性',
      '持续保持 Git 干净历史、密钥零泄露与“先测再改、测绿再合”工程纪律',
    ],
    codingTasks: [
      '完成最后一批综合收官编码题（含带本地 ETag 文件缓存的同步客户端与跨模块集成校验）',
      '限时 45 分钟不查资料抽取 3 道代表性编程题白板级盲写验收',
    ],
    projectTasks: [
      '为 Inventory_Manager_test 整理一份精炼专业的 README.md（架构图、运行方式、pytest 命令与 Git 协作说明），作为可放进简历的高质量作品集仓库',
    ],
    practiceTarget: '完成 12月31日收官题 + 错题本清零重刷 + 启用「面试模拟模式」完成一轮完整 30 分钟实战模拟',
    reviewTasks: [
      '全面复查个人学习进度统计面板，确保 Python / Git / HTTP 三模块均无未消化的红区错题（1.5h）',
      '导出学习进度 JSON 备份归档，规划元旦后无缝开启 FastAPI + PostgreSQL 实战阶段（0.5h）',
    ],
    acceptanceCriteria: [
      '全库核心错题重刷准确率 ≥ 90%，重点高频口述题流畅自然不卡壳',
      'Inventory_Manager_test 具备规范目录、完整 pytest 套件、干净 Git 提交历史与可展示项目文档',
    ],
    interviewQuestions: [
      {
        question: '线上用户反馈“在网页点提交订单没反应，后台也没扣库存”。从前端到网络 HTTP、再到后端 Python 代码和 Git 最近发布，你的完整排错步骤是什么？',
        keyPoints: ['F12 Network 看请求是否发出、URL/Method/Content-Type 及是否卡在 OPTIONS CORS 或 401/422/5xx', '查后端结构化日志与异常堆栈看入参校验、业务异常、外部超时或存储提交失败', '结合 git log / git diff / git bisect 定位问题提交，公共分支先用 git revert 紧急止血，写复现 pytest 修复后再上线'],
        sampleAnswer: '我会按从外到内四层系统定位：第一步在浏览器 F12 Network 核查请求到底发出去没——看 URL、方法（有没有误发 GET）、`Content-Type`（比如表单误当 JSON 报 422）、`OPTIONS` 预检有没有报 CORS 错，以及返回了 `401`、`409` 还是 `504` 超时；第二步根据请求 Trace ID 查后端 `logging` 日志与完整异常堆栈，看是不是请求校验拦下、库存不足自定义异常、外部依赖忘设短超时卡死，还是持久化保存漏提交；第三步用 `git log` 和 `git diff` 核查最新上线改动，必要时 `git bisect` 二分追源。线上若影响大先在主分支 `git revert` 优雅生成反向提交止血，然后在本地分支补一条能复现该故障的 `pytest` 用例彻底修好跑绿后再重新上线。',
      },
      {
        question: '回看这半个月打下的 Python + Git + HTTP 基础，为什么接下来学 FastAPI、SQL 数据库和 AI Agent 时它们能直接派上用场？',
        keyPoints: ['Python 类型注解与异常/数据校验直接映射 FastAPI Pydantic 模型与异常处理器', 'HTTP 方法/状态码/REST/JWT/CORS 是开发任何 Web API 的通用语言；requests 思维无缝切换 httpx/OpenAI SDK', '单机 JSON 并发超卖痛点引出 PostgreSQL ACID 事务与 Redis 共享 Session，Git 与 pytest 保驾复杂工程协作'],
        sampleAnswer: '这三大块完全是后续技术的直接底座：Python 的类型注解、字典/数据校验和自定义异常，到了 FastAPI 里直接就变成 Pydantic 请求校验和全局异常映射；HTTP 的 REST 语义、状态码、JWT、CORS 与 `requests` 客户端的流式 `SSE` 解析，不仅让我能看懂前后端联调抓包，而且调用大模型 API（Tool Calling / SSE 流式响应）时换用异步 `httpx` 也一通百通；而在项目里体验到单机 JSON 在并发扣库存时的局限，也让我带着真实问题去学 PostgreSQL 事务和 Redis 缓存，配合全程练熟的 Git 分支协作与 pytest 自动化测试，整个后端能力链就真正连成一体了。',
      },
    ],
    tasks: [
      { id: 'd16-t1', category: '知识背诵与输入', hours: 1.5, label: '通览 16 天核心知识清单与跨平台防坑总结，串联 FastAPI/SQL 演进桥梁' },
      { id: 'd16-t2', category: '独立编码', hours: 2.0, label: '限时 blind-code 盲写 3 道高含金量代表编程题并完成 12月31日综合编码题' },
      { id: 'd16-t3', category: '项目实践', hours: 1.5, label: '完善 Inventory_Manager_test README 文档与全量测试最终归档提交' },
      { id: 'd16-t4', category: '刷题与面试', hours: 1.0, label: '开启网站「面试模拟模式」完成一轮完整随机抽题口述实战演练' },
      { id: 'd16-t5', category: '累计复习', hours: 2.0, label: '清零全部错题本并导出学习进度 JSON 存档，圆满收官 16 天冲刺！' },
    ],
  },
];
