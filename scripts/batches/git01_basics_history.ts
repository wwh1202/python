import { buildBatch, SOURCES } from './schema';

export const git01 = buildBatch([
  // === 单选题 (13) ===
  {
    id: 'GIT-001', module: 'Git', topic: 'Git 基础概念', type: '单选题', difficulty: '入门', studyDate: '12月16日',
    title: 'Git 三大核心区域（工作区、暂存区、版本库）的数据流向',
    prompt: '在 `Inventory_Manager_test` 本地修改了 `managers/product_manager.py` 并想把它永久记入 Git 提交历史，文件状态流转的正确顺序是？',
    opts: [
      '工作区 -> 版本库 -> 暂存区',
      '工作区（Working Directory）-> `git add` 进暂存区（Staging Area/Index）-> `git commit` 进本地版本库（Repository）',
      '暂存区 -> 工作区 -> 远程仓库',
      '只要 Ctrl+S 保存文件就自动写入 Git 版本库历史'
    ],
    answer: 'B',
    explanation: 'Git 引入“暂存区（Index/Stage）”作为缓冲层：工作区修改后需先用 `git add` 挑出本次要提交的改动放入暂存区，再通过 `git commit` 将暂存区快照永久写入 `.git` 本地版本库。',
    objective: '掌握 Git 核心三区模型及文件流转命令',
    scenario: '日常修改 `Inventory_Manager_test` 代码并做精确分批提交。',
    interviewQuestion: '为什么 Git 要多设计一个“暂存区（Staging Area）”，而不是像某些老版本工具那样直接一条命令把所有改动都提交？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-002', module: 'Git', topic: 'init / status', type: '单选题', difficulty: '入门', studyDate: '12月16日',
    title: 'git init 初始化仓库与 .git 隐藏目录的作用',
    prompt: '在新创建的 `Inventory_Manager_test` 文件夹中运行 `git init` 后会多出一个隐藏文件夹 `.git`。以下关于 `.git` 目录的说法正确的是？',
    opts: [
      '它只存了几个临时缓存文件，删掉也不影响提交历史',
      '它是整个本地 Git 版本库的核心，存储了所有提交历史、分支指针、对象快照与本地配置；删掉它项目就变回普通文件夹失去全部版本历史',
      '它会自动把代码备份到 GitHub 云端',
      '必须把 `.git` 文件夹名字写进 `.gitignore` 防止误删'
    ],
    answer: 'B',
    explanation: 'Git 是分布式版本控制系统，`.git/` 目录本身就是完整本地仓库（包含 objects、refs、HEAD、config 等）。`.gitignore` 绝对不用也不必写 `.git`（Git 天然忽略自身管理目录）。',
    objective: '理解本地仓库物理载体 .git 目录的核心地位',
    scenario: '初始化新项目或排查为什么某目录提示 `fatal: not a git repository`。',
    interviewQuestion: '执行 `git init -b main` 和旧版 `git init` 有什么区别？为什么现在普遍把默认主分支名设为 `main`？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-003', module: 'Git', topic: 'init / status', type: '单选题', difficulty: '入门', studyDate: '12月16日',
    title: '用 git status -s 看懂文件双列状态标记',
    prompt: '运行精简状态命令 `git status -s` 时，某文件前面显示 ` M`（第一列为空格，第二列为 M）和 `M `（第一列为 M，第二列为空格），它们的准确含义分别是？',
    opts: [
      '两者完全一样，都是已提交',
      '` M` 表示工作区已修改但尚未 git add 暂存；`M ` 表示该修改已通过 git add 放入暂存区等待 commit',
      '` M` 表示文件已合并；`M ` 表示发生冲突',
      '` M` 表示已删除；`M ` 表示新建未追踪'
    ],
    answer: 'B',
    explanation: '`git status -s`（short）左侧第一列代表**暂存区（Index）状态**，第二列代表**工作区（Worktree）状态**。如果出现 `MM`，说明你先 `git add` 了一次，随后又在工作区改了一笔尚未再 `add`！',
    objective: '看懂 git status 区分已暂存与未暂存修改',
    scenario: '提交前确认这次 commit 到底会打包哪些改动，避免漏掉刚保存的修复。',
    interviewQuestion: '如果 `git status -s` 某行前面显示两个红色问号 `?? data/temp.json`，代表什么状态？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-004', module: 'Git', topic: 'add / commit', type: '单选题', difficulty: '入门', studyDate: '12月16日',
    title: '首次安装 Git 必须配置 user.name 和 user.email',
    prompt: '在新电脑上第一次运行 `git commit -m "init"` 时，系统报错 `Author identity unknown *** Please tell me who you are`。应通过哪两条命令全局配置提交者署名？',
    opts: [
      'git login --user "name" --email "a@b.com"',
      'git config --global user.name "你的名字" 和 git config --global user.email "你的邮箱"',
      'git init --author "你的名字"',
      'git set-user "你的名字"'
    ],
    answer: 'B',
    explanation: '每次 Git 提交都会不可变地把作者名与邮箱写入 commit 对象元数据。在 GitHub 协作时，`user.email` 应尽量与你 GitHub 账号绑定的邮箱一致，这样提交头像与贡献绿格子才会正确关联！',
    objective: '掌握 git config --global 基础身份配置及多仓库差异化覆盖方法',
    scenario: '在 Windows 新环境首次初始化 `Inventory_Manager_test` 仓库提交。',
    interviewQuestion: '如果公司电脑同时写公司私有仓库（用公司邮箱）和个人 GitHub 开源练习（用个人邮箱），如何在单个项目里局部覆盖邮箱而不影响全局配置？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-005', module: 'Git', topic: 'add / commit', type: '单选题', difficulty: '基础应用', studyDate: '12月17日',
    title: 'git add . 与 git add -p 精准交互式暂存',
    prompt: '你在 `product_manager.py` 里同时改了两处代码：一处是正式修复“负库存校验 Bug”，另一处是临时加上去的 `print("DEBUG")` 调试输出。希望只把“Bug 修复”那一小段代码块暂存提交，把临时打印留在工作区，最精准的命令是？',
    opts: ['git add .', 'git add -A', 'git add -p product_manager.py（交互式逐 hunk 筛选）', 'git commit -am "fix"'],
    answer: 'C',
    explanation: '`git add -p`（patch 模式）可以把同一个文件里的不同改动块（hunk）逐个展示给你，输入 `y` 暂存该块、`n` 跳过、`s` 进一步拆小块，是写出“干净原子提交”的顶级实用习惯！',
    objective: '学会用 git add -p 实现同文件内的精细化原子提交',
    scenario: '提交修复前剥离残留在同一文件里的调试打印或无关实验性改动。',
    interviewQuestion: '`git commit -am "msg"` 能自动把“新建的未追踪（untracked）文件”也一起提交进去吗？（不能！`-a` 只自动暂存已被追踪 tracked 的修改/删除文件）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-006', module: 'Git', topic: 'add / commit', type: '单选题', difficulty: '基础应用', studyDate: '12月17日',
    title: '使用 git commit --amend 补充遗漏文件或修改最近一次提交说明',
    prompt: '刚刚在本地执行完 `git commit -m "feat: add order check"`（尚未 push 到远程），突然发现忘记把配套测试 `tests/test_order.py` 加进去了，或者提交信息写错了错别字。最干净的补救命令是？',
    opts: [
      '再提交一个名为 "补漏" 的无意义新 commit',
      '先 `git add tests/test_order.py`，再执行 `git commit --amend` 合并修正最近一次本地提交',
      '删掉整个 `.git` 目录重来',
      '执行 `git init --amend`'
    ],
    answer: 'B',
    explanation: '`git commit --amend` 会用当前暂存区内容与新说明替换掉刚刚那次本地提交（生成新的 commit hash），保持历史清爽没有“fix typo”、“oops”碎片提交。注意：仅用于尚未推送到共享分支的本地提交！',
    objective: '掌握 --amend 修正未推送的最近一次本地提交',
    scenario: '刚 commit 完发现漏加测试文件或 commit message 写错字。',
    interviewQuestion: '为什么对**已经 push 到团队公共分支**的 commit，一般不推荐再 `git commit --amend`？（因为 `--amend` 会改写 commit hash，导致重写远程历史需要强推）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-007', module: 'Git', topic: 'log', type: '单选题', difficulty: '入门', studyDate: '12月17日',
    title: '用 git log --oneline --graph --decorate 快速俯瞰提交历史',
    prompt: '团队项目有上百条提交时，直接敲 `git log` 信息太长刷屏。想要每个提交占紧凑一行，同时可视化画出分支分叉与合并树形图，并标出当前 HEAD 和各分支指向，常用组合命令是？',
    opts: [
      'git log --verbose --raw',
      'git log --oneline --graph --decorate --all',
      'git status --history',
      'git show --tree'
    ],
    answer: 'B',
    explanation: '`--oneline` 压缩为短哈希 + 标题；`--graph` 绘制 ASCII 分支线图；`--decorate` 标出分支/标签指针；`--all` 显示所有分支而不仅限于当前分支祖先链。',
    objective: '掌握高信息密度提交历史查看命令组合',
    scenario: '理清项目各功能分支演化脉络与最近几次改动。',
    interviewQuestion: '如果想专门看某一个文件（比如 `utils/file_handler.py`）历史上都经历过哪些提交和具体改动内容，可以加什么参数？（`git log -p utils/file_handler.py`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-008', module: 'Git', topic: 'diff', type: '单选题', difficulty: '基础应用', studyDate: '12月17日',
    title: 'git diff 与 git diff --staged 查看不同区域差异',
    prompt: '你已经执行过一次 `git add managers/product_manager.py`，随后在工作区继续改了别的几行还没 `add`。此时直接运行不带任何参数的 `git diff` 看到的是哪两部分之间的对比？',
    opts: [
      '工作区 vs 最新一次 commit',
      '工作区 vs 暂存区（仅显示还没 git add 的那部分新改动）',
      '暂存区 vs 最新一次 commit',
      '本地分支 vs 远程 origin/main'
    ],
    answer: 'B',
    explanation: '`git diff` 默认对比**工作区与暂存区**；想要看**已放进暂存区、即将被下一次 commit 提交的改动**，必须加上 `--staged`（或 `--cached`）参数：`git diff --staged`！',
    objective: '精准区分 git diff（工作区 vs 暂存区）与 git diff --staged（暂存区 vs HEAD）',
    scenario: '在敲下 `git commit` 前用 `git diff --staged` 最后逐行审阅即将提交的代码！',
    interviewQuestion: '如果我想直接看“工作区 + 暂存区加在一起”相对最新一次 `HEAD` 提交的全部改动，命令怎么写？（`git diff HEAD`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-009', module: 'Git', topic: '.gitignore', type: '单选题', difficulty: '入门', studyDate: '12月18日',
    title: 'Python 后端项目 .gitignore 必须忽略的典型文件与目录',
    prompt: '在 `Inventory_Manager_test` 根目录创建 `.gitignore` 时，以下哪一组条目全部**应该**被忽略（不要提交进 Git 仓库）？',
    opts: [
      '`main.py`、`managers/`、`tests/`',
      '`__pycache__/`、`*.py[cod]`、`.venv/`、`.pytest_cache/`、`.env`',
      '`README.md`、`requirements.txt`、`pyproject.toml`',
      '`utils/file_handler.py`、`tests/conftest.py`'
    ],
    answer: 'B',
    explanation: 'Python 编译字节码缓存（`__pycache__/`, `*.pyc`）、本地虚拟环境（`.venv/`）、pytest 缓存（`.pytest_cache/`）、本地环境变量密钥文件（`.env`）均属构建产物、环境依赖或本地私密配置，必须写入 `.gitignore`；而源码、测试与依赖清单 `requirements.txt` 则必须纳入 Git 版本管理。',
    objective: '熟练配置标准 Python 后端工程 .gitignore',
    scenario: '防止每次跑完 Python 和 pytest 后 `git status` 被几十个 `.pyc` 二进制垃圾文件刷屏。',
    interviewQuestion: '为什么 `.env` 要被 `.gitignore` 忽略，而仓库里通常会配套提交一个 `.env.example` 模板文件？',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-010', module: 'Git', topic: '.gitignore', type: '单选题', difficulty: '基础应用', studyDate: '12月18日',
    title: '已经不小心提交到 Git 历史里的文件，补写 .gitignore 为什么不生效？',
    prompt: '某同学前期忘了写 `.gitignore`，把 `.env` 或 `__pycache__/app.cpython-312.pyc` 已经 `git commit` 进仓库了；后来他把它们补充写进了 `.gitignore`，却发现修改 `.env` 后 `git status` 依然会提示它被改动！根因和正确解除追踪命令是？',
    opts: [
      '.gitignore 语法只能写在 Windows 上才生效',
      '`.gitignore` 只对尚未追踪（untracked）的新文件生效；必须执行 `git rm --cached 文件名` 仅从 Git 暂存追踪索引移除（同时保留本地硬盘上的文件），再 commit 一次',
      '必须执行 `git rm -f 文件名` 把本地文件也一起彻底删掉',
      '重启电脑刷新 Git 缓存即可'
    ],
    answer: 'B',
    explanation: '这是 Git 新手第一高频困惑：一旦文件已被 Git 追踪（tracked），`.gitignore` 便无法自动停止追踪它的后续改动！使用 `git rm --cached <path>`（目录加 `-r`）只会解除 Git 追踪而安全保留本地硬盘文件，随后提交这次删除索引即可生效（注意若里面含真实密钥，历史记录里也仍需轮换并清理）。',
    objective: '掌握 git rm --cached 解除已追踪文件的纳管而不误删本地文件',
    scenario: '补建 `.gitignore` 后把误提交的 `__pycache__`、`.pytest_cache` 或本地 IDE `.vscode/` 配置移出版本追踪。',
    interviewQuestion: '直接运行 `git rm 文件`（不加 `--cached`）和 `git rm --cached 文件` 对本地硬盘上的文件本身有什么致命区别？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-011', module: 'Git', topic: 'Git 基础概念', type: '单选题', difficulty: '基础应用', studyDate: '12月18日',
    title: 'HEAD 指针在 Git 中的准确含义',
    prompt: '在 `git log` 或 `.git/HEAD` 中经常看到 `HEAD -> main`。关于 `HEAD` 的准确解释是？',
    opts: [
      '永远固定指向远程仓库的第一个初始提交',
      '指向“当前正在检出工作的分支引用（或具体某次提交）”的游标指针，代表你当前工作区所基于的历史位置',
      '指代最新上传到 GitHub 的 Release 标签',
      '表示一个发生合并冲突的文件夹'
    ],
    answer: 'B',
    explanation: '正常在某分支工作时，`HEAD` 指向当前分支名（如 `ref: refs/heads/main`），而分支名再指向具体的 commit hash；当执行 `git switch -c feat` 切到新分支时，`HEAD` 跟着指向 `feat`；若直接 `git checkout <commit-hash>` 就会进入“分离头指针（Detached HEAD）”状态直接指向该提交。',
    objective: '建立以指针（分支指针 + HEAD 指针）为核心的 Git 心智模型',
    scenario: '看懂 `git log` 中的 `HEAD -> main` 及理解相对引用 `HEAD~1`、`HEAD^`。',
    interviewQuestion: '在 `git diff HEAD~1 HEAD` 中，`HEAD~1` 代表什么位置？',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-012', module: 'Git', topic: 'add / commit', type: '单选题', difficulty: '基础应用', studyDate: '12月18日',
    title: '高质量 Commit Message（Conventional Commits 约定式提交）规范',
    prompt: '在写求职作品集仓库的提交记录时，以下哪条 commit message 最清晰专业且符合工程规范？',
    opts: [
      'update',
      '改了一下代码123',
      'feat(inventory): prevent negative stock and add pytest boundary tests',
      'fix bug & add feature & format all files & delete temp'
    ],
    answer: 'C',
    explanation: '优质提交应坚持“一次提交只做一件内聚的事”，并采用清晰前缀（如 `feat:` 新功能、`fix:` 修 bug、`test:` 补测试、`refactor:` 重构、`docs:` 文档）简明说明改动意图与范围，让面试官打开 GitHub 一眼看懂你的研发节奏。',
    objective: '养成原子提交与清晰规范 commit message 的职业习惯',
    scenario: '提交 `Inventory_Manager_test` 每次功能演进记录。',
    interviewQuestion: '为什么提交信息里建议重点写“**为什么做这次改动 / 解决了什么问题**”，而不仅仅是机械复述“改了第 25 行”？',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-013', module: 'Git', topic: 'diff', type: '单选题', difficulty: '基础应用', studyDate: '12月18日',
    title: '使用 git show 查看单次历史提交的完整元信息与代码改动',
    prompt: '通过 `git log --oneline` 查到某次修复 Bug 的短哈希为 `a3f9c12`，想直接查看那一次提交到底修改了哪些文件、每一行删加了什么内容以及作者与时间，一条命令即可搞定的是？',
    opts: ['git log a3f9c12 -1', 'git show a3f9c12', 'git status a3f9c12', 'git diff a3f9c12'],
    answer: 'B',
    explanation: '`git show <commit>` 等价于一次展示该提交的提交说明、作者日期以及它相对于父提交的完整 `diff`！而 `git diff a3f9c12` 则是拿当前工作区和 `a3f9c12` 作比较，含义完全不同。',
    objective: '熟练使用 git show 审查任意历史提交明细',
    scenario: '回溯上一次修复库存校验 bug 时到底改动了哪两行代码。',
    interviewQuestion: '如果只想用 `git show` 看某次提交改了哪些文件名列表（不看具体几十行代码 diff），加什么参数最简洁？（`--stat` 或 `--name-only`）',
    source: SOURCES.GIT_DOCS,
  },

  // === 多选题 (5) ===
  {
    id: 'GIT-014', module: 'Git', topic: 'Git 基础概念', type: '多选题', difficulty: '入门', studyDate: '12月16日',
    title: 'Git 文件的四种常见生命周期状态',
    prompt: '在 Git 工作目录下，文件可能处于以下哪些状态？（多选）',
    opts: [
      'Untracked（未追踪：新创建且未曾 git add 过、也未被忽略的文件）',
      'Modified（已修改：曾被追踪过，工作区内容相对上次快照发生了变化）',
      'Staged（已暂存：通过 git add 标记准备纳入下一次 commit 快照）',
      'Committed（已提交：安全保存在本地 `.git` 数据库中，与工作区当前一致未改动）'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '这四种状态（未追踪、已修改、已暂存、已提交）完整构成了 Git 官方手册定义的本地文件生命周期闭环。',
    objective: '建立准确的文件状态机心智图',
    scenario: '日常阅读 `git status` 输出时的准确判断。',
    interviewQuestion: '刚运行完 `git commit` 后，马上再运行一次 `git status` 提示 `nothing to commit, working tree clean` 时，文件处于什么状态？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-015', module: 'Git', topic: 'log', type: '多选题', difficulty: '基础应用', studyDate: '12月17日',
    title: 'git log 高级检索过滤技巧',
    prompt: '当你想在几百条提交里精准寻找历史线索时，以下哪些 `git log` 过滤用法是真实有效且极其实用的？（多选）',
    opts: [
      '`git log -n 5`（或 `-5`）：只看最近 5 条提交',
      '`git log --author="Alice"`：按提交作者筛选',
      '`git log --grep="stock"`：按 commit message 关键词搜索',
      '`git log -S "InsufficientStockError"`：查找哪次提交新增或删除了该代码关键字（Pickaxe 考古神器！）'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '四条全部是 Git 官方自带的高效率历史搜索参数！特别是 `-S "<string>"` 能在几百次提交中瞬间定位某个函数、异常类或配置字段最初是谁在什么时候引入或删掉的。',
    objective: '掌握按数量、作者、日志关键字和代码增删内容考古的高级检索技能',
    scenario: '排查某个校验逻辑或函数是在哪一次提交被删改掉的。',
    interviewQuestion: '与 `git log -S` 类似，如果想直接看某个文件每一行当前代码“最后是由谁在哪次提交修改的”，应该用哪个命令？（`git blame <file>`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-016', module: 'Git', topic: '.gitignore', type: '多选题', difficulty: '基础应用', studyDate: '12月18日',
    title: '.gitignore 模式匹配规则写法辨析',
    prompt: '在编写 `.gitignore` 规则时，以下哪些写法与效果的描述是正确的？（多选）',
    opts: [
      '`*.log`：忽略所有以 `.log` 结尾的日志文件',
      '`build/`：以斜杠结尾表示仅匹配名为 `build` 的目录（及其内部全部内容），不误杀同名普通文件',
      '`!important.log`：感叹号取反，在忽略 `*.log` 的同时例外保留 `important.log`',
      '`data/*.json` 会递归匹配 `data/sub/a.json` 等所有多层深度的子目录 JSON'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 均符合 `.gitignore` glob 语法；D 错误！单个 `*` 不会跨越目录分隔符 `/`，因此 `data/*.json` 只匹配 `data/` 下一层的 JSON，要递归匹配多层子目录必须写双星号 `data/**/*.json`（且要注意若某父目录本身已被整目录忽略，则仅靠 `!` 无法重新纳入里面深层的子文件）。',
    objective: '准确掌握 .gitignore 通配符、目录结尾斜杠、** 递归与 ! 例外规则',
    scenario: '精确保留项目示例配置文件（如 `!data/sample_products.json`）而忽略运行生成的临时数据。',
    interviewQuestion: '如果我在 `.gitignore` 里写了 `data/` 忽略整个目录，紧接着下一行写 `!data/sample.json`，`sample.json` 能被追踪到吗？（不能！Git 性能优化会直接跳过已被忽略的父目录扫描，必须写 `data/*` 再写 `!data/sample.json`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-017', module: 'Git', topic: 'diff', type: '多选题', difficulty: '基础应用', studyDate: '12月17日',
    title: '看懂统一差异格式（Unified Diff）输出符号',
    prompt: '执行 `git diff` 看到如下片段时，关于各标记含义正确的有？（多选）\n```diff\n--- a/managers/product_manager.py\n+++ b/managers/product_manager.py\n@@ -12,4 +12,5 @@ class ProductManager:\n     if stock < 0:\n-        return False\n+        raise ValueError("库存不能为负")\n```',
    opts: [
      '`--- a/...` 代表改动前版本，`+++ b/...` 代表改动后版本',
      '`@@ -12,4 +12,5 @@` 表示旧文件从第 12 行起共展示 4 行上下文，新文件从第 12 行起共展示 5 行',
      '以 `-` 开头的红色行表示被删除的内容，以 `+` 开头的绿色行表示新增加的内容',
      '空行或前面是一个普通空格的行表示被合并冲突覆盖的行'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 是标准 Unified Diff 读图常识；前面带普通空格的行只是未修改的上下文参考行（Context Lines），并非冲突（D 错）。',
    objective: '流利阅读 git diff 与 GitHub PR 中的代码对比视图',
    scenario: '提交前代码自查与 Code Review 查看变更细节。',
    interviewQuestion: '如果执行 `git diff` 发现整个文件所有行全红全绿显示每行都被改了，但代码肉眼看一模一样，在 Windows 下最常见的原因是什么？（行尾换行符 `CRLF` vs `LF` 冲突！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-018', module: 'Git', topic: 'add / commit', type: '多选题', difficulty: '基础应用', studyDate: '12月17日',
    title: '提交前（Pre-Commit）的本地自检好习惯',
    prompt: '在 `Inventory_Manager_test` 每次敲 `git commit` 前花 30 秒做哪些检查，能避免 90% 的低级提交事故？（多选）',
    opts: [
      '运行 `git status` 检查是否有意外新建的临时测试数据、`__pycache__` 或 `.env` 密钥文件混入',
      '运行 `git diff --staged` 逐行扫一眼即将提交的代码，排查遗留 `print()`、`breakpoint()` 或注释垃圾',
      '运行一遍 `python -m pytest` 确认当前暂存/工作区代码测试全部通过',
      '闭眼直接 `git add . && git commit -m "ok"` 从不看改了啥'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A + B + C 是专业开发者的肌肉记忆级工作流，既保证了每次提交历史干净可靠，也防住了密钥泄露与破坏测试的提交进入历史。',
    objective: '养成提交前“status + diff + pytest”三连自检职业习惯',
    scenario: '每一次开发提交前的标准门禁检查。',
    interviewQuestion: '如何利用 Git Hooks（例如 `pre-commit` 钩子）把“自动跑 lint / pytest / 查密钥”变成强制自动化门禁？',
    source: SOURCES.GITHUB_SKILLS,
  },

  // === 判断题 (5) ===
  {
    id: 'GIT-019', module: 'Git', topic: 'Git 基础概念', type: '判断题', difficulty: '入门', studyDate: '12月16日',
    title: 'Git 底层存储每次提交的是快照（Snapshot）而非仅文件差异列表',
    prompt: '判断：Git 在概念上把每个 commit 看作项目当时所有已追踪文件的一份完整状态快照（Snapshot）——如果某文件在本次提交中未发生任何改动，Git 会直接存储指向之前同一份已存文件对象的指针以节省空间，而不是重新拷贝一份相同内容。',
    opts: ['正确', '错误', 'Git 每次提交都会把全仓库所有文件重新物理复制一遍占用巨大硬盘', 'Git 每次必须从第一个 commit 重放几百次文本补丁才能得到当前文件'],
    answer: 'A',
    explanation: '正确！这也是 Git 切换分支、查看历史速度飞快的核心架构设计（内容寻址 SHA-1/SHA-256 对象库 + 树快照指针复用）。',
    objective: '理解 Git 快照对象模型与内容寻址去重机制',
    scenario: '理解为什么有几千次提交的仓库切分支依然能毫秒级完成。',
    interviewQuestion: 'Git 底层最核心的四种对象类型分别是什么？（blob 文件内容、tree 目录结构、commit 提交、tag 附注标签）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-020', module: 'Git', topic: 'add / commit', type: '判断题', difficulty: '入门', studyDate: '12月17日',
    title: 'Git 不支持追踪完全空白的空文件夹',
    prompt: '判断：如果在 `Inventory_Manager_test` 里新建了一个完全空的文件夹 `logs/` 里面没有任何文件，运行 `git add logs/` 并不会把空文件夹追踪进提交里；通常需要放一个 `.gitkeep` 占位文件才能在仓库里保留该目录结构。',
    opts: ['正确', '错误', 'git add 可以直接提交空目录', '必须在 .gitignore 里写 logs/ 才能保留空目录'],
    answer: 'A',
    explanation: '正确。Git 追踪的是“文件内容（blob）”以及承载它们的路径树，空目录里没有文件也就没有 tree/blob 条目可记录。习惯上放一个空文件 `.gitkeep`（或说明性的 `README`）让目录结构得以保留。',
    objective: '知道 Git 不追踪空目录及 .gitkeep 行业占位约定',
    scenario: '在项目中新建空的 `data/` 或 `tests/` 目录并推送到 GitHub 时发现空目录不见了。',
    interviewQuestion: '`.gitkeep` 是 Git 官方硬性规定的特殊文件名吗？（不是，只是社区通用约定俗成叫 `.gitkeep`，只要目录里有任何一个被追踪的非忽略文件就能保留该目录）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-021', module: 'Git', topic: 'add / commit', type: '判断题', difficulty: '基础应用', studyDate: '12月17日',
    title: '多次修改同一文件后忘记重新 git add 就会漏提交最新修改',
    prompt: '判断：你修改了 `main.py` 第 10 行并执行 `git add main.py`；随后又修改了第 20 行但忘记再次执行 `git add`，紧接着就运行 `git commit -m "done"`。那么刚刚提交进版本的快照里**只包含第 10 行的改动**，第 20 行的改动依然留在工作区等待下次提交！',
    opts: ['正确', '错误', 'git commit 会自动把工作区里第 20 行的最新改动也一起抓走提交', '会直接报错拒绝提交'],
    answer: 'A',
    explanation: '正确！`git add` 是把执行命令**那一瞬间**的文件内容拍快照放进暂存区；之后工作区的任何继续修改都不会自动进入暂存区，必须再 `git add` 一次更新暂存快照。这就是为什么 `git status -s` 会显示 `MM`！',
    objective: '牢记 git add 是“按快照入暂存区”而非“标记文件自动同步”',
    scenario: '避免提交测试时漏掉最后保存的那一行修复代码。',
    interviewQuestion: '在执行 `git commit` 前用什么 diff 命令能精确核对“到底哪些改动真正进了本次提交的暂存区”？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-022', module: 'Git', topic: 'init / status', type: '判断题', difficulty: '基础应用', studyDate: '12月18日',
    title: 'Windows 下的 core.autocrlf 行尾换行符设置建议',
    prompt: '判断：在 Windows 上配合 Linux 服务器或跨平台团队协作写 Python 代码时，如果 Git 的行尾自动转换设置与编辑器不一致，可能导致莫名其妙显示“全文件每行都被修改”；通常建议在项目根目录配好 `.gitattributes`（例如 `* text=auto eol=lf` 或统一 `*.py text eol=lf`）来确保所有系统一致使用 LF 换行。',
    opts: ['正确', '错误', 'Windows 必须全部使用 CRLF 不能用 LF', 'Python 在 Windows 上无法运行 LF 换行符的 .py 文件'],
    answer: 'A',
    explanation: '正确！现代 Windows（Win10/11、VS Code、Python、Git Bash）完全原生支持 `LF` 换行，使用 `.gitattributes` 统一仓库与工作区规范能一劳永逸消除跨系统换行符虚假 diff。',
    objective: '认识 Windows 与 Linux 团队协作时的 CRLF/LF 行尾冲突及 .gitattributes 治本方案',
    scenario: '解决 Windows 刚克隆完仓库啥也没改 `git status` 就报几百行 modified 的问题。',
    interviewQuestion: '如果仓库里的某个文件必须是 Windows 专用的 `.bat` 批处理脚本，在 `.gitattributes` 里应该怎么给它单独指定行尾？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-023', module: 'Git', topic: '.gitignore', type: '判断题', difficulty: '入门', studyDate: '12月18日',
    title: '全局 gitignore 与仓库内 .gitignore 的互补分工',
    prompt: '判断：像个人电脑专属的操作系统垃圾文件（Windows `Thumbs.db`、macOS `.DS_Store`）或个人编辑器临时文件，既可以在团队仓库 `.gitignore` 覆盖常见项，也可以配置到个人本地全局排除文件（`core.excludesfile`）中以免污染公司公共配置文件。',
    opts: ['正确', '错误', 'Git 不支持个人全局 ignore 配置', '全局配置会覆盖删掉项目里的 .gitignore'],
    answer: 'A',
    explanation: '正确。项目公共构建/语言忽略规则（`__pycache__/`, `.venv/`, `.env`）放仓库 `.gitignore` 让全员共享；个人特定工具（如某个冷门 IDE 配置）放本机 `core.excludesfile`（或 `.git/info/exclude` 仅当前仓库私有忽略），两者叠加互补。',
    objective: '区分团队共享 .gitignore、本机私有 .git/info/exclude 与全局 excludesfile',
    scenario: '在不改动团队共享 `.gitignore` 的前提下忽略自己本机临时笔记文件。',
    interviewQuestion: '如果只想在当前这一个项目本机忽略自己写的 `my_scratch.py`，但又不想动团队提交的 `.gitignore`，应该写进哪个隐藏文件里？（`.git/info/exclude`）',
    source: SOURCES.GIT_DOCS,
  },

  // === 填空题 (5) ===
  {
    id: 'GIT-024', module: 'Git', topic: 'add / commit', type: '填空题', difficulty: '入门', studyDate: '12月16日',
    title: '将工作区所有修改（含新建、修改、删除）全部加入暂存区',
    prompt: '在项目根目录准备好将所有未忽略的改动（包括新建文件、修改文件与已删除文件）统一加入暂存区，常用命令为 `git ________ .` 或 `git add -A`。',
    answer: 'add',
    acceptableAnswers: ['add'],
    explanation: '`git add .`（在当前目录）或 `git add -A`（整个仓库根目录范围）会把未忽略的增删改全部暂存进 Index。',
    objective: '掌握日常暂存基础命令',
    scenario: '快速暂存已完成审查的本轮变更。',
    interviewQuestion: '在某个子目录（比如 `managers/`）里面运行 `git add .` 和 `git add -A` 有什么范围区别？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-025', module: 'Git', topic: 'diff', type: '填空题', difficulty: '基础应用', studyDate: '12月17日',
    title: '对比已暂存区内容与最新一次提交（HEAD）的差异',
    prompt: '已经执行了 `git add` 把修改放入暂存区，现在想最后确认即将提交的到底有哪些行改动，应当运行：`git diff --________`。',
    answer: 'staged',
    acceptableAnswers: ['staged', 'cached'],
    explanation: '`git diff --staged`（和早期同义词 `--cached`）专门比较暂存区（Index）与当前 `HEAD` 提交之间的差异，是提交前最后的把关神技。',
    objective: '准确写出暂存区差异对比参数',
    scenario: '检查自己刚才 `git add` 进去的改动里有没有夹带调试代码或私钥。',
    interviewQuestion: '为什么很多老教程写 `git diff --cached` 而新教程多写 `git diff --staged`？（两者完全同义，staged 更符合现代 Git 术语）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-026', module: 'Git', topic: '.gitignore', type: '填空题', difficulty: '基础应用', studyDate: '12月18日',
    title: '从 Git 追踪索引中移除误提交文件但保留本地磁盘文件',
    prompt: '不小心把 `.env` 提交进了版本库，现已把它加入 `.gitignore`，接下来需要执行哪条命令把 `.env` 从 Git 索引移除同时**绝对保留本地硬盘上的 `.env` 文件**？\n`git rm --________ .env`',
    answer: 'cached',
    acceptableAnswers: ['cached'],
    explanation: '`--cached` 表示只操作 Git 暂存区索引，不动工作区里的真实文件。执行后再 `git commit` 即可停止追踪。',
    objective: '牢记 --cached 在 git rm 中的保命作用（不删本地原文件）',
    scenario: '补救误纳入追踪的 `.env`、`.venv` 或本地数据库文件。',
    interviewQuestion: '如果刚才已经把这个 `.env` 里真实密码 push 到公开 GitHub 仓库了，只跑一次 `git rm --cached .env && git commit` 够安全吗？（不够！密码已永久留在 Git 历史记录里，必须立刻作废轮换密码并清理历史）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-027', module: 'Git', topic: 'add / commit', type: '填空题', difficulty: '基础应用', studyDate: '12月17日',
    title: '修改刚刚完成的最后一次本地提交（补文件或改说明）',
    prompt: '刚刚本地 commit 完发现少加了一个单测文件，先 `git add tests/test_new.py` 后，再运行 `git commit --________ --no-edit` 即可把该文件静默并入刚刚那次提交中。',
    answer: 'amend',
    acceptableAnswers: ['amend'],
    explanation: '`--amend` 修正最近一次提交；搭配 `--no-edit` 表示直接沿用刚才的提交信息不打开编辑器。',
    objective: '掌握 --amend --no-edit 快速补齐本地最近一次提交',
    scenario: '本地刚提交完立刻补入漏掉的文件或修复笔误。',
    interviewQuestion: '执行 `git commit --amend` 之后，刚才那次 commit 的 hash ID 会保持不变还是变成一个新的 hash ID？（变成新的 hash ID！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-028', module: 'Git', topic: 'log', type: '填空题', difficulty: '入门', studyDate: '12月17日',
    title: '使用单行紧凑格式展示提交记录',
    prompt: '想让 `git log` 每个提交只占一行（仅显示短哈希和提交标题）以便快速浏览，应加上参数：`git log --________`。',
    answer: 'oneline',
    acceptableAnswers: ['oneline'],
    explanation: '`--oneline` 等价于 `--pretty=oneline --abbrev-commit`，常与 `--graph --decorate` 组合。',
    objective: '熟练使用紧凑 log 视图参数',
    scenario: '迅速查看近期 10 次提交记录找回目标 commit hash。',
    interviewQuestion: '如何把 `git log --oneline --graph --decorate -n 20` 设成一个超短 Git 别名（如 `git lg`）省得每次敲长命令？',
    source: SOURCES.GIT_DOCS,
  },

  // === 代码阅读题 (8) ===
  {
    id: 'GIT-029', module: 'Git', topic: 'init / status', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月16日',
    title: '解读 git status -s 混合状态输出',
    prompt: '你在项目里做了以下操作序列：\n1. 新建文件 `notes.txt`（未 add）\n2. 修改并 `git add main.py`\n3. 再次编辑 `main.py` 但没再 `add`\n4. 修改了 `README.md`（未 add）\n此时运行 `git status -s`，四项对应的状态码前缀分别是什么？',
    opts: [
      '`?? notes.txt`、`M  main.py`、` M README.md`（仅三行，main.py 为 `MM`！）',
      '`?? notes.txt`、`MM main.py`、` M README.md`',
      '`A  notes.txt`、`M  main.py`、`M  README.md`',
      '`?? notes.txt`、`AM main.py`、`M  README.md`'
    ],
    answer: 'B',
    explanation: '`??` = 未追踪新文件（`notes.txt`）；`MM` = 第一列 `M` 表示暂存区相对于 HEAD 有改，第二列 `M` 表示工作区相对于暂存区又有了新改（`main.py`）；` M` = 左空右 `M` 表示只在工作区改了尚未暂存（`README.md`）。',
    objective: '精确对应 git status -s 双列状态码到三区真实状态',
    scenario: '快速看懂编辑器 Git 侧边栏与终端简短状态报告。',
    interviewQuestion: '那 `AM` 状态码又是在什么操作顺序下产生的？（新建文件后 `git add` 了一次使第一列为 `A`，接着继续编辑该文件未 `add` 使第二列为 `M`！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-030', module: 'Git', topic: '.gitignore', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月18日',
    title: '预测 .gitignore 规则下哪些文件会被 Git 忽略',
    prompt: '项目 `.gitignore` 内容如下：\n```gitignore\n*.json\n!package.json\n__pycache__/\ndata/*.tmp\n```\n以下 4 个新建未追踪文件中，**唯一不会被忽略（会出现在 git status Untracked 列表里）**的是哪一个？',
    opts: [
      'data/products.json',
      'package.json',
      'managers/__pycache__/product_manager.cpython-312.pyc',
      'data/draft.tmp'
    ],
    answer: 'B',
    explanation: '`*.json` 忽略了 `data/products.json`；但紧接着 `!package.json` 把根目录 `package.json` 例外豁免了；`__pycache__/` 匹配任意层级名为 `__pycache__` 的目录；`data/*.tmp` 匹配 `data/draft.tmp`。因此只有 `package.json` 会被追踪！',
    objective: '准确推演多条 .gitignore 规则（含 ! 取反）叠加后的匹配结果',
    scenario: '设计既忽略 `data/*.json` 运行数据文件、又保留 `data/sample.json` 示例模板的忽略规则。',
    interviewQuestion: '如果上面第 1 行写成了 `data/` 而不是 `*.json`，而第 2 行写了 `!data/sample.json`，为什么 `sample.json` 还是会被忽略？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-031', module: 'Git', topic: 'add / commit', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月17日',
    title: '追踪多次改动同一文件时的暂存快照与提交结果',
    prompt: '阅读下面命令序列，最终写入本次 commit 里的 `config.py` 内容是哪一版？\n```bash\necho "PORT = 3000" > config.py\ngit add config.py\necho "PORT = 8000" > config.py\ngit commit -m "set port"\ncat config.py\n```',
    opts: [
      '提交里是 `PORT = 8000`，工作区文件是 `PORT = 8000`',
      '提交里是 `PORT = 3000`（git add 那一刻的快照），工作区当前磁盘文件是 `PORT = 8000`（处于未暂存修改状态）',
      'commit 会失败报错提示工作区不一致',
      '工作区会自动被回退成 `PORT = 3000`'
    ],
    answer: 'B',
    explanation: '`git commit` 只打包暂存区里的 `PORT = 3000` 快照，绝不会覆盖工作区磁盘上的 `PORT = 8000`；提交完后运行 `git status` 会看到 `config.py` 仍然显示为工作区已修改（` M`）。',
    objective: '从命令执行结果彻底内化“git commit 提交的是暂存区快照而非工作区最新文件”',
    scenario: '排查“为什么我明明改了文件也 commit 了，push 到 GitHub 上看代码却还是改之前的版本？”。',
    interviewQuestion: '刚发现“push 上去的是 `PORT = 3000` 而不是工作区里的 `PORT = 8000`”，用哪两条命令检查就能一眼看出来？（`git status` 和 `git diff`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-032', module: 'Git', topic: 'diff', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月17日',
    title: '对比 git diff、git diff --staged 与 git diff HEAD 输出的差异',
    prompt: '已知上次 commit 时 `a.txt` 为 `"v1"`。你先把它改成 `"v2"` 并执行 `git add a.txt`，然后又改成了 `"v3"`（未 add）。依次执行三条命令，输出分别是对比什么？\n1) `git diff`\n2) `git diff --staged`\n3) `git diff HEAD`',
    opts: [
      '1) v1 vs v2; 2) v2 vs v3; 3) v1 vs v3',
      '1) v2 vs v3（工作区 vs 暂存区）; 2) v1 vs v2（暂存区 vs HEAD）; 3) v1 vs v3（工作区 vs HEAD）',
      '三条全部输出 v1 vs v3',
      '1) v1 vs v3; 2) v1 vs v2; 3) 报错'
    ],
    answer: 'B',
    explanation: '三条命令各自卡住三区模型的不同边界：`git diff` = 工作区 vs 暂存区；`git diff --staged` = 暂存区 vs HEAD；`git diff HEAD` = 工作区 vs HEAD。',
    objective: '全面打通三区两两对比的 diff 命令地图',
    scenario: '在复杂编辑半成品状态下清晰审视各个阶段的改动。',
    interviewQuestion: '在执行 `git commit` 的那一刻，真正进版本库的是上面哪一条 diff 展示的改动？（第 2 条 `git diff --staged`！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-033', module: 'Git', topic: 'add / commit', type: '代码阅读题', difficulty: '入门', studyDate: '12月17日',
    title: '预测 git commit -am 对新文件的漏提交现象',
    prompt: '在已有的 Git 仓库里执行以下操作：\n```bash\n# 修改已追踪文件 main.py\necho "# comment" >> main.py\n# 新建一个全新文件 tests/test_smoke.py\necho "def test_ok(): assert True" > tests/test_smoke.py\ngit commit -am "feat: update main and add smoke test"\ngit status -s\n```\n执行完后，`git status -s` 会输出什么？',
    opts: [
      '无任何输出（工作区完全干净）',
      '输出 `?? tests/test_smoke.py`——因为 `-a` 只自动暂存已被追踪的修改，新建的未追踪文件根本没有被提交进去！',
      '输出 `M  main.py`',
      '报错拒绝执行 commit'
    ],
    answer: 'B',
    explanation: '`git commit -a`（all）等价于只暂存“已处于 tracked 状态的文件的修改和删除”，完全跳过新建的 untracked 文件！新手经常用 `-am` 提交后才发现新建的整个新模块文件压根没进仓库，导致同事拉代码立刻 `ModuleNotFoundError`！',
    objective: '避免 git commit -am 漏掉新建文件的经典坑',
    scenario: '新建模块或新测试文件后确保显式 `git add` 并检查 `git status`。',
    interviewQuestion: '怎么在刚意识到 `tests/test_smoke.py` 漏提交时（还没 push），把它补塞进刚才那个 commit 里？（`git add tests/test_smoke.py && git commit --amend --no-edit`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-034', module: 'Git', topic: 'log', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月17日',
    title: '解读 git log --graph 输出判断分支分叉与提交父子关系',
    prompt: '观察下面 `git log --oneline --graph` 输出片段，哪一次提交是**合并提交（有两个父提交）**，以及最初的起始提交是哪个？\n```text\n*   e4d12a0 (HEAD -> main) Merge branch \'feat/csv\'\n|\\  \n| * b22c101 feat: add csv export\n* | 9a01f33 fix: validate negative stock\n|/  \n* 110aa90 init project\n```',
    opts: [
      '`b22c101` 是合并提交；`e4d12a0` 是初始提交',
      '`e4d12a0` 是合并提交（下面分出 `|\\` 两条父线分别指向 `9a01f33` 和 `b22c101`）；`110aa90` 是图底部的共同祖先起始提交',
      '`9a01f33` 是合并提交',
      '所有提交都只有一条单线历史'
    ],
    answer: 'B',
    explanation: '`git log` 默认按时间从新到旧**自上而下**显示：最上面的 `e4d12a0` 下面同时连出两条线（`|` 与 `\\`）汇向左右两侧分支，是典型的双父节点 Merge Commit；最下方 `110aa90` 是两条线重新交汇（`|/`）的共同分叉点（Merge Base）。',
    objective: '看懂终端 ASCII Git 提交图谱的时间方向、分叉点与合并提交',
    scenario: '排查某次功能合并前后各分支的真实拓扑结构。',
    interviewQuestion: '如果我在 `e4d12a0` 处想查看它相比主分支左线父提交 `9a01f33` 到底引入了什么改动，怎么用相对引用指代第一父提交？（`e4d12a0^1`）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-035', module: 'Git', topic: '.gitignore', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月18日',
    title: '追踪历史已追踪文件加入 .gitignore 后的实际表现',
    prompt: '阅读下面命令流程，最后一次 `git status -s` 会出现什么结果？\n```bash\necho "SECRET=123" > .env\ngit add .env && git commit -m "oops add env"\necho ".env" >> .gitignore\necho "SECRET=456" > .env\ngit status -s\n```',
    opts: [
      '只有 `?? .gitignore`（.env 被成功忽略）',
      '同时显示 ` M .env` 和 `?? .gitignore`——`.env` 因为已在历史提交中被追踪，写入 `.gitignore` 并未停止追踪它的改动！',
      '显示 `D  .env`',
      '没有任何输出'
    ],
    answer: 'B',
    explanation: '`.gitignore` 不会追溯解除已被纳管（tracked）文件的追踪。看到 ` M .env` 应立即执行 `git rm --cached .env` 再把 `.gitignore` 和解绑操作一并提交。',
    objective: '通过真实命令行步骤验证 .gitignore 对已追踪文件无效的机制',
    scenario: '实战演练清理不小心提交过的本地环境或缓存文件。',
    interviewQuestion: '如果 `.env` 里刚才存的是真实的生产数据库密码，仅仅 `git rm --cached .env` 够安全吗？为什么？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-036', module: 'Git', topic: 'Git 基础概念', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月18日',
    title: '识别 git diff --stat 摘要统计输出信息',
    prompt: '执行 `git diff --stat HEAD~1` 得到如下输出，以下解读准确的是？\n```text\n managers/product_manager.py | 14 ++++++++++----\n tests/test_product.py       | 22 ++++++++++++++++++++++\n 2 files changed, 32 insertions(+), 4 deletions(-)\n```',
    opts: [
      '`product_manager.py` 删了 14 行；`test_product.py` 删了 22 行',
      '共改动 2 个文件，合计新增 32 行、删除 4 行；其中 `product_manager.py` 共变更 14 行，`test_product.py` 纯新增了 22 行',
      '这两个文件发生了 36 处冲突',
      '这两个文件还没有被 git add'
    ],
    answer: 'B',
    explanation: '`--stat` 给出极其直观的变更体量概览（文件数、每文件变更行数及加减号比例条、总插入/删除行数），非常适合在审查 PR 或确认自己是否不小心改动了几千行无关文件时一眼体检！',
    objective: '用 git diff --stat 快速评估变更影响范围与体量',
    scenario: '合并代码或提交前快速确认没有意外牵连几十个无关文件。',
    interviewQuestion: '如果你在提交前运行 `git diff --stat` 发现突然显示 `384 files changed, 95000 insertions(+)`，通常说明你干了什么危险操作？（很可能忘了写 `.gitignore` 把 `.venv/` 或海量数据文件 `git add` 进去了！）',
    source: SOURCES.GIT_DOCS,
  },

  // === 编程题 (7) ===
  {
    id: 'GIT-037', module: 'Git', topic: 'init / status', type: '编程题', difficulty: '入门', studyDate: '12月16日',
    title: '实操编写规范初始化 Inventory_Manager_test 本地仓库命令脚本',
    prompt: '请编写一组连续可执行的 Git Bash / 终端初始化命令，完成以下任务：1）在 `Inventory_Manager_test` 目录初始化默认分支名为 `main` 的仓库；2）配置本地仓库级别（非全局）作者名为 `"Backend Learner"` 与邮箱 `"learner@example.com"`；3）编写一个包含 Python 常见忽略项（`__pycache__/`, `*.pyc`, `.venv/`, `.pytest_cache/`, `.env`）的 `.gitignore`；4）检查状态后完成首个初始提交 `"chore: initialize Inventory_Manager_test repo and gitignore"`。',
    answer: '见参考代码与验收标准',
    explanation: '使用 `git init -b main` 直接明确主分支名；先建好 `.gitignore` 再做首次 `git add`，避免在第一笔历史就误把虚拟环境或缓存文件扫进去。',
    objective: '掌握新建项目第一分钟的标准安全 Git 初始化流',
    scenario: '为本地 `Inventory_Manager_test` 或任意新 Python 后端项目建库。',
    referenceCode: `git init -b main
git config user.name "Backend Learner"
git config user.email "learner@example.com"

cat << 'EOF' > .gitignore
__pycache__/
*.py[cod]
.venv/
.pytest_cache/
.env
*.log
EOF

git status
git add .gitignore
git commit -m "chore: initialize Inventory_Manager_test repo and gitignore"
git log --oneline -n 1`,
    interviewQuestion: '为什么建议“先写 `.gitignore` 再执行第一次 `git add .`”，而不是先 `git add .` 提交一遍再补 `.gitignore`？',
    source: SOURCES.GITHUB_SKILLS,
    codingSpec: {
      inputReq: '在新建项目目录按顺序执行初始化、局部身份配置、生成 .gitignore、暂存并首提交',
      outputReq: '生成 main 分支单条干净初始 commit，工作区后续放入 .venv/ 与 __pycache__/ 均被自动忽略',
      constraints: '使用局部配置（不带 --global）演示特定项目身份覆盖；初始分支名明确为 main',
      example: 'git log --oneline -> <hash> (HEAD -> main) chore: initialize ...',
      testCases: [
        { input: '运行 git branch --show-current', expected: '输出 main' },
        { input: '新建 __pycache__/a.pyc 后运行 git status -s', expected: '不显示 a.pyc' }
      ],
      acceptanceCriteria: [
        '使用 git init -b main',
        '先建 .gitignore 再暂存提交',
        '正确覆盖常见 Python 缓存/虚拟环境/密钥文件'
      ],
      approach: '按“init -b main -> config -> 编写 .gitignore -> status 确认 -> add -> commit”顺序执行。'
    }
  },
  {
    id: 'GIT-038', module: 'Git', topic: 'add / commit', type: '编程题', difficulty: '基础应用', studyDate: '12月17日',
    title: '实操拆分混杂修改为两个内聚原子提交（Atomic Commits）',
    prompt: '假设工作区目前同时有两个完全不相干的已修改/新建文件：1）`utils/file_handler.py`（实现了安全原子保存 JSON）；2）`README.md`（补充了项目运行说明）。请写出终端命令流，不使用 `git add .` 一锅端，而是把它们精确拆分成两个职责单一的提交，并提交后用 `git log --stat -n 2` 验证每条提交各自只包含对应的一个文件。',
    answer: '见参考代码与验收标准',
    explanation: '只 `git add` 第一个逻辑单元相关文件 -> `git diff --staged` 确认 -> `git commit`；再 `git add` 第二个单元 -> `git commit`。原子提交极大方便日后 `git revert` 单独回滚或 Code Review。',
    objective: '实践“按逻辑主题精确分批暂存与提交”的职业习惯',
    scenario: '开发结束前发现同时改了核心代码和无关文档，分两笔干净提交。',
    referenceCode: `# 第一笔：仅提交核心存储功能改动
git add utils/file_handler.py
git diff --staged
git commit -m "feat(storage): implement atomic save_json using temp file replace"

# 第二笔：仅提交文档说明
git add README.md
git diff --staged
git commit -m "docs: add setup and pytest usage instructions to README"

# 验证两笔提交各自干净独立
git log --stat -n 2`,
    interviewQuestion: '把两个无关功能拆成两笔原子提交，万一明天产品经理说“先撤掉其中一个功能”，对另一个提交有什么好处？',
    source: SOURCES.GITHUB_SKILLS,
    codingSpec: {
      inputReq: '工作区存在两个无关文件的修改',
      outputReq: '产生 2 个独立 commit，每个 commit 只改动对应的单个文件',
      constraints: '禁止使用 git add . 一把梭；每次 commit 前用 git diff --staged 确认边界',
      example: 'git log --stat -n 2 分别显示 1 file changed',
      testCases: [
        { input: 'git show --name-only HEAD~1', expected: '仅列出 utils/file_handler.py' },
        { input: 'git show --name-only HEAD', expected: '仅列出 README.md' }
      ],
      acceptanceCriteria: [
        '明确指定文件路径 git add <file>',
        '遵循约定式提交信息格式',
        '使用 git log --stat 验证拆分结果'
      ],
      approach: '利用暂存区作为精确打包器，逐主题完成 add -> diff --staged -> commit 循环。'
    }
  },
  {
    id: 'GIT-039', module: 'Git', topic: '.gitignore', type: '编程题', difficulty: '基础应用', studyDate: '12月18日',
    title: '为 Inventory_Manager_test 编写精细化 .gitignore（忽略运行数据但保留样例）',
    prompt: '在 `Inventory_Manager_test` 中，希望 Git：**忽略**运行程序产生的所有 `data/*.json` 与日志 `logs/*.log`，但是**必须保留** `data/sample_products.json` 与 `data/sample_orders.json` 作为团队共享样例数据（且保证 `data/` 目录结构存在），同时忽略所有层级的 Python 缓存、虚拟环境和 `.env*`（但保留 `.env.example`）。请写出完整精确的 `.gitignore` 文件内容并写出验证某文件是否被忽略的诊断命令。',
    answer: '见参考代码与验收标准',
    explanation: '关键要点：用 `data/*.json` 而非直接写死整目录 `data/`，否则后续 `!data/sample_products.json` 无法生效！同时用 `git check-ignore -v <path>` 验证每一条规则的命中来源。',
    objective: '编写生产级“忽略运行数据/密钥 + 例外保留样例模板”的精确 .gitignore 并会用 check-ignore 排障',
    scenario: '配置既不脏工作区、又能让新人 clone 后一键复制 `.env.example` 与 `sample_*.json` 跑起来的仓库规则。',
    referenceCode: `# === .gitignore 内容 ===
__pycache__/
*.py[cod]
.venv/
.pytest_cache/
.coverage

# 忽略真实本地环境密钥，保留示例模板
.env
.env.*
!.env.example

# 忽略运行数据与日志，保留样例数据
data/*.json
!data/sample_products.json
!data/sample_orders.json
logs/*.log

# === 验证规则命中的终端诊断命令 ===
git check-ignore -v data/products.json data/sample_products.json .env .env.example`,
    interviewQuestion: '当你把一条忽略规则写进 `.gitignore` 却怀疑为什么某文件还是被忽略或没被忽略时，`git check-ignore -v <文件名>` 会输出什么宝贵线索？',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '编写支持例外保留的 .gitignore 并用 git check-ignore -v 验证',
      outputReq: 'data/products.json 与 .env 被忽略；data/sample_products.json 与 .env.example 不被忽略',
      constraints: '绝对不能把 data/ 整行忽略导致 !data/sample_*.json 失效',
      example: 'git check-ignore -v data/products.json -> .gitignore:11:data/*.json data/products.json',
      testCases: [
        { input: '检查 data/products.json', expected: '命中 data/*.json 被忽略' },
        { input: '检查 data/sample_products.json', expected: '命中 !data/sample_products.json 未被忽略' },
        { input: '检查 .env.local 与 .env.example', expected: '.env.local 被忽略，.env.example 未被忽略' }
      ],
      acceptanceCriteria: [
        '正确运用 * 匹配与 ! 取反顺序（例外写在忽略规则之后）',
        '覆盖 .env* 与 !.env.example 经典密钥模板模式',
        '知道使用 git check-ignore -v 排查规则生效行号'
      ],
      approach: '先用精确文件级模式屏蔽（data/*.json、.env.*），紧跟其后用 ! 列出需要白名单豁免的模板文件。'
    }
  },
  {
    id: 'GIT-040', module: 'Git', topic: '.gitignore', type: '编程题', difficulty: '基础应用', studyDate: '12月18日',
    title: '实操解除误提交的 __pycache__ 与 .env 追踪并验证本地文件无损',
    prompt: '假设在不知情的情况下，仓库最新提交里已经误纳入了 `__pycache__/main.cpython-312.pyc` 和包含本地测试配置的 `.env` 文件。请写出完整命令序列：1）先更新 `.gitignore` 添加 `__pycache__/` 和 `.env`；2）在不删除本地磁盘上的 `.env` 文件的前提下，把它们从 Git 版本控制中解除追踪；3）提交这次清理并确认 `git status` 干净且本地 `.env` 内容完好无损。',
    answer: '见参考代码与验收标准',
    explanation: '用 `git rm --cached`（目录需 `-r`）把历史已追踪文件移出 Index，配合更新后的 `.gitignore` 提交，即可安全保留本地 `.env` 并让它从此彻底脱离版本跟踪。',
    objective: '安全精准修复“先提交后才写 .gitignore”的真实常见事故',
    scenario: '清理刚接手或早期不规范创建的 Python 仓库里的冗余缓存和本地配置文件。',
    referenceCode: `# 1. 补充忽略规则
printf "__pycache__/\n*.py[cod]\n.env\n" >> .gitignore

# 2. 仅从 Git 暂存追踪索引移除，保留本地物理文件（目录加 -r，加 --ignore-unmatch 防不存在报错）
git rm --cached .env
git rm -r --cached --ignore-unmatch __pycache__/

# 3. 提交清理并检查
git add .gitignore
git commit -m "chore: untrack __pycache__ and .env via gitignore"
git status
ls -la .env`,
    interviewQuestion: '执行完这个操作之后，在**之前的历史提交里** `.env` 的旧版本还在不在？对于测试无关文件无所谓，但如果是真实线上密码该怎么办？',
    source: SOURCES.GIT_DOCS,
  codingSpec: {
      inputReq: '存在已提交追踪的 .env 和 __pycache__/',
      outputReq: '从当前与未来 Git 追踪移除，工作区本地 .env 文件丝毫不损且 git status 显示 clean',
      constraints: '必须使用 --cached，目录须带 -r',
      example: 'git ls-files .env 输出为空，同时 test -f .env 为真',
      testCases: [
        { input: '运行 git ls-files .env', expected: '无输出（不再被追踪）' },
        { input: '修改本地 .env 后运行 git status', expected: '依然显示 working tree clean' }
      ],
      acceptanceCriteria: [
        '使用 git rm --cached 保留本地文件',
        '目录使用 -r 参数递归解除追踪',
        '同时提交更新后的 .gitignore'
      ],
      approach: '先写规则防止再被重新追踪 -> git rm (-r) --cached 解绑 -> commit 完成收尾。'
    }
  },
  {
    id: 'GIT-041', module: 'Git', topic: 'add / commit', type: '编程题', difficulty: '基础应用', studyDate: '12月17日',
    title: '编写本地 Python pre-commit 检查脚本防止提交调试代码或坏测试',
    prompt: '用 Python 编写一个可直接作为 `.git/hooks/pre-commit`（或提交前一键运行）的检查脚本 `check_before_commit.py`：1）调用 `subprocess.check_output(["git", "diff", "--cached", "--name-only"], text=True)` 获取所有已暂存文件；2）检查已暂存的 `.py` 文件内容（通过 `git show :<file>` 读取**暂存区里的真正版本**，而不是工作区！）中是否包含残留的 `breakpoint(`；3）若发现则打印报错文件并返回退出码 `1` 阻止提交，否则返回 `0`。',
    answer: '见参考代码与验收标准',
    explanation: '精髓在于用 `git show :filepath` 读取“暂存区版本”而非硬盘工作区版本（防止工作区改了还没 add 误判！），并用清晰退出码与 Git Hook 协议对接。',
    objective: '结合 Python subprocess 与 Git 底层命令打造自动化提交质量守卫',
    scenario: '防止手滑把 `breakpoint()` 提交进仓库搞挂 CI 测试流水线。',
    referenceCode: `import subprocess
import sys

def get_staged_py_files() -> list[str]:
    out = subprocess.check_output(
        ["git", "diff", "--cached", "--name-only", "--diff-filter=ACMR"],
        text=True,
        encoding="utf-8",
    )
    return [line.strip() for line in out.splitlines() if line.strip().endswith(".py")]

def main() -> int:
    bad_files: list[str] = []
    for path in get_staged_py_files():
        # ":path" 语法直接读取暂存区 Index 中的快照内容
        content = subprocess.check_output(
            ["git", "show", f":{path}"],
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        if "breakpoint(" in content:
            bad_files.append(path)

    if bad_files:
        print("阻止提交：以下暂存 Python 文件包含残留 breakpoint():", ", ".join(bad_files))
        return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())`,
    interviewQuestion: '注意到命令里加了 `--diff-filter=ACMR` 参数——为什么要过滤掉 `D`（已删除的文件）？（因为已删除的文件在暂存区已经没有内容了，再去 `git show :path` 会报错！）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '读取当前 Git 暂存区变更 Python 文件内容',
      outputReq: '暂存快照含 breakpoint( 时打印提示并 sys.exit(1)；否则返回 0',
      constraints: '必须检查暂存区快照（git show :path）而非直接 open(path)；排除已删除文件',
      example: '暂存含 breakpoint() 的 test.py -> 退出码 1',
      testCases: [
        { input: '暂存区 clean_file.py 无断点（即使工作区后来加了断点未 add）', expected: '退出码 0' },
        { input: '暂存区 dirty_file.py 含 breakpoint()', expected: '退出码 1 且打印 dirty_file.py' }
      ],
      acceptanceCriteria: [
        '使用 --diff-filter=ACMR 避开已删除文件',
        '用 git show :path 检验真正待提交的暂存内容',
        '遵守 POSIX 0=成功 / 非0=阻断提交约定'
      ],
      approach: '调用 git diff --cached 获取增量文件列表，逐个通过 git show :file 读取 Index 快照检查关键字。'
    }
  },
  {
    id: 'GIT-042', module: 'Git', topic: 'log', type: '编程题', difficulty: '基础应用', studyDate: '12月17日',
    title: '编写高效 Git 历史考古命令组合定位某函数与特定文件演化',
    prompt: '请写出三条精准的 `git log` / `git show` / `git blame` 命令解决工程中真实遇到的问题：1）查找是哪次提交在代码中新增或删除了字符串 `"InsufficientStockError"` 并显示那次提交的具体 diff；2）只查看 `managers/product_manager.py` 最近 5 次修改且兼容文件曾被重命名的历史记录；3）定位 `utils/file_handler.py` 第 15~30 行当前代码分别是谁在哪一次提交改写的。',
    answer: '见参考代码与验收标准',
    explanation: '`git log -S ... -p`（代码搜寻 + 展示 diff）、`git log --follow -n 5`（跨重命名追踪）与 `git blame -L 15,30`（逐行追溯责任提交）是定位历史因果的三把瑞士军刀。',
    objective: '掌握高阶历史追踪工具快速回答“这行奇怪代码当年为什么要这么写”',
    scenario: '接手老代码或排查自己两周前什么时候删改了某个边界判断。',
    referenceCode: `# 1. 检索增删了指定符号的提交及具体改动
git log -S "InsufficientStockError" -p

# 2. 追踪单文件（含曾经重命名/移动目录）最近 5 条提交
git log --follow --oneline -n 5 -- managers/product_manager.py

# 3. 逐行查看第 15 到 30 行的最后修改提交与作者
git blame -L 15,30 utils/file_handler.py`,
    interviewQuestion: '有时候用 `git blame` 查某一行，发现最近一次提交只是集体格式化缩进（比如运行了 Black/Ruff），怎么在 `git blame` 里跳过或继续追查真正逻辑作者？（`--ignore-rev` 或从上一个 commit 继续 blame）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '提供 3 个明确历史追溯场景',
      outputReq: '准确写出 -S -p、--follow -n 5、blame -L 15,30 命令',
      constraints: '使用标准原生 git 子命令与参数',
      example: 'git log --follow --oneline -n 5 -- managers/product_manager.py',
      testCases: [
        { input: '文件曾经从 old.py 改名为 managers/product_manager.py', expected: '--follow 依然能追溯到改名前的提交' },
        { input: '只想看 15~30 行 blame', expected: '-L 15,30 精确限定行范围' }
      ],
      acceptanceCriteria: [
        '正确使用 -S 与 -p',
        '正确使用 --follow 穿透重命名',
        '正确使用 -L 限定 blame 行区间'
      ],
      approach: '分别对应 Git 原生的 Pickaxe 搜索 (-S)、路径跟随 (--follow) 与行级标注 (blame -L)。'
    }
  },
  {
    id: 'GIT-043', module: 'Git', topic: 'diff', type: '编程题', difficulty: '基础应用', studyDate: '12月18日',
    title: '导出提交前完整代码审查补丁并按提交范围对比变更',
    prompt: '在没有图形界面工具的终端环境下，请写出命令行操作：1）分别对比两次指定提交 `a1b2c3d` 和 `e4f5a6b` 之间仅仅发生了改动的**文件清单与增减行数统计**（不打印冗长代码细节）；2）将工作区和暂存区当前所有未提交修改生成一份标准 `.patch` 补丁文件备份（或发给同事参考），且验证空白符号仅改缩进时忽略纯空格噪音对比的命令参数。',
    answer: '见参考代码与验收标准',
    explanation: '`git diff --stat A B` 统计文件摘要；`git diff HEAD > backup.patch` 导出完整工作区+暂存区差异补丁；`-w`（`--ignore-all-space`）在审查缩进重排代码时极其好用！',
    objective: '灵活运用 diff 参数对比任意两点、过滤空格噪音并导出补丁备份',
    scenario: '在大重构缩进或准备重做分支前给当前未提交修改留一份纯文本 `.patch` 保险。',
    referenceCode: `# 1. 仅查看两个提交之间的文件修改清单和行数统计
git diff --stat a1b2c3d e4f5a6b

# 2. 将当前未提交改动（含工作区和暂存区）导出为补丁文件
git diff HEAD > pending_changes.patch

# 3. 审查逻辑变动时忽略纯空格/缩进调整噪音
git diff -w HEAD`,
    interviewQuestion: '收到别人发来的一个 `.patch` 文件后，在 Git 仓库里用哪个命令可以把它应用到工作区？（`git apply pending_changes.patch`）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '范围提交对比、补丁导出与空白过滤需求',
      outputReq: '给出完整准确的 git diff --stat、> *.patch 与 -w 命令',
      constraints: '备份当前未提交修改必须包含已暂存和未暂存两部分（用 HEAD 而非仅工作区）',
      example: 'git diff HEAD > pending_changes.patch',
      testCases: [
        { input: '有已 add 修改也有未 add 修改', expected: 'git diff HEAD 两者都能捕获写入 patch' },
        { input: '仅改了 4 空格缩进位置', expected: 'git diff -w 过滤掉无关缩进高亮' }
      ],
      acceptanceCriteria: [
        '使用 --stat 输出统计摘要',
        '使用 HEAD 覆盖工作区+暂存区全部未提交改动',
        '知道使用 -w 忽略纯空白变更干扰'
      ],
      approach: '组合 diff 的统计参数 (--stat)、基准目标 (HEAD) 和空白过滤 (-w)。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'GIT-044', module: 'Git', topic: '.gitignore', type: '场景分析题', difficulty: '入门', studyDate: '12月18日',
    title: '场景分析：为什么刚创建仓库时 git status 显示了上千个文件，把硬盘虚拟环境都扫进来了？',
    prompt: '某新手刚在项目文件夹下建好 Python 虚拟环境 `.venv/`（里面装了 `pytest`、`requests` 等 3000 多个库文件），然后才执行 `git init` 和 `git add .`。结果提交慢得像蜗牛，推上 GitHub 后仓库体积暴涨 80MB！请分析犯了什么错、如何正确预防与补救。',
    answer: '核心错误是在没有配置 `.gitignore` 忽略 `.venv/` 的情况下直接执行了 `git add .`，把第三方依赖包二进制全量塞进了 Git 版本库。',
    explanation: '预防与规范：1）新建项目第一件事就是生成包含 `.venv/`、`__pycache__/`、`.pytest_cache/`、`.env` 的 `.gitignore`；2）第三方库永远通过轻量级文本清单 `requirements.txt`（或 `pyproject.toml` + 锁文件）记录版本号，他人拉取后在本机重建 `.venv`；3）补救：执行 `git rm -r --cached .venv`，更新 `.gitignore` 并提交（如果只是本地刚提交的一笔且还没 push，最好直接 `git reset --soft HEAD~1` 重做初始提交，彻底不留 80MB 垃圾在历史对象里！）。',
    objective: '牢记“先 .gitignore 后 git add”以及依赖清单替代虚拟环境入库原则',
    scenario: 'Windows 本地初始化 Python + pytest + requests 项目时的典型避坑场景。',
    interviewQuestion: '把 `.venv/` 提交进 Git 仓库除了仓库体积巨大之外，为什么在团队跨平台协作上也根本用不了？（Windows `.venv` 里的 `.exe` 和路径脚本在 Linux/Mac 上完全无法运行！）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-045', module: 'Git', topic: 'add / commit', type: '场景分析题', difficulty: '基础应用', studyDate: '12月17日',
    title: '场景分析：连续 20 个 "fix" / "update" / "111" 提交对求职简历 GitHub 仓库的伤害',
    prompt: '面试官在面试前点开了候选人简历上的 GitHub 仓库链接，结果 `Commits` 页面满屏都是 `"update"`、`"test"`、`"改bug"`、`"final"`、`"final2"`，而且每次一个提交改十几个毫无关联的文件。请分析这在面试官眼中会暴露什么问题，以及日常刷项目时该怎么做出漂亮的提交历史。',
    answer: '零散无意义的提交说明缺乏模块边界思考、无提交前自检意识，也会让面试官怀疑代码是否是自己一步步结构化思考写出来的。',
    explanation: '改进方法：1）按功能模块规划小而完整的开发里程碑（如先实现文件原子工具并测试提交 -> 再写商品模型并提交 -> 再实现扣库存和异常测试并提交）；2）提交前必做 `git status` + `git diff --staged` + `pytest`；3）采用清晰一致的前缀风格（`feat:`, `fix:`, `test:`, `refactor:`, `docs:`）；4）本地刚提交顺手发现遗漏可立即 `git commit --amend` 保持记录干练。',
    objective: '站在面试官审阅 GitHub 仓库的角度提升提交记录专业度',
    scenario: '打造高质量 `Inventory_Manager_test` 公开作品集仓库。',
    interviewQuestion: '如果一个功能在自己本地特性分支开发时确实碎提交了很多次 `"wip"`、`"try"`，在最终合并进 `main` 分支前可以用什么操作整理成一条或几条干净的提交？（`git merge --squash` 或交互式变基 `git rebase -i`）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-046', module: 'Git', topic: 'init / status', type: '场景分析题', difficulty: '基础应用', studyDate: '12月16日',
    title: '场景分析：在桌面或用户根目录误执行了 git init 导致整个电脑变成一个巨型仓库！',
    prompt: '在 Windows 打开命令行时默认路径经常在 `C:\\Users\\YourName`（或桌面 `Desktop`）。某同学忘了先 `cd Inventory_Manager_test` 就直接敲了 `git init`，顿时 VS Code 源代码管理面板显示有“50,000+ 待更改文件”，桌面所有文件旁边全冒出了 `U` 标记！该如何冷静安全地撤销这次误初始化（千万别乱按“放弃更改”）？',
    answer: '千万不要点击 VS Code 的“全部放弃更改”（那可能会删除未追踪的桌面个人文件！），正确做法是确认位置后直接删除那个误建在用户根目录下的 `.git` 隐藏文件夹即可！',
    explanation: '急救步骤：1）运行 `git rev-parse --show-toplevel` 确认当前 `.git` 到底建在哪个父目录（如确实在 `C:\\Users\\YourName` 而不是项目内）；2）关闭 VS Code 占用后，安全删除 `C:\\Users\\YourName\\.git` 目录（仅删除版本库元数据，不会触碰桌面任何个人文件！）；3）重新 `cd` 进入真正的 `Inventory_Manager_test` 文件夹再执行 `git init -b main`。',
    objective: '掌握在错误父目录误 init 的零损伤急救法，严禁乱点 Discard All 毁掉个人文件',
    scenario: 'Windows 新手几乎必遇一次的“一万个待提交更改”惊魂事件。',
    interviewQuestion: '为什么很多新手看到几万个未追踪文件，慌乱之中在 IDE 里点击“Discard All Changes（全部放弃更改）”会酿成桌面文件全被清空的惨剧？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-047', module: 'Git', topic: 'diff', type: '场景分析题', difficulty: '基础应用', studyDate: '12月17日',
    title: '场景分析：提交代码后发现一个低级语法错误或忘记删除测试硬编码怎么快速收口',
    prompt: '你在本地分支写完 `OrderManager` 并刚敲完 `git commit -m "feat: add order checkout"`，两分钟后跑了一下主程序发现 `order_manager.py` 第 40 行把测试路径硬编码写成了 `tmp_test.json`，而且你还没 `git push`。这时候应该怎么处理？',
    answer: '直接修改好第 40 行、跑完 `pytest` 验证通过 -> `git add managers/order_manager.py` -> 执行 `git commit --amend --no-edit` 原地修正刚那次本地提交即可。',
    explanation: '与“再补一条 `fix typo` 新提交”相比，`--amend` 修正未推送的最近一次本地提交能维持“每一个历史提交都是可运行且干净的”高质量状态；如果已经 push 到个人私有开发分支或协作分支，则分情况讨论（私有分支谨慎 `--force-with-lease`，多人共用分支绝不 amend 而应新增 fix 提交或 `revert`）。',
    objective: '分清本地未推送提交（可随时 amend 优化）与已推送共享提交的处置界限',
    scenario: '本地快速发现提交疏漏后的优雅原地补救。',
    interviewQuestion: '如果这次遗漏在两个提交之前（`HEAD~2`）而不是刚刚那一个（`HEAD`），`--amend` 还能直接改到它吗？如果不能，应该用什么更合适的处理方式？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-048', module: 'Git', topic: 'Git 基础概念', type: '场景分析题', difficulty: '基础应用', studyDate: '12月18日',
    title: '场景分析：不要把项目压缩包（Inventory_v1.zip、Inventory_final_bak.zip）或超大二进制数据提交进 Git',
    prompt: '有些从传统备份习惯转过来的开发者，一边用 Git，一边还在仓库目录里存着 `backup_20261216.zip`、`demo_video.mp4`、`test_db_500MB.sqlite`。请分析大二进制文件放进 Git 对后续克隆、拉取与仓库体积的长期危害与正确替代方案。',
    answer: 'Git 对文本代码按差异压缩极其高效，但对已经压缩过的二进制文件（zip/video/大数据库）无法有效增量压缩，且一旦提交便永久留在 `.git` 历史对象库中——哪怕后续 commit 删掉了，每个新克隆仓库的人依然要下载那几百 MB 历史！',
    explanation: '正确工程习惯：1）既然使用了 Git，分支和 Tag（`git tag v0.1.0`）本身就替代了 `v1.zip`、`final_bak.zip` 的备份需求；2）视频、大数据集、压缩包一律通过 `.gitignore` 排除，需要分发构建产物时放进 GitHub Releases 或专门的对象存储 / Git LFS；3）测试集只保留精简轻量的脱敏文本小样例（几 KB 以内）。',
    objective: '理解 Git 永久历史特性及文本源码 vs 大二进制资产分离原则',
    scenario: '维护轻快可秒级克隆的 Git 后端代码仓库。',
    interviewQuestion: '想在某个阶段验收里程碑（如完成 Python 第一阶段所有测试）打一个永久版本标记，Git 提供了什么原生命令？（`git tag -a v1.0 -m "..."`）',
    source: SOURCES.GITHUB_SKILLS,
  },

  // === 面试口述题 (2) ===
  {
    id: 'GIT-049', module: 'Git', topic: 'Git 基础概念', type: '面试口述题', difficulty: '面试实战', studyDate: '12月18日',
    title: '面试口述：请清晰解释 Git 的工作区、暂存区和本地仓库，以及 git diff 怎么查看三者间的差异？',
    prompt: '面试官提问：“请讲一下 Git 里的工作区、暂存区和版本库分别是什么，一个文件修改后是如何流转提交的，平时你怎么用 `git diff` 确认自己改了什么？”',
    answer: '工作区是肉眼可见正在编辑的目录；暂存区（Index）是 `.git/index` 里的待提交缓冲清单；本地版本库是 `.git` 中永久保存的提交历史。流转路径为 `git add` 入暂存、`git commit` 入仓库；对比用 `git diff`（工作区 vs 暂存区）、`git diff --staged`（暂存区 vs HEAD）与 `git diff HEAD`（工作区 vs HEAD）。',
    explanation: '结合实际分批提交场景讲出“暂存区为什么存在”的工程意义，会比纯背名词印象分高得多。',
    objective: '口齿清晰地用工程实例阐述 Git 三区模型及对应的 diff / status 验证手段',
    scenario: '初级后端/开发岗位 Git 高频基础面试题。',
    interviewQuestion: '追问：如果我不小心把工作区改坏了还没 `git add`，或者已经 `git add` 进暂存区想撤出来，分别怎么恢复？',
    source: SOURCES.GIT_DOCS,
    interviewRubric: {
      structure: ['1. 三个区域的核心职责定义', '2. 为什么需要中间多一个暂存区（工程价值）', '3. 对应查看状态与差异的高频命令（status / diff / diff --staged / diff HEAD）'],
      keyPoints: [
        '工作区（Working Directory）：本地硬盘直接编辑看到的文件目录',
        '暂存区（Staging Area / Index）：介于工作区与正式历史之间的草稿箱/打包台，记录下一次 commit 要拍进去的文件快照',
        '本地版本库（Repository）：`.git` 目录里不可变的 commit 快照链',
        '暂存区的价值：允许一次改了多个文件甚至同一个文件的多个地方后，精挑细选拆分出内聚的原子提交（例如 `git add -p`），把无关调试代码留在工作区不污染历史',
        '三大 diff 边界：`git diff` 看工作区与暂存区差异；`git diff --staged` 看已暂存准备提交的内容与 HEAD 的差异；`git diff HEAD` 看当前工作区相对最新提交的总改动'
      ],
      commonMistakes: [
        '把暂存区和本地仓库混为一谈，说不清为什么还要先 `add` 再 `commit`',
        '记混 `git diff` 和 `git diff --staged` 的对比对象'
      ],
      sampleAnswer: 'Git 本地核心有三个区域：最外层是我们直接写代码的文件目录叫工作区；最里层是 `.git` 目录里永久保存所有提交历史的本地版本库；中间还有一层非常有用的缓冲地带叫暂存区（Staging Area）。平时代码流转就是工作区改完先用 `git add` 放进暂存区，确认无误再 `git commit` 拍成快照写入版本库。之所以多设计一个暂存区，是为了让我们能做“原子提交”——哪怕我在本地同时改了核心业务、文档还有两行临时调试代码，我也可以只挑选业务改动（甚至用 `git add -p` 按代码块）放进暂存区先提交，把无关内容留在工作区。配合核对差异时，我习惯记三条命令：不加参数的 `git diff` 看“工作区还有哪些没 add 的改动”；`git diff --staged` 看“已经 add 进暂存区、马上要 commit 进去的内容”（这是提交前必看）；`git diff HEAD` 则是直接看工作区相对最新提交的总改动。'
    }
  },
  {
    id: 'GIT-050', module: 'Git', topic: '.gitignore', type: '面试口述题', difficulty: '面试实战', studyDate: '12月18日',
    title: '面试口述：发现不小心把 .env 密钥文件或虚拟环境提交进 Git 了怎么办？怎么配置 .gitignore 才不生效不了？',
    prompt: '面试官提问：“你们项目里的 `.gitignore` 一般屏蔽什么？如果有人之前忘了写 `.gitignore`，已经把 `.env` 或 `__pycache__` 提交进了 Git，后来再补进 `.gitignore` 为什么不起作用，该如何处理？”',
    answer: '`.gitignore` 只拦截未追踪（untracked）的新文件，无法自动解除已被纳入版本跟踪的文件。需用 `git rm --cached`（或 `-r --cached`）把文件从 Git 索引移除同时保留本地文件再提交；若是真生产密钥已推送到远程，还必须立即轮换吊销密钥并用专门工具清理历史。',
    explanation: '重点区分“普通缓存文件解除追踪”和“真实生产密钥泄露必须先吊销轮换再清洗历史”的安全分级意识！',
    objective: '同时考查 Git 追踪机制理解与安全工程意识',
    scenario: '高频实操排错与研发规范面试题。',
    interviewQuestion: '追问：在仓库里只放 `.env.example` 而忽略 `.env`，新同事刚把仓库 clone 下来怎么知道系统需要哪些环境变量？',
    source: SOURCES.GITHUB_SKILLS,
    interviewRubric: {
      structure: ['1. Python 后端项目 .gitignore 标准清单（缓存/环境/密钥）', '2. 补写 .gitignore 不生效的底层原因（已追踪文件不受 ignore 约束）', '3. 安全解绑实操步骤（git rm --cached 保留本地原件）', '4. 安全升级提醒：真密钥泄露必须轮换 + 清理历史'],
      keyPoints: [
        '标准忽略项：`__pycache__/`、`*.py[cod]`、`.venv/`、`.pytest_cache/`、本地运行生成数据文件以及 `.env*`（同时用 `!.env.example` 保留脱敏模板）',
        '原因：`.gitignore` 只负责阻止尚未被 Git 追踪的新文件被加入；一旦某文件曾被 `commit` 进索引，Git 就会持续跟踪它后续改动',
        '解绑命令：先写进 `.gitignore`，再运行 `git rm --cached <文件>`（目录加 `-r`）只从暂存索引删除而保留本地硬盘文件，再 `commit`',
        '安全红线：如果是带有真实数据库密码或 API Key 的 `.env` 并且已经推送过远程，仅 `git rm --cached` 只是当前最新版本没了，密钥依然躺在历史 commit 里！必须第一时间去平台作废/轮换密钥，必要时使用 `git filter-repo` 清洗历史'
      ],
      commonMistakes: [
        '直接教人跑 `git rm .env`（忘加 `--cached` 会把本地硬盘里的 `.env` 也一起删光！）',
        '以为 commit 删掉文件后，以前提交里的密码别人就看不到了'
      ],
      sampleAnswer: '在 Python 后端项目里，`.gitignore` 我必加三类东西：一是运行编译缓存和工具产物，如 `__pycache__/`、`*.py[cod]`、`.pytest_cache/`；二是本地依赖环境 `.venv/`（改用 `requirements.txt` 同步依赖）；三是本地敏感配置 `.env*`，同时配合 `!.env.example` 留一个无密钥的示例模板方便协作者参考。如果之前忘了忽略、已经把某个文件提交进版本库了，后来直接补 `.gitignore` 是不会生效的——因为 `.gitignore` 只拦截从未追踪过的新文件，已经在 Git 索引里追踪的文件它管不到。正确做法是先补好 `.gitignore`，然后执行 `git rm --cached 文件名`（目录就加 `-r`），注意一定要带 `--cached`，这样只会解除 Git 对它的追踪而安全保留我们硬盘上的原文件，接着提交这次变动就行。不过如果是含真实线上密码的 `.env` 且已经 push 到远程过，那绝对不能只满足于最新提交删掉，因为旧 commit 里一样能翻到，必须马上作废轮换旧密钥，必要时再清理历史记录。'
    }
  }
]);
