import { buildBatch, SOURCES } from './schema';

export const git02 = buildBatch([
  // === 单选题 (13) ===
  {
    id: 'GIT-051', module: 'Git', topic: '分支', type: '单选题', difficulty: '入门', studyDate: '12月19日',
    title: 'Git 分支（Branch）在底层的轻量本质',
    prompt: '在 `Inventory_Manager_test` 仓库运行 `git switch -c feat/order-export` 创建并切换到一个新分支时，Git 底层实际干了什么？',
    opts: [
      '把整个项目目录和所有历史提交在硬盘上完整物理拷贝一份到新文件夹',
      '仅仅在 `.git/refs/heads/` 下新建一个仅 40 字节左右的可移动指针文件指向当前 commit，并把 HEAD 指向它',
      '立刻上传到 GitHub 创建远程仓库',
      '暂停主分支的所有文件读写权限'
    ],
    answer: 'B',
    explanation: 'Git 分支只是一个指向某次 commit 对象的轻量级可变指针文件！因此创建、切换、删除分支在毫秒级完成，几乎零磁盘开销，鼓励为每个小功能开独立分支隔离开发。',
    objective: '从指针视角透彻理解为什么 Git 分支创建切换如此廉价高效',
    scenario: '养成每开发一个独立功能（如 CSV 导出、订单退款）先拉新分支的习惯。',
    interviewQuestion: '为什么 Git 官方强烈推荐用 `git switch` / `git restore` 替代早期身兼多职的老命令 `git checkout`？',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-052', module: 'Git', topic: '分支', type: '单选题', difficulty: '入门', studyDate: '12月19日',
    title: 'git switch -c 与 git branch 创建切换分支命令',
    prompt: '当前正处于干净的 `main` 分支，想基于当前提交新建一个名为 `feat/pytest-orders` 的分支并**立即切换过去**，现代 Git（2.23+）最语义清晰的单条命令是？',
    opts: [
      'git branch feat/pytest-orders',
      'git switch -c feat/pytest-orders',
      'git merge -b feat/pytest-orders',
      'git init feat/pytest-orders'
    ],
    answer: 'B',
    explanation: '`git switch -c <branch>`（等同旧版 `git checkout -b <branch>`）一步完成创建并切换；而 `git branch <branch>` 仅创建指针但仍停留在原分支 `main`。',
    objective: '熟练使用现代语义化分支切换命令 git switch',
    scenario: '在开发订单管理测试套件前创建独立特性分支。',
    interviewQuestion: '如果新分支已经创建好了，怎么用最快的一条短命令切回上一次所在的分支？（`git switch -`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-053', module: 'Git', topic: '分支', type: '单选题', difficulty: '基础应用', studyDate: '12月19日',
    title: '安全删除分支（git branch -d）与强制删除（-D）的区别',
    prompt: '特性分支 `feat/csv` 已经顺利合并进 `main` 分支，准备清理本地多余分支。如果某个分支其实**尚未合并**且包含独有提交，运行 `git branch -d` 和 `git branch -D` 分别会有什么表现？',
    opts: [
      '两者都会静默直接删除',
      '`-d` 会安全拒绝删除并报错警告未合并，防止误丢提交；`-D`（大写）则会强制删除该分支指针',
      '`-D` 只删除远程分支',
      '`-d` 会同时删除代码文件'
    ],
    answer: 'B',
    explanation: '`-d`（`--delete`）内置安全护栏：若目标分支有尚未合入当前上游分支的提交，会拒绝删除；只有确定要废弃该实验分支时才显式使用 `-D`。',
    objective: '善用 -d 安全清理已合并分支，慎用 -D 防误删未合并工作',
    scenario: 'PR 合入 `main` 后定期清理本地已合并特性分支。',
    interviewQuestion: '如果不小心用 `git branch -D feat/x` 删掉了一个还没合并的分支，刚才那些提交真的彻底灰飞烟灭了吗？怎么抢救回来？（通过 `git reflog` 找回 commit hash 再建分支！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-054', module: 'Git', topic: 'merge', type: '单选题', difficulty: '基础应用', studyDate: '12月19日',
    title: 'Fast-Forward（快进合并）触发条件与历史形状',
    prompt: '从 `main` 切出 `feat/a` 分支并提交了 2 个新 commit，期间 **`main` 分支没有任何人动过（没有新提交）**。切回 `main` 后执行默认 `git merge feat/a`，会发生什么？',
    opts: [
      '一定会创建一个新的双父节点 Merge Commit',
      '触发 Fast-Forward（快进合并）：Git 只需把 `main` 指针直接向前移动到 `feat/a` 最新提交，历史呈一条笔直单线',
      '一定会产生合并冲突',
      '会把 `feat/a` 分支自动重命名成 `main`'
    ],
    answer: 'B',
    explanation: '当目标分支（`main`）是待合入分支（`feat/a`）的直接祖先时，不存在分叉，Git 默认执行 Fast-Forward 快进指针前移，无需多余合并节点。若团队希望刻意保留曾存在过特性分支的聚合气泡，可加 `--no-ff` 参数。',
    objective: '理解 Fast-Forward 与三方合并（Three-way Merge）的触发条件及图谱差异',
    scenario: '在单人开发或线性主干协作时看懂为什么 `git merge` 有时没生成 Merge Commit。',
    interviewQuestion: '为什么有些团队规范要求合并特性分支时特意加上 `git merge --no-ff feat/a`？它对日后整体回滚一个完整功能有什么帮助？',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-055', module: 'Git', topic: 'merge', type: '单选题', difficulty: '基础应用', studyDate: '12月19日',
    title: '三方合并（Three-way Merge）依赖的三个核心快照',
    prompt: '当 `main` 和 `feat/search` 从共同祖先提交各自向前走了不同的新提交后，执行 `git merge feat/search`，Git 计算合并结果与冲突时依据的是哪三个提交的快照？',
    opts: [
      '两个分支各自最初创建仓库的根提交和最新提交',
      '两个分支各自的最新顶端提交（`main` 和 `feat/search`）以及它们的**最近共同祖先提交（Merge Base）**',
      '只看两个分支的最新提交直接文本对比，不关心共同祖先',
      '只看最近一次 stash 记录'
    ],
    answer: 'B',
    explanation: '三方合并非常聪明！假设 `Merge Base` 中某行是 A：`main` 没改还是 A，`feat` 改成了 B -> Git 知道 `feat` 刻意改了而 `main` 没碰，于是自动采纳 B 无冲突！只有当**两边都把 A 改成了互不相同的 C 和 D**（或一边改另一边删）时才产生真正冲突。',
    objective: '理解三方合并依赖 Merge Base 自动消解单边修改的核心原理',
    scenario: '理解为什么两边改同一个文件的不同函数不会冲突，甚至改同一行如果只有一边动过也能自动合并。',
    interviewQuestion: '怎么用一条 Git 命令直接查出两个分支 `main` 和 `feat/x` 的最近共同祖先（Merge Base）是哪个提交？（`git merge-base main feat/x`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-056', module: 'Git', topic: '冲突解决', type: '单选题', difficulty: '基础应用', studyDate: '12月20日',
    title: '看懂 Git 合并冲突标记（<<<<<<< / ======= / >>>>>>>）',
    prompt: '合并时 `managers/product_manager.py` 发生冲突，打开文件看到如下内容（当前你在 `main` 分支，正把 `feat/price` 合并进来）。哪一段代表 **`feat/price` 分支上的改动版本**？\n```python\n<<<<<<< HEAD\nMIN_PRICE = 0.01\n=======\nMIN_PRICE = 1.00\n>>>>>>> feat/price\n```',
    opts: [
      '`MIN_PRICE = 0.01`（上半部分 HEAD 到 =======）',
      '`MIN_PRICE = 1.00`（下半部分 ======= 到 >>>>>>> feat/price）',
      '两段都来自同一个分支',
      '上面是共同祖先，下面是远程分支'
    ],
    answer: 'B',
    explanation: '`<<<<<<< HEAD` 到 `=======` 之间是**当前所在分支（HEAD，即 main）**的内容；`=======` 到 `>>>>>>> feat/price` 之间是**正准备合入进来的分支**内容。手工决定最终保留哪段（或融合重写），务必删净所有 `<<<<<<<`、`=======`、`>>>>>>>` 标记行！',
    objective: '准确识别冲突块上下两段来源并彻底清理冲突标记',
    scenario: '手工编辑解决 `product_manager.py` 同行价格常量冲突。',
    interviewQuestion: '注意：在 **`git rebase main`** 过程中发生冲突时，里面的 `HEAD` 和下半截分支标记含义与 `git merge` 是反过来的还是相同的？（非常易混：`rebase` 会先切到目标 `main` 上重放你的提交，所以 `HEAD` 反而是 `main` 基准，下半截才是你正在重放的当前提交！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-057', module: 'Git', topic: '冲突解决', type: '单选题', difficulty: '入门', studyDate: '12月20日',
    title: '手工修完冲突文件后完成合并的必要步骤',
    prompt: '在编辑器把冲突文件里的冲突代码修改正确、删掉全部 `<<<<<<< / ======= / >>>>>>>` 标记并跑通 `pytest` 后，接下来在终端必须执行哪两步才能真正结束此次合并？',
    opts: [
      '直接再次运行 `git merge`',
      '`git add <已解决冲突的文件>` 标记冲突已解决，再执行 `git commit`（不带 -m 也可保留自动生成的 Merge 提交信息）',
      '`git switch main` 直接切走',
      '`git reset --hard`'
    ],
    answer: 'B',
    explanation: '解决完冲突只是改了工作区文件，必须通过 `git add` 告诉 Git“这个文件的冲突我处理妥当了”，随后运行 `git commit` 生成合并提交才算完成（如果是 `rebase` 过程中冲突，修完 `git add` 后则是运行 `git rebase --continue`！）。',
    objective: '掌握 merge 冲突解决收尾（add + commit）与 rebase 收尾（add + rebase --continue）',
    scenario: '修完冲突后发现 Git 提示 `You have unmerged paths` 时正确推进结束合并。',
    interviewQuestion: '如果不小心在编辑解决冲突时改乱了一团糟、想直接放弃这次合并回到合并前状态，用哪条命令一键退回？（`git merge --abort` / `git rebase --abort`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-058', module: 'Git', topic: 'rebase', type: '单选题', difficulty: '进阶应用', studyDate: '12月20日',
    title: 'git rebase 的核心原理与线性历史优势',
    prompt: '在个人功能分支 `feat/log` 上工作期间，同事往 `main` 合入了好几个新提交。你在 `feat/log` 分支执行 `git rebase main` 后，底层实际发生了什么？',
    opts: [
      '把 `main` 的改动复制成一个 Merge Commit 合到 `feat/log` 里',
      '把 `feat/log` 相对于共同祖先的自有提交临时摘下来，把基底指针快进挪到最新的 `main` 顶端，然后把你的提交**按顺序逐个重新应用（生成全新 commit hash）**上去，形成一条干净的直线历史',
      '删除 `main` 上的提交只保留 `feat/log`',
      '把两个分支强行合并成一条未提交的工作区改动'
    ],
    answer: 'B',
    explanation: 'Rebase（变基）把“你曾经基于旧 `main` 做的改动”改写成“直接基于最新 `main` 做的改动”，消灭交错分叉网状图，使提交历史呈优雅可读的线性结构。代价是你的每个重放提交都获得了全新的 SHA-1 hash（重写了局部历史）。',
    objective: '深刻理解 git rebase“摘下重放 + 重建新 hash + 线性化历史”本质',
    scenario: '提 Pull Request 前把自己的本地功能分支同步到最新 `main` 基线并消除冗余 Merge 节点。',
    interviewQuestion: '为什么 `git rebase` 绝对禁止用来变基“**已经推送到多人共享主干（如 `main` / 团队共用分支）**”的历史提交？（变基的黄金法则）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-059', module: 'Git', topic: '分支', type: '单选题', difficulty: '基础应用', studyDate: '12月19日',
    title: '使用 git stash 临时储藏半成品工作区以紧急切换分支',
    prompt: '你正在 `feat/csv` 上改了 3 个文件写到一半（代码还跑不通，暂时不想 commit），此时突然通知主分支线上有一个严重 Bug 必须立刻切回 `main` 拉热修分支解决。最稳妥不污染提交历史的临时寄存命令是？',
    opts: [
      '先硬删所有没写完的代码',
      '`git stash push -m "wip: csv parser"` 将工作区和暂存区半成品暂存压栈恢复工作区干净 -> 切走修 bug -> 回来后 `git stash pop` 恢复现场',
      '执行 `git reset --hard`',
      '在当前脏工作区硬 `git switch -f main` 强制覆盖丢掉修改'
    ],
    answer: 'B',
    explanation: '`git stash` 把未提交的工作区与暂存区改动保存在一个本地栈里并清空工作区，让你可以立刻干净地切去 `main` 修 Bug；修完切回 `feat/csv` 后 `git stash pop` 还原（也可 `apply` 保留栈记录，注意未追踪新文件需加 `-u` 即 `git stash -u` 才会一并储藏！）。',
    objective: '熟练使用 git stash / pop / list 处理紧急切分支上下文切换',
    scenario: '开发中途被打断紧急排查 `Inventory_Manager_test` 主分支异常。',
    interviewQuestion: '默认 `git stash` 会把你刚新建的、还没 `git add` 过的未追踪文件（Untracked files）也一起收进去吗？要带什么参数？（默认不会！必须加 `-u` / `--include-untracked`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-060', module: 'Git', topic: 'rebase', type: '单选题', difficulty: '进阶应用', studyDate: '12月20日',
    title: 'git rebase 的黄金法则（Golden Rule of Rebasing）',
    prompt: 'Git 社区公认的“Rebase 黄金法则”核心警告是什么？',
    opts: [
      '永远不要在 Python 项目里用 rebase',
      '**永远不要对已经推送到公共共享分支（且可能有其他协作者正在基于它开发）的提交执行 rebase**，因为重写 commit hash 会导致同事拉取历史分叉混乱',
      '每次 rebase 前必须删掉本地所有测试文件',
      'rebase 只能用于修复冲突'
    ],
    answer: 'B',
    explanation: '只对自己本地（或仅自己独占的个人特性分支上）尚未合入公共主干的提交做 `rebase` 或 `rebase -i` 整理历史！绝不改写多人共用分支的已公开历史。',
    objective: '恪守 Rebase 黄金法则避免摧毁团队协作历史',
    scenario: '判断当前提交该用 rebase 整理还是用 merge/revert 安全追加。',
    interviewQuestion: '如果你在自己独占的 PR 特性分支 `feat/login` 上执行了 `git rebase main` 更新基线，之后往自己远程分支 `origin/feat/login` 推送时常规 `git push` 被拒绝了，应该用 `--force` 还是更安全的 `--force-with-lease`？为什么？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-061', module: 'Git', topic: 'merge', type: '单选题', difficulty: '基础应用', studyDate: '12月19日',
    title: 'git merge --squash 压缩合并特性分支全部碎提交',
    prompt: '在 `feat/validation` 分支开发时你自己随手提交了 8 条零碎日志（`"wip"`, `"fix typo"`, `"try2"`...）。合入 `main` 时想把这 8 个提交的代码变化**合并打包成 `main` 上的 1 个干净提交**，可以在 `main` 上执行？',
    opts: [
      'git merge --no-ff feat/validation',
      'git merge --squash feat/validation && git commit -m "feat: add product validation"',
      'git cherry-pick feat/validation',
      'git rebase main'
    ],
    answer: 'B',
    explanation: '`git merge --squash <branch>` 会把目标分支的净代码变动全部应用到 `main` 的暂存区，**但不会自动创建双亲合并节点**；随后你运行一次 `git commit` 即可把整个功能凝练为一条整洁提交！',
    objective: '掌握 merge --squash 保持主干提交历史简洁高可读',
    scenario: '把个人开发过程中的多次尝试压缩为一条高质量主干 commit（GitHub PR 上也很常见 Squash and merge）。',
    interviewQuestion: '使用 `git merge --squash feat/x` 合入 `main` 后，紧接着如果你运行 `git branch -d feat/x`（小写 `-d`），Git 可能会提示什么？为什么？（可能提示未合并，因为没有产生 merge 父指针记录，此时确认已合入可用 `-D` 删除）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-062', module: 'Git', topic: '分支', type: '单选题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '分离头指针（Detached HEAD）状态的理解与挽救',
    prompt: '某天为了排查历史 Bug 运行了 `git checkout a3f9c12`（直接检出某次历史 commit hash 而不是分支名），Git 提示 `You are in \'detached HEAD\' state`。此时如果你又做了一次修改并 `git commit`，然后直接 `git switch main`，刚才那笔提交会怎样？',
    opts: [
      '自动并入 `main` 分支',
      '没有任何分支指针引用那笔孤儿提交，切回 `main` 后它将在表面上“消失”（暂时留在 reflog 中直至 GC 回收）',
      'Git 会自动帮你建一个名叫 detached 的分支保存它',
      '在 Detached HEAD 状态下禁止执行 git commit'
    ],
    answer: 'B',
    explanation: '在分离头指针状态下新建提交是允许的，但它没有挂在任何分支名下；如果想保留这些提交，只需立刻执行 `git switch -c fix/recovered` 创建新分支指向它即可把成果挽救下来！',
    objective: '看懂 Detached HEAD 状态提示，知道如何安全离开或抢救误在其中做出的提交',
    scenario: '在考古检出历史提交做测试验证时避免成果丢失。',
    interviewQuestion: '如果仅仅想在某个历史提交跑一下测试看看结果、不做任何修改，看完后直接执行什么命令能安全回到 `main` 分支？（`git switch main`）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-063', module: 'Git', topic: '分支', type: '单选题', difficulty: '基础应用', studyDate: '12月20日',
    title: '使用 git cherry-pick 精准摘取另一个分支上的某一个修复提交',
    prompt: '在 `feat/v2` 分支里你顺手修了一个影响主分支的独立紧急 Bug（提交哈希为 `7c8e910`），但 `feat/v2` 其他几十个未完成提交还不能合入 `main`。只把 `7c8e910` 这单次提交的改动精确复制到当前 `main` 分支上的命令是？',
    opts: [
      'git merge 7c8e910',
      'git cherry-pick 7c8e910',
      'git rebase 7c8e910',
      'git reset --hard 7c8e910'
    ],
    answer: 'B',
    explanation: '`git cherry-pick <commit>` 提取指定单次提交引入的补丁差异并在当前分支重放生成一个新提交，非常适合向发布分支（hotfix/release）精确移植单个 bug 修复而不牵连未完成功能！',
    objective: '掌握 cherry-pick 单点移植特定提交的精准操作',
    scenario: '把开发分支上顺手修好的关键边界 bug 单独先合进主分支发布。',
    interviewQuestion: '执行 `git cherry-pick 7c8e910` 后在 `main` 上生成的新 commit，它的 hash 值和 `feat/v2` 上原本的 `7c8e910` 一样吗？（不一样，父提交与提交时间变了，hash 必变，只是代码 diff 内容相同）',
    source: SOURCES.GIT_DOCS,
  },

  // === 多选题 (5) ===
  {
    id: 'GIT-064', module: 'Git', topic: '分支', type: '多选题', difficulty: '入门', studyDate: '12月19日',
    title: '在开发中坚持“特性分支工作流”的核心收益',
    prompt: '相比所有修改全塞在单一 `main` 分支上开发，为每个功能/修复创建独立分支（如 `feat/csv-export`、`fix/negative-stock`）有哪些工程优势？（多选）',
    opts: [
      '`main` 分支始终保持随时可运行、可演示、所有 `pytest` 全绿的健康状态',
      '多个任务并行互不干扰：新功能写到一半也可以随时切回干净 `main` 修紧急问题',
      '借助 GitHub Pull Request 可清晰做逐功能 Code Review 与 CI 自动门禁测试',
      '能把历史 commit 的总体积减少 90%'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 是工程级分支协作的真正价值；分支只是指针，不会凭空减少历史体积（D 错）。',
    objective: '内化“主干保护 + 特性分支隔离”的标准软件工程协作模型',
    scenario: '规划 `Inventory_Manager_test` 后续每一项新需求开发的 Git 节奏。',
    interviewQuestion: '团队协作里常见的“GitHub Flow”只有哪两个核心要素？（`main` 主分支 + 短生命周期 `feature` 分支通过 PR 审查合并）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-065', module: 'Git', topic: 'merge', type: '多选题', difficulty: '基础应用', studyDate: '12月19日',
    title: '对比 git merge（三方合并）与 git rebase（变基）的工程权衡',
    prompt: '关于 `git merge` 与 `git rebase` 的区别与选型，说法正确的有？（多选）',
    opts: [
      '`git merge` 忠实记录历史真实时间线与分叉合并节点，安全非破坏性，适合合入公共分支或多人协作分支',
      '`git rebase` 重写本地分支基线使历史呈一条整洁直线，无多余合并节点，适合在发 PR 前整理自己本地分支',
      '两者的**最终代码快照结果**在正确解决冲突后可以是完全一致的，主要差异在于提交拓扑历史呈现方式',
      '`git rebase` 在任何情况下都比 `git merge` 更高级、团队应全面禁用 `git merge`'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '没有银弹！A/B/C 客观看待两者的记录哲学、适用场景与代码等价性；D 属于教条主义误区（合入主干、保留发布记录等场景 `merge --no-ff` 反而更清晰可追溯）。',
    objective: '辩证理解 merge（忠实可追溯）与 rebase（线性整洁）各自最佳实践边界',
    scenario: '面试官问“你们平时用 merge 还是 rebase”时的标准满分分析视角。',
    interviewQuestion: '为什么很多团队规定：**开发分支同步上游 `main` 用 `git pull --rebase`（或本地 `git rebase main`），但特性分支最终合回 `main` 时在 GitHub 上点 `Squash and merge` 或 `Create a merge commit` (`--no-ff`)**？',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-066', module: 'Git', topic: '冲突解决', type: '多选题', difficulty: '基础应用', studyDate: '12月20日',
    title: '发生合并冲突时的常见触发场景与排查要点',
    prompt: '在 Git 中哪些情况会触发合并冲突需要人工介入解决？（多选）',
    opts: [
      '两个分支在共同祖先之后，都修改了同一个文件的同一行（或紧邻行）且修改内容不同',
      '一个分支修改了某文件的内容，而另一个分支恰好把该文件删除或重命名了',
      '两个人分别修改了**完全不同文件**（一个改 `product_manager.py`，一个改 `order_manager.py`）',
      '合并二进制文件（如图片或 `.xlsx`）两边同时被改动（Git 无法文本逐行三方合并）'
    ],
    answer: ['A', 'B', 'D'],
    explanation: '修改不同文件（C）或同文件相隔很远的不同函数，Git 三方合并会自动安静合并，**不会冲突**！而改同一区域不同内容（A）、修改 vs 删除冲突（B）以及二进制文件双方均改（D）才必须由人工决定取舍。',
    objective: '清楚识别会触发冲突与可自动合并的边界场景',
    scenario: '提前通过合理拆分模块文件来减少团队并行开发时的冲突概率。',
    interviewQuestion: '虽然改了不同文件不会产生 Git“文本合并冲突”，但如果 A 改了 `Product` 构造函数加了个必填参数，B 在另一个文件里还按老签名调用 `Product(...)`，合并后不报冲突却导致代码运行崩溃——这叫“语义/逻辑冲突”，靠什么手段第一时间拦截？（`merge` 后立刻跑全量 `pytest` CI 测试！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-067', module: 'Git', topic: 'rebase', type: '多选题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '交互式变基 git rebase -i 的强大历史整理能力',
    prompt: '在把本地特性分支 `feat/api` 推送给同事 Code Review 前，运行 `git rebase -i HEAD~4` 可以完成哪些精修操作？（多选）',
    opts: [
      '`pick`：原样保留某条高质量提交',
      '`reword`：仅修改某条历史提交的 commit message 描述',
      '`squash` / `fixup`：把多条 `"fix typo"`、`WIP` 小碎提交合并压缩进前一条提交里',
      '`drop`：直接丢弃某条后来证明不需要的实验性调试提交'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '交互式变基（Interactive Rebase）是 Git 最精致的提交美化工具，这 4 个核心动词（plus `edit` 拆提交）能把杂乱本地开发草稿打磨成如教科书般清晰的 PR 提交序列。',
    objective: '了解 git rebase -i 在发 PR 前打磨提交历史的主流动词命令',
    scenario: '整理本地做了一整天的 6 个零散提交为 2 个逻辑清晰的提交后再发 PR。',
    interviewQuestion: '`squash` 和 `fixup` 同样都是把当前提交合并进上一条，两者在生成提交信息时有什么微小的便捷区别？（`squash` 会暂停让你合并编辑两边的 message；`fixup` 直接默默采用上一条 message 丢弃当前这条如 `"typo"` 的废话！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-068', module: 'Git', topic: '冲突解决', type: '多选题', difficulty: '基础应用', studyDate: '12月20日',
    title: 'VS Code 图形界面与命令行协同解决合并冲突的规范',
    prompt: '在解决 Git 合并冲突并提交前，哪些确认步骤不可省略？（多选）',
    opts: [
      '确认到底该留 Current（当前分支）、Incoming（传入分支）还是**Both / 人工融合重写**——绝不能不看业务逻辑无脑全点 Accept Current',
      '全文搜索确认没有任何残留的 `<<<<<<<`、`=======`、`>>>>>>>` 冲突标记字符（防止 Python 报 SyntaxError）',
      '解决后务必在本地完整运行一遍 `python -m pytest` 验证融合后的业务逻辑真正跑通',
      '点击完一个按钮后不用 `git add`、也不用 `git commit` 就直接关闭编辑器'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '盲目无脑“全部采用自己/对方”很容易悄悄把同事刚修好的关键校验覆盖丢！必须理解两边意图后再融合、查净标记、跑通测试，最后 `git add` + `git commit`（或 `rebase --continue`）完成收尾。',
    objective: '建立严谨负责的冲突解决职业习惯，拒绝无脑覆盖丢失队友代码',
    scenario: '合并团队代码或个人多分支代码遇到重叠修改时。',
    interviewQuestion: '解决冲突时，如果想先看一眼在冲突发生之前“共同祖先（Merge Base）”里原本那几行长什么样以便看懂双方分别改了啥，可以打开什么配置让冲突块同时显示三段（Current / Base / Incoming）？（`git config --global merge.conflictstyle diff3` 或 `zdiff3`！）',
    source: SOURCES.GIT_DOCS,
  },

  // === 判断题 (5) ===
  {
    id: 'GIT-069', module: 'Git', topic: 'merge', type: '判断题', difficulty: '入门', studyDate: '12月19日',
    title: 'merge 的方向语义：git merge B 是把 B 合并到“当前所在分支”',
    prompt: '判断：想要把新功能分支 `feat/orders` 的代码合入主分支 `main`，必须先切换到 `main`（`git switch main`），然后再执行 `git merge feat/orders`。',
    opts: ['正确', '错误', '应该留在 feat/orders 分支执行 git merge main 才能更新 main 指针', '在哪里执行都一样'],
    answer: 'A',
    explanation: '正确！`git merge <source>` 永远是“把 `<source>` 合并进来，并向前推进**当前所在分支**的指针”。站在 `feat/orders` 上跑 `git merge main` 只会把主干最新代码拉进你的特性分支，并不会更新 `main`！',
    objective: '彻底厘清 git merge 目标分支与当前 HEAD 位置方向',
    scenario: '新手经常站错分支合并然后惊讶“为什么 main 分支还是空的？”。',
    interviewQuestion: '如果我正站在 `feat/orders` 分支，运行 `git merge main` 反而是什么意图？（把别人刚合入主分支的最新公共代码同步到我的功能分支上，提前在本地消化潜在冲突）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-070', module: 'Git', topic: '分支', type: '判断题', difficulty: '基础应用', studyDate: '12月19日',
    title: '未提交的工作区修改在某些情况下会跟随你切换到新分支',
    prompt: '判断：你在 `main` 分支工作区改了 `main.py` 但尚未 `git commit`，如果此时执行 `git switch -c feat/new` 且两边基础快照无冲突，这处尚未提交的修改会原封不动带着一起带到 `feat/new` 工作区里（它并不属于任何分支，直到被 commit 才固定到所在分支）。',
    opts: ['正确', '错误', '切换分支一定会清空工作区所有未提交修改', '未提交的修改已经死锁绑定在 main 分支上了'],
    answer: 'A',
    explanation: '正确！未提交的改动在工作区/暂存区，还没有绑定到任何分支提交上。这在“突然发现自己忘了开分支就直接在 `main` 上写了两行代码”时特别有用——直接 `git switch -c feat/x` 就能无痛把这半截修改带到新分支再提交，让 `main` 保持洁净！',
    objective: '理解未提交更改与分支指针的独立性，学会“忘了切分支直接补救开分支带走修改”',
    scenario: '写完一半发现自己正站在 `main` 分支，立刻建新分支顺手带走改动。',
    interviewQuestion: '那什么时候 `git switch other_branch` 会被 Git 拦截拒绝切换呢？（当你工作区改了的那个文件，在当前分支和目标分支之间的历史快照不一致、直接切过去会覆盖冲掉你的未提交改动时；此时先 `git stash` 再切！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-071', module: 'Git', topic: 'rebase', type: '判断题', difficulty: '进阶应用', studyDate: '12月20日',
    title: 'rebase 过程中遇到冲突需要逐个冲突提交处理，不能用 git commit 结束',
    prompt: '判断：在执行 `git rebase main` 期间如果某个重放提交发生了冲突，解决完冲突并 `git add <文件>` 后，应该运行 `git rebase --continue` 继续重放后续提交（而不是 `git commit`）。',
    opts: ['正确', '错误', '解决后用 git commit 就能自动结束 rebase', '必须重新执行一次 git rebase main'],
    answer: 'A',
    explanation: '正确。`rebase` 本质上是逐个重放（cherry-pick 循环）状态机：停在当前重放步遇到冲突解决并 `add` 后，执行 `git rebase --continue` 让状态机应用这一步并继续下一步；中途想反悔则用 `git rebase --abort`。',
    objective: '准确区分 merge 冲突收尾（commit）与 rebase 冲突收尾（rebase --continue）',
    scenario: '在 PR 更新基线时从容处理 rebase 冲突提示。',
    interviewQuestion: '如果 rebase 重放的某个提交改动恰好已经在最新 `main` 里一模一样被合进去了（导致当前重放变成空修改），此时 Git 提示建议执行什么命令跳过当前这步？（`git rebase --skip`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-072', module: 'Git', topic: '分支', type: '判断题', difficulty: '基础应用', studyDate: '12月19日',
    title: 'git stash pop 与 git stash apply 的栈保留差异',
    prompt: '判断：`git stash pop` 在把最近一次储藏的内容应用回工作区后，会自动将该条储藏记录从 stash 栈中弹出删除（若恢复时触发冲突则会保留栈以免丢失）；而 `git stash apply` 应用后仍会在栈里保留一份副本。',
    opts: ['正确', '错误', '两者都会自动删除 stash 记录', 'git stash pop 只能恢复已暂存的文件'],
    answer: 'A',
    explanation: '正确。平时单次恢复并清理用 `pop`；若想把同一份试验改动分别应用到多个不同分支，或者担心冲突稳妥起见，先 `apply` 验证满意再手动 `git stash drop`！',
    objective: '准确区分 stash pop 与 apply 的栈管理行为',
    scenario: '用 stash 跨分支转移修改或安全留底。',
    interviewQuestion: '如果在 stash 栈里攒了好几条储藏记录，如何先看每条储藏具体改了什么内容再决定应用哪一条？（`git stash list` 列出编号如 `stash@{1}`，再用 `git stash show -p stash@{1}` 预览！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-073', module: 'Git', topic: '冲突解决', type: '判断题', difficulty: '入门', studyDate: '12月20日',
    title: '产生合并冲突并不是系统故障或数据丢失',
    prompt: '判断：当 `git merge` 提示 `CONFLICT (content): Merge conflict in ...` 时，代表 Git 发现两边修改重叠、出于谨慎拒绝盲目覆盖任意一方代码，此时所有代码都安全保留在冲突标记区块中等待人类决策。',
    opts: ['正确', '错误', '发生冲突意味着另一方提交的代码已经被 Git 永久删除了', '冲突只能删掉仓库重新 clone'],
    answer: 'A',
    explanation: '正确！冲突是 Git 对协同并发修改的正常保护机制，说明两个版本的真实代码都好好摆在文件里等你决定如何融合。保持冷静、用 `git status` 看清未合并文件列表、逐个打开解决即可。',
    objective: '消除面对红字 CONFLICT 提示的紧张情绪，建立理性排解心态',
    scenario: '首次在团队协作或双分支练习中遇到真实合并冲突。',
    interviewQuestion: '冲突还没处理完、想瞬间撤销回到合并前那干干净净的样子，哪两个 `--abort` 命令是最安全的后悔药？',
    source: SOURCES.GITHUB_SKILLS,
  },

  // === 填空题 (5) ===
  {
    id: 'GIT-074', module: 'Git', topic: '分支', type: '填空题', difficulty: '入门', studyDate: '12月19日',
    title: '强制关闭快进模式以在历史图中保留特性分支合并轨迹',
    prompt: '希望把 `feat/orders` 合入 `main` 时即使满足快进条件也强行生成一个双父节点合并提交，从而在历史图中清晰看见这是一次完整特性合入，应添加参数：`git merge --________ feat/orders`。',
    answer: 'no-ff',
    acceptableAnswers: ['no-ff'],
    explanation: '`--no-ff`（No Fast-Forward）即使能快进也依然创建 Merge Commit，方便后续按一个整体功能追溯或一键 `git revert -m 1 <merge-commit>` 回滚整条特性分支。',
    objective: '掌握 --no-ff 合并策略参数及工程意图',
    scenario: '按规范将阶段性功能分支合入 `main`。',
    interviewQuestion: '对比一下 `--ff-only`（只允许快进，否则直接拒绝 merge）通常用在什么严格线性历史工作流里？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-075', module: 'Git', topic: '冲突解决', type: '填空题', difficulty: '入门', studyDate: '12月20日',
    title: '在合并冲突中途放弃合并并恢复原状',
    prompt: '执行 `git merge feat/x` 遇到十几个复杂冲突，暂时没精力处理想安全撤回恢复到执行 merge 命令之前的状态，应运行：`git merge --________`。',
    answer: 'abort',
    acceptableAnswers: ['abort'],
    explanation: '`git merge --abort`（以及 `git rebase --abort`、`git cherry-pick --abort`）都会干净中止当前未完成的多步操作并恢复分支原状。',
    objective: '牢记冲突现场三大安全撤退伞 `--abort`',
    scenario: '发现冲突远超预期或合错了分支时一键全身而退。',
    interviewQuestion: '如果你在 `git merge` 之前工作区还有未提交的局部修改，直接硬 merge 一般会被 Git 拒绝以防 `--abort` 时还原不清；这也是为什么建议合并前工作区保持干净或先 `stash`！',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-076', module: 'Git', topic: '分支', type: '填空题', difficulty: '基础应用', studyDate: '12月19日',
    title: '用 git stash 一并储藏未追踪的新建文件',
    prompt: '工作区不仅改了已有的 `main.py`，还刚新建了一个从未 `git add` 过的新文件 `utils/validator.py`。要让 `git stash` 连同这个新建未追踪文件一起暂时收起来，应加上参数：`git stash ________`（或 `--include-untracked`）。',
    answer: '-u',
    acceptableAnswers: ['-u', '--include-untracked', 'push -u'],
    explanation: '默认 `git stash` 只储藏已追踪文件；加 `-u`（`--include-untracked`）能连同新建且未忽略的文件一并保护带走。',
    objective: '避免 git stash 遗留新建未追踪文件在工作区引发切分支干扰',
    scenario: '新功能写了半截新建了一个 `.py` 模块还没 add 时紧急切分支。',
    interviewQuestion: '如果连 `.gitignore` 里忽略掉的文件（比如某个本地配置文件）也想一起储藏进去，还有一个更强的参数叫什么？（`-a` / `--all`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-077', module: 'Git', topic: 'rebase', type: '填空题', difficulty: '基础应用', studyDate: '12月20日',
    title: '用相对引用指定当前分支往前数第 3 个提交',
    prompt: '想要使用交互式变基整理当前分支最近的 3 条本地提交（把第 2、3 条合并到第 1 条里），横线处表示“当前 HEAD 之前的第 3 个祖先提交”，应填写：`git rebase -i ________`。',
    answer: 'HEAD~3',
    acceptableAnswers: ['HEAD~3', 'HEAD^^^'],
    explanation: '`HEAD~3` 指当前提交沿第一父链回溯 3 步的基底提交，因此 `git rebase -i HEAD~3` 会把紧跟在其后的最近 3 条提交展示在交互编辑器中供你编排。',
    objective: '熟练运用 HEAD~N 相对祖先引用语法',
    scenario: '整理最近几条碎片提交为精炼提交。',
    interviewQuestion: '在有 Merge Commit 的分支里，`HEAD~2` 和 `HEAD^2` 含义有什么天壤之别？（`~2` 是沿第一父提交回溯两代；`^2` 是当前双亲合并节点的第二个父提交！）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-078', module: 'Git', topic: '分支', type: '填空题', difficulty: '基础应用', studyDate: '12月20日',
    title: '重命名当前所在的本地分支名',
    prompt: '不小心把当前本地分支名拼错了叫 `feat/invntory`，想直接就地将其重命名为正确的 `feat/inventory`，应执行命令：`git branch ________ feat/inventory`。',
    answer: '-m',
    acceptableAnswers: ['-m', '-M'],
    explanation: '`git branch -m <新名字>` 重命名当前所在分支（如果从别的分支重命名它，则是 `git branch -m <旧名字> <新名字>`）。',
    objective: '掌握分支重命名便捷命令 git branch -m',
    scenario: '修正手误拼错的分支名称或把老式 `master` 本分支名改写为 `main`。',
    interviewQuestion: '如果这个拼错名字的分支之前已经推到 GitHub 远程了，本地 `-m` 改名后远程怎么同步换名字？（推送新分支 `git push -u origin feat/inventory` 并删掉远程旧分支 `git push origin --delete feat/invntory`）',
    source: SOURCES.GIT_DOCS,
  },

  // === 代码阅读题 (8) ===
  {
    id: 'GIT-079', module: 'Git', topic: 'merge', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月19日',
    title: '推演 Fast-Forward 与三方合并产生的提交图节点差异',
    prompt: '初始 `main` 在提交 `C1`。你执行下面操作序列后，执行 `git log --oneline --graph` 时一共可以看到几个提交（含初始 `C1`）？\n```bash\ngit switch -c feat/search\n# 在 feat/search 做两次提交 C2, C3\ngit switch main\ngit merge --no-ff feat/search -m "Merge feat/search"\n```',
    opts: [
      '3 个提交（C1 -> C2 -> C3，Fast-Forward 快进无 Merge 节点）',
      '4 个提交（C1、C2、C3 以及 1 个双父节点 Merge Commit！）',
      '2 个提交',
      '5 个提交'
    ],
    answer: 'B',
    explanation: '尽管 `main` 期间没有新提交，本来可以 Fast-Forward；但显式传入了 `--no-ff`，强制 Git 额外生成第 4 个双父节点 Merge 提交（父1为 `C1`，父2为 `C3`），清清楚楚把 `C2`、`C3` 框在侧枝上。',
    objective: '准确预测 --no-ff 对提交拓扑节点数量与父子结构的影响',
    scenario: '看懂团队规范强制 `--no-ff` 后生成的清晰特性合入气泡图。',
    interviewQuestion: '如果上面最后一行去掉 `--no-ff` 直接写 `git merge feat/search`，那么 `git log --oneline` 会显示几个提交？（3 个，C1 -> C2 -> C3 一条直线）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-080', module: 'Git', topic: 'rebase', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '追踪 git rebase 后原提交哈希的变化及拓扑结构',
    prompt: '当前仓库拓扑如下：`C0 -> C1`（`main` 指向 `C1`），而从 `C0` 分叉出的 `feat` 分支上有提交 `C2` 和 `C3`。现在位于 `feat` 分支执行 `git rebase main`，成功无冲突完成后的拓扑结构是？',
    opts: [
      '`C0 -> C1 -> C2 -> C3`（且 `C2`、`C3` 的 SHA-1 哈希保持不变）',
      '`C0 -> C1 -> C2\' -> C3\'`（单线无分叉，`feat` 指向全新的哈希 `C3\'`，原有旧 `C2`/`C3` 不再存在于任何分支主链上）',
      '`C0 -> C2 -> C3 -> M(Merge)`',
      '`main` 指针会自动向前一起移动到 `C3\'`'
    ],
    answer: 'B',
    explanation: '记住两点核心细节：1）重放生成的 `C2\'`、`C3\'` 因为父提交指针从 `C0` 变成了 `C1`，**SHA-1 哈希值必然全部重新生成（变为全新对象）**；2）`git rebase main` 只移动当前分支 `feat` 的指针，`main` 指针依然停在 `C1`（除非之后再切回 `main` 去快进合并 `feat`）。',
    objective: '精准掌握 rebase 对父指针、Commit Hash 以及两个分支各自指针位置的真实影响',
    scenario: '在 Learn Git Branching 与实际项目中使用 rebase 整理本地分支。',
    interviewQuestion: '在 `feat` 成功变基成 `C0 -> C1 -> C2\' -> C3\'` 后，再切回 `main` 运行 `git merge feat` 会发生什么类型的合并？（一定会变成完美的 Fast-Forward 快进合并！）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-081', module: 'Git', topic: '冲突解决', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月20日',
    title: '分析冲突标记中两边真正意图并选出正确融合代码',
    prompt: '在 `Inventory_Manager_test` 合并两个同事修改的 `Product` 校验函数时出现如下冲突：`main` 分支刚修复了“禁止库存为 bool”，`feat/price` 分支同时修复了“价格必须保留两位小数”。融合解决冲突时，以下哪种处理最正确？\n```python\ndef validate_product(price, stock):\n<<<<<<< HEAD\n    if isinstance(stock, bool) or not isinstance(stock, int) or stock < 0:\n        raise ValueError("stock invalid")\n=======\n    if price <= 0:\n        raise ValueError("price invalid")\n    price = round(float(price), 2)\n>>>>>>> feat/price\n```',
    opts: [
      '直接选 Accept Current（只留 HEAD），把 `feat/price` 的价格小数和正数校验全删掉',
      '直接选 Accept Incoming（只留 feat/price），把防止 bool 混进库存的修复丢掉',
      '保留两边有效逻辑并删掉所有冲突标记符号：先校验 `stock` 非 bool 非负整数，同时校验 `price > 0` 并四舍五入两位小数',
      '只删除 `=======` 一行保留另外两行标记让它看起来对称'
    ],
    answer: 'C',
    explanation: '冲突往往源于两人在同一处位置各自加了独立且都有价值的校验/功能！既不能懒惰丢弃对方、也不能忘记删标记，必须看懂两边逻辑后做语义融合。',
    objective: '培养“理解双方代码意图 -> 合并保留两边有效规则”的专业冲突解决素养',
    scenario: '实战合并两位成员（或自己两个并行分支）在同一个校验函数里添加的不同规则。',
    interviewQuestion: '如果忘记删掉文件里残留的 `<<<<<<< HEAD` 或 `>>>>>>> feat/price` 标记就提交了 Python 文件，运行 `pytest` 时立刻会报什么错误？（`SyntaxError`！）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-082', module: 'Git', topic: '分支', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月19日',
    title: '追踪在错误分支写了代码后靠 switch -c 无痛迁移',
    prompt: '阅读下面命令序列，最终 `feat/fix-tax` 和 `main` 各自最新的代码包含什么修改？\n```bash\n# 当前在 main 分支，忘记建新分支就直接改了文件\necho "TAX_RATE = 0.06" >> config.py\n# 还没 git add 和 commit，突然发现应该开分支！\ngit switch -c feat/fix-tax\ngit add config.py && git commit -m "feat: add TAX_RATE"\ngit switch main\ngrep "TAX_RATE" config.py || echo "NOT FOUND"\n```',
    opts: [
      '`main` 里也包含 `TAX_RATE = 0.06`',
      '`feat/fix-tax` 包含 `TAX_RATE = 0.06`；而 `main` 分支完全干净，打印 `NOT FOUND`！',
      '`git switch -c` 会直接报错拒绝切换',
      '两个分支都没有这行修改'
    ],
    answer: 'B',
    explanation: '未提交的工作区修改成功“搭便车”跟着切到了新分支 `feat/fix-tax` 上提交；切回 `main` 后，`main` 一点没脏，完美补救了忘了提前切分支的小失误！',
    objective: '掌握未提交更改跨分支带走的便利性与补救场景',
    scenario: '经常忘记先拉分支就直接开始敲代码时的优雅补救动作。',
    interviewQuestion: '那如果不仅改了代码，还不小心**已经在 `main` 上执行了一次 `git commit`** 才发现忘记拉分支怎么办？（先在当前处 `git branch feat/fix-tax` 建好新分支指住它，再在 `main` 上 `git reset --hard HEAD~1` 把主分支回退一格！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-083', module: 'Git', topic: '分支', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月19日',
    title: '追踪 git stash 操作后工作区和栈的变化',
    prompt: '阅读下面命令，最后一条 `cat note.txt` 会输出什么？\n```bash\necho "v1" > note.txt && git add note.txt && git commit -m "v1"\necho "v2_wip" > note.txt\ngit stash push -m "halfway"\necho "hotfix" > hotfix.txt && git add hotfix.txt && git commit -m "hotfix"\ngit stash pop\ncat note.txt\n```',
    opts: [
      'v1',
      'v2_wip（且同时工作区里还保留着刚才已经提交的 hotfix.txt）',
      '报错 FileNotFoundError',
      '只剩 hotfix.txt，note.txt 变空'
    ],
    answer: 'B',
    explanation: '`git stash push` 暂存并恢复了 `note.txt` 到干净的 `v1`，随后顺利完成 `hotfix` 提交，最后 `git stash pop` 把半成品 `v2_wip` 精准还原回工作区，毫无冲突！',
    objective: '清晰追踪 stash 储藏与恢复全过程中工作区内容的真实流转',
    scenario: '打断当前功能紧急提交热修后再无缝复原原工作现场。',
    interviewQuestion: '如果我在 `hotfix` 提交里**也改到了 `note.txt`**，最后执行 `git stash pop` 时会发生什么？（触发冲突提示！并且此时该记录不会自动从 stash 栈删除，等你手动修完冲突确认后再 `git stash drop`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-084', module: 'Git', topic: '分支', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '解读 git rebase -i 交互编排脚本后的提交结果',
    prompt: '执行 `git rebase -i HEAD~3` 弹出编辑器，你将其修改并保存退出如下。完成后新生成的分支里原来这 3 个提交会变成几个？各自是什么作用？\n```text\npick 1111aaa feat: add Product model\nfixup 2222bbb typo in docstring\nsquash 3333ccc add price validation\n```',
    opts: [
      '变成 3 个提交，只是改了顺序',
      '全部压缩合并成 **1 个提交**（`1111aaa`、`2222bbb`、`3333ccc` 的代码变动全部整合一起），且 `2222bbb` 的废话描述被直接丢弃，Git 会再弹出一次编辑器让你融合 `1111aaa` 和 `3333ccc` 的提交信息',
      '变成 2 个提交，`2222bbb` 的代码变动被彻底删除丢掉',
      '报错不允许混用 fixup 和 squash'
    ],
    answer: 'B',
    explanation: '`fixup` 和 `squash` 都会把**代码改动**向上折叠进前一个提交里（绝不会删掉代码！），区别仅在于：`fixup` 自动丢弃自己的日志文案，而 `squash` 会停下让你一起编辑保留日志文案。',
    objective: '精准看懂并运用 rebase -i 的 pick / fixup / squash 组合指令',
    scenario: '把零碎试错提交融合成体面清晰的工程级提交。',
    interviewQuestion: '如果上面把第二行从 `fixup` 改成 `drop 2222bbb typo in docstring`，后果和 `fixup` 有什么天壤之别？（`drop` 会连同那次提交改的代码本身一起丢掉！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-085', module: 'Git', topic: 'merge', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月19日',
    title: '预测同一分支合并到不同位置时为何有时“无任何事可做”',
    prompt: '已知 `main` 在 `C3`，`feat` 分支从旧处 `C1` 拉出且仅提交到 `C2`，后来管理员已经在一次合入中把 `feat` 并入了 `main` 到达 `C3`。如果此时你切到 **`feat` 分支** 发现它还落后 `main`；但如果有人切回 **`main` 分支** 再次运行 `git merge feat`，Git 会提示什么？\n```text\nC1 -> C2 (feat)\n  \\      \\\n   -----> C3 (HEAD -> main)\n```',
    opts: [
      '报错冲突',
      '`Already up to date.`（因为 `feat` 的全部提交 `C2` 已经都是 `main` 的历史祖先了，没有新内容可合入）',
      '会把 `main` 回退到 `C2`',
      '再次创建一个空的合并提交'
    ],
    answer: 'B',
    explanation: '合并的本质是集合包含关系检查：若源分支顶端已经处于目标分支的可达祖先集合内，Git 立即报告 `Already up to date.` 幂等返回；反之切到 `feat` 运行 `git merge main` 才会快进追上 `C3`。',
    objective: '从提交有向无环图（DAG）可达性理解 Already up to date 与重复合并幂等性',
    scenario: '理清为什么把新功能合进 `main` 之后再删掉或更新旧分支时不会重复应用代码。',
    interviewQuestion: '为什么很多同学在已经 `squash merge` 过一个分支之后，后来又忘了删那个老分支继续在上面改并再次 `merge` 回 `main` 时经常莫名其妙出大量假冲突？（因为 `--squash` 没有连合并父指针线，Git 不知道 `C2` 已经被合过了！）',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-086', module: 'Git', topic: '分支', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '追踪误在 Detached HEAD 提交后的抢救命令效果',
    prompt: '阅读下面命令，执行完毕后提交 `C_fix` 的结局是什么？\n```bash\ngit checkout 89ab123   # 进入 Detached HEAD 状态\necho "patch" > fix.py && git add fix.py && git commit -m "C_fix"\n# 此时意识到自己在 Detached HEAD！\ngit switch -c hotfix/rescue\ngit log --oneline -n 2\n```',
    opts: [
      '会丢掉 `C_fix` 提交',
      '`hotfix/rescue` 分支顺利创建并直接指向 `C_fix`，彻底把这笔分离提交保存进了正常分支历史中！',
      '报错不能在 Detached HEAD 下新建分支',
      '直接修改了原来的 `89ab123` 提交'
    ],
    answer: 'B',
    explanation: '在 Detached HEAD 下执行 `git switch -c <新分支名>`（或先建分支 `git branch hotfix/rescue`）是官方标准的“领养孤儿提交”做法，新分支直接指向当前 `HEAD`（即 `C_fix`），毫发无损。',
    objective: '掌握脱离分离头指针（Detached HEAD）并挽救已做提交的标准操作',
    scenario: '在任意历史节点检查并修复代码后安全保留修改。',
    interviewQuestion: '如果刚在 Detached HEAD 做了 `C_fix` 却忘了建分支就直接 `git switch main` 切走了，还有没有救？（有！执行 `git reflog` 找到 `C_fix` 的哈希再 `git branch hotfix/rescue <hash>`！）',
    source: SOURCES.LEARN_GIT,
  },

  // === 编程题 (7) ===
  {
    id: 'GIT-087', module: 'Git', topic: '分支', type: '编程题', difficulty: '入门', studyDate: '12月19日',
    title: '实操特性分支完整开发、测试、无快进合入与分支清理全流程',
    prompt: '在 `Inventory_Manager_test` 本地仓库中，编写并演练一条完整的标准单功能开发命令流：1）确保当前在 `main` 分支且工作区干净；2）拉出特性分支 `feat/sku-search`；3）修改 `managers/product_manager.py` 与 `tests/test_product.py` 后运行 `python -m pytest` 验证通过；4）提交到特性分支；5）切回 `main`，用保留分支历史气泡的方式（`--no-ff`）合入 `feat/sku-search`；6）安全删除已合并的本地特性分支并用图谱查看结果。',
    answer: '见参考代码与验收标准',
    explanation: '整个流程体现了标准工程节奏：主干出发 -> 特性隔离 -> 测试先行/护航 -> 清晰合并 -> 及时清理死分支。',
    objective: '完整走通从拉分支到安全清理的日常开发闭环',
    scenario: '日常为 `Inventory_Manager_test` 开发每一项新功能时的标准分支节奏。',
    referenceCode: `# 1. 确认在干净主分支
git switch main
git status

# 2. 创建并切换到新功能分支
git switch -c feat/sku-search

# 3. 编码修改后跑通测试，再暂存与提交
python -m pytest
git add managers/product_manager.py tests/test_product.py
git commit -m "feat(product): support case-insensitive SKU search"

# 4. 切回 main 并保留分支轨迹合并
git switch main
git merge --no-ff feat/sku-search -m "Merge feat/sku-search into main"

# 5. 运行全量回归测试后安全删除特性分支并可视化检查
python -m pytest
git branch -d feat/sku-search
git log --oneline --graph --decorate -n 6`,
    interviewQuestion: '为什么第 5 步在合并进 `main` 之后还特意又跑了一遍 `python -m pytest`？如果合并期间 `main` 也有别人改过的代码，这步防止了什么？',
    source: SOURCES.GITHUB_SKILLS,
    codingSpec: {
      inputReq: '完整写出拉分支、测试、提交、切回 main、--no-ff 合并、安全删分支命令序列',
      outputReq: 'main 分支上生成双亲合并提交，feat/sku-search 被 -d 安全删除',
      constraints: '使用现代 git switch 与 -d（非强制 -D）；合并后运行 pytest',
      example: 'git log --oneline --graph 显示清晰分支合并图形',
      testCases: [
        { input: '运行 git branch', expected: '仅剩 main（feat/sku-search 已安全移除）' },
        { input: '检查最近合并提交父提交数', expected: '2 个父提交（--no-ff 生效）' }
      ],
      acceptanceCriteria: [
        '使用 git switch -c 与 git switch main',
        '使用 --no-ff 保留分支拓扑',
        '合并前后运行 pytest 护航并用 -d 安全清理'
      ],
      approach: '严格按照“干净主干拉分支 -> 特性提交 -> 主干 --no-ff 合并 -> 回归测试 -> -d 清理”执行。'
    }
  },
  {
    id: 'GIT-088', module: 'Git', topic: '冲突解决', type: '编程题', difficulty: '基础应用', studyDate: '12月20日',
    title: '刻意制造一个双分支同文件同位置冲突，并用命令流完成完整消解与验收',
    prompt: '请编写一套完整的本地沙盒实操命令脚本，主动在两个分支 `main` 和 `feat/bump-min-stock` 里修改 `config.py` 的同一行制造真实合并冲突，然后模拟解决冲突过程：1）建库提交 `MIN_STOCK = 0`；2）在 `feat/bump-min-stock` 改为 `MIN_STOCK = 1` 并提交；3）切回 `main` 改为 `MIN_STOCK = 5` 并提交；4）执行 `git merge feat/bump-min-stock` 观察冲突；5）写入最终商定结果 `MIN_STOCK = 5`（无冲突标记）、`git add config.py` 并 `git commit` 完成合并。',
    answer: '见参考代码与验收标准',
    explanation: '自己动手在沙盒故意造一次冲突再亲手解决，是彻底克服对合并冲突恐惧的最快方法！',
    objective: '通过可复现沙盒命令亲历从造冲突到完整收尾的全过程',
    scenario: '12月20日必做独立动手练习：彻底掌握 merge 冲突产生与手工解除流程。',
    referenceCode: `mkdir conflict_lab && cd conflict_lab
git init -b main
echo "MIN_STOCK = 0" > config.py
git add config.py && git commit -m "init config"

git switch -c feat/bump-min-stock
echo "MIN_STOCK = 1" > config.py
git commit -am "feat: set min stock to 1"

git switch main
echo "MIN_STOCK = 5" > config.py
git commit -am "chore: set min stock to 5"

# 触发冲突（此处返回非0退出码属正常预期）
git merge feat/bump-min-stock || git status

# 人工确认后写入融合版本，确认无 <<< === >>> 残留
echo "MIN_STOCK = 5" > config.py
git add config.py
git commit --no-edit
git log --oneline --graph --decorate`,
    interviewQuestion: '如果执行到 `git merge feat/bump-min-stock` 卡在冲突状态时，我想通过命令行直接“不打开编辑器，快速以当前分支（ours）或传入分支（theirs）为准解决整个冲突文件”，你知道 `git checkout --ours <file>` / `--theirs <file>` 的含义吗？',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '创建沙盒仓库、构造同文件同行修改分叉并完成合并',
      outputReq: '先触发真实 conflict，随后成功消解标记生成合并提交，工作区 clean',
      constraints: '必须包含冲突检测（git status）、清理标记写入最终内容、git add 与 git commit 收尾',
      example: 'git log --oneline --graph 显示菱形分叉并合回 main',
      testCases: [
        { input: 'merge 当下检查 config.py', expected: '包含 <<<<<<< HEAD 和 >>>>>>> feat/bump-min-stock' },
        { input: '最终 commit 后检查 git status', expected: 'nothing to commit, working tree clean 且无任何冲突标记' }
      ],
      acceptanceCriteria: [
        '完整复现三方同位置双边改写冲突',
        '准确执行 add + commit 收尾而非再次 merge',
        '保留干净合并图谱'
      ],
      approach: '在两条分叉分支上各自修改同一文件第 1 行触发冲突，覆写正确代码后 add 再 commit。'
    }
  },
  {
    id: 'GIT-089', module: 'Git', topic: 'rebase', type: '编程题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '使用 git rebase 更新本地特性分支基线并处理中断与继续',
    prompt: '假设你在 `feat/report` 分支写了两个提交，期间 `main` 分支已经前进了 2 个新提交（且都改到了 `README.md` 同一行）。请写出命令流：1）站在 `feat/report` 执行 `git rebase main`；2）说明当某一步停下报冲突时，如何查看状态、解决 `README.md` 后用正确命令推进变基（以及如果后悔想全身而退用什么命令）；3）变基完毕切回 `main` 完成丝滑的 Fast-Forward 合并。',
    answer: '见参考代码与验收标准',
    explanation: '关键操作链：`git switch feat/report` -> `git rebase main` -> 修冲突后 `git add` + `git rebase --continue`（切勿写 commit！）-> 回 `main` 执行 `git merge --ff-only feat/report`。',
    objective: '掌握 rebase 变基更新、冲突续跑及切回主干快进合入的完整工作流',
    scenario: '保持提交历史一条直线的团队开发协作流。',
    referenceCode: `# 1. 切换到自己的特性分支并变基到最新 main
git switch feat/report
git rebase main

# 若途中发生冲突：
# (a) 查看冲突文件：git status
# (b) 编辑解决冲突，删净冲突标记并运行测试
# (c) 标记解决并继续下一步重放（绝对不要在这里运行 git commit！）
# git add README.md
# git rebase --continue
# （若想放弃这次变基恢复原状：git rebase --abort）

# 2. 变基彻底成功后切回 main 享受干净的 Fast-Forward 合并
git switch main
git merge --ff-only feat/report
git branch -d feat/report
git log --oneline --graph -n 6`,
    interviewQuestion: '为什么变基成功之后切回 `main` 运行 `git merge --ff-only feat/report` 必然不会出现冲突也绝不会生成分叉？（因为所有潜在冲突已经在刚才 `feat/report` 变基时提前消化完毕，且 `main` 此刻就是 `feat/report` 的直接祖先！）',
    source: SOURCES.LEARN_GIT,
    codingSpec: {
      inputReq: 'feat/report 变基到 main，包含冲突处理分支与最终合回 main',
      outputReq: '最终 main 与 feat/report 呈无分叉线性提交链',
      constraints: '变基冲突收尾必须写 git rebase --continue；包含 --abort 兜底命令',
      example: 'git log --oneline --graph 显示单列直线 * * * *',
      testCases: [
        { input: '变基停在冲突时处理完 README.md', expected: 'git add README.md && git rebase --continue' },
        { input: '回 main 合入', expected: 'git merge --ff-only feat/report 成功快进' }
      ],
      acceptanceCriteria: [
        '正确区分 rebase --continue 与 merge commit',
        '包含 rebase --abort 撤退指令',
        '最终通过 --ff-only 验证纯粹线性历史'
      ],
      approach: '在特性分支完成 rebase 提前消化冲突，然后切回主干用 --ff-only 快进合入。'
    }
  },
  {
    id: 'GIT-090', module: 'Git', topic: '分支', type: '编程题', difficulty: '基础应用', studyDate: '12月19日',
    title: '利用 git stash 处理“开发一半紧急插单修 bug”的完整切换脚本',
    prompt: '模拟工作场景：你正在 `feat/export` 分支修改 `managers/product_manager.py` 并**新建**了一个还没 `git add` 的 `utils/csv_helper.py`。突然紧急通知 `main` 线上缺了一行空值检查，必须马上去修。请写出一条龙稳妥操作命令：连同新建文件一起储藏现场 -> 切回 `main` 开 `hotfix/null-check` 修复并提交合回 `main` -> 切回 `feat/export` 完美弹出恢复所有未完成改动（包含 `csv_helper.py`）。',
    answer: '见参考代码与验收标准',
    explanation: '必须使用 `git stash push -u -m "..."` 才能把未追踪的 `utils/csv_helper.py` 一并带走藏好，以免新文件留在工作区污染后续热修提交！',
    objective: '实战掌握带 -u 参数的 stash 现场保存与完整复原流程',
    scenario: '应对多任务并行时的突发插单修复需求。',
    referenceCode: `# 1. 在 feat/export 保存半成品现场（含未追踪的新建文件 csv_helper.py）
git stash push -u -m "wip: csv export helper"
git status  # 此时应完全干净

# 2. 切回 main 拉热修分支并完成修复合入
git switch main
git switch -c hotfix/null-check
# ...修改并运行 pytest...
git add managers/product_manager.py
git commit -m "fix: guard None product name in search"
git switch main
git merge --no-ff hotfix/null-check -m "Merge hotfix/null-check"
git branch -d hotfix/null-check

# 3. 切回 feat/export 一键还原半成品现场
git switch feat/export
git stash pop
git status  # 又能看到修改和新建的 utils/csv_helper.py！`,
    interviewQuestion: '如果在恢复前栈里攒了不止一个 stash，如何安全确认 `stash@{0}` 就是你要弹出的那个？（`git stash list` 与 `git stash show -p stash@{0}`）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '存在已追踪文件修改 + 未追踪新文件的脏工作区需紧急切出做 hotfix',
      outputReq: 'hotfix 提交干净不包含 csv_helper.py；回到 feat/export 后两边改动均无损复原',
      constraints: '必须使用 -u（或 --include-untracked）储藏新文件',
      example: 'git stash pop 后 utils/csv_helper.py 依然存在工作区',
      testCases: [
        { input: 'hotfix 分支提交后查 git show --name-only', expected: '不含 utils/csv_helper.py' },
        { input: '回到 feat/export 执行 git stash pop 后查 git status -s', expected: '恢复修改与 ?? utils/csv_helper.py' }
      ],
      acceptanceCriteria: [
        '使用 git stash push -u -m 保存未追踪文件',
        '热修分支基于干净 main 拉取与合回',
        'pop 成功还原现场'
      ],
      approach: 'stash -u 清场 -> main 拉 hotfix -> 修复合回清理 -> 回原分支 stash pop 复原。'
    }
  },
  {
    id: 'GIT-091', module: 'Git', topic: '分支', type: '编程题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '用 Python 脚本扫描检查分支上各提交并验证不存在冲突残留标记',
    prompt: '在合并冲突后，人为肉眼可能漏删隐藏在角落的冲突标记 `<<<<<<<`、`=======`、`>>>>>>>`。请用 Python 编写一个通用仓库自检函数 `find_conflict_markers(repo_dir: Path) -> list[tuple[str, int, str]]`，调用 `git ls-files` 获取所有被 Git 追踪的文本文件，逐行扫描排查是否存在冲突标记行（注意：`=======` 经常在 Markdown/reStructuredText 标题里出现，所以只有真正以 `<<<<<<< `、`=======`（整行 7 个等号）、`>>>>>>> ` 开头的行才算冲突标记！），返回命中的 `(文件路径, 行号, 行内容)` 列表。',
    answer: '见参考代码与验收标准',
    explanation: '巧妙运用 `git ls-files -z` 避免中文/空格路径转义坑，精准匹配冲突起始/分隔/结束行格式，降低 Markdown 文档误报率。',
    objective: '编写实用工程工具脚本守护代码库零冲突标记污染',
    scenario: '集成进个人提交流程或 CI 检查拦截忘记解决完冲突就提交的事故。',
    referenceCode: `import subprocess
from pathlib import Path

def find_conflict_markers(repo_dir: str | Path) -> list[tuple[str, int, str]]:
    root = Path(repo_dir)
    raw = subprocess.check_output(["git", "-C", str(root), "ls-files", "-z"])
    rel_paths = [p.decode("utf-8", errors="replace") for p in raw.split(b"\x00") if p]

    hits: list[tuple[str, int, str]] = []
    for rel in rel_paths:
        file_path = root / rel
        if not file_path.is_file():
            continue
        try:
            text = file_path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue  # 跳过二进制文件
        for lineno, line in enumerate(text.splitlines(), start=1):
            stripped = line.rstrip("\r\n")
            if (
                stripped.startswith("<<<<<<< ")
                or stripped == "======="
                or stripped.startswith(">>>>>>> ")
            ):
                hits.append((rel, lineno, stripped))
    return hits`,
    interviewQuestion: '实际上 Git 原生也自带一条一键检查工作区是否残留冲突标记或行尾多余空格的命令，你知道它叫什么吗？（`git diff --check`！）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '传入 Git 仓库路径扫描全部 tracked 文件',
      outputReq: '精准返回残留 <<<<<<< / ======= / >>>>>>> 的 (rel_path, lineno, line) 列表',
      constraints: '跳过二进制文件不崩溃；精准识别整行 ======= 避免误伤含多个等号的普通注释或比较表达式',
      example: '文件第 12 行含 "<<<<<<< HEAD" -> 返回 [("a.py", 12, "<<<<<<< HEAD")]',
      testCases: [
        { input: '文件包含冲突三件套 <<<<<<< / ======= / >>>>>>>', expected: '3 行均准确命中返回行号' },
        { input: '文件包含普通语句 "# ======== title ========" 或图片二进制', expected: '不误报也不抛 UnicodeDecodeError' }
      ],
      acceptanceCriteria: [
        '使用 git ls-files -z 安全枚举文件',
        '优雅跳过二进制文件',
        '精准判定标准冲突标记格式'
      ],
      approach: '枚举所有已追踪文件，UTF-8 读取文本后按行校验三个精确前缀/全等特征。'
    }
  },
  {
    id: 'GIT-092', module: 'Git', topic: '分支', type: '编程题', difficulty: '基础应用', studyDate: '12月20日',
    title: '使用 git cherry-pick 移植单次修复并解决“在错误分支误提交”',
    prompt: '请写出终端命令解决两个经典高频小事故：1）你发现同事在 `feat/v2` 分支顺手提交了一个修好空指针 Bug 的独立 commit（哈希 `99a8b7c`），现在要只把这一个修复移植到当前 `main` 分支（`feat/v2` 其他代码暂时不要）；2）另一天你自己刚把原本该写在新分支的 1 次本地提交误提交在了 `main` 上（还没 push），请在不丢弃任何代码修改的前提下，把那次提交完美挪到新建分支 `feat/validation` 上并让 `main` 退回原位。',
    answer: '见参考代码与验收标准',
    explanation: '事故 1 用 `cherry-pick` 精准摘取单次修复；事故 2 先用 `git branch feat/validation` 在当前处立住新分支指针，再把 `main` 向后 `reset --hard HEAD~1`（因为新分支指针已经稳稳抓住了那次提交！），极其优雅零风险。',
    objective: '熟练解决单点移植与误提交到 main 分支的高频挽救问题',
    scenario: '日常多分支开发中极易遇到的两个典型补救场景。',
    referenceCode: `# 场景 1：精准摘取 feat/v2 中的单次 bug 修复到 main
git switch main
git cherry-pick 99a8b7c

# 场景 2：刚不小心直接在 main 多提交了一笔（尚未 push），无损挪到新分支 feat/validation
# Step A: 先站着不动创建一个新分支指向当前这笔误提交！
git branch feat/validation
# Step B: 把 main 分支安全退回上一个提交（此时那笔提交已经由 feat/validation 牢牢接着了）
git reset --hard HEAD~1
# Step C: 切换到新分支继续安心工作
git switch feat/validation`,
    interviewQuestion: '思考场景 2 的顺序：如果反过来**先执行 `git reset --hard HEAD~1`** 再想起来 `git branch feat/validation`，会发生什么？（`main` 直接回退了，新分支建在旧节点上，刚才那笔提交会暂时悬空找不到了，还得靠 `reflog` 救！）所以务必“先建新分支立指针，再回退原分支”！',
    source: SOURCES.LEARN_GIT,
    codingSpec: {
      inputReq: '实现 cherry-pick 单提交移植 + 误提交到 main 的无损迁移脚本',
      outputReq: 'main 获得所需修复或干净回退，新分支完美承接误提交',
      constraints: '场景 2 必须先建分支指针再 reset main',
      example: 'git branch feat/validation && git reset --hard HEAD~1 && git switch feat/validation',
      testCases: [
        { input: '场景 2 完成后分别看 main 和 feat/validation 的最新提交', expected: 'main 回到之前提交，feat/validation 顶端正是刚移走的那笔提交' }
      ],
      acceptanceCriteria: [
        '正确使用 git cherry-pick <hash>',
        '场景 2 顺序严格正确（先建分支后 reset）',
        '零代码丢失'
      ],
      approach: '利用 Git 分支即指针的特性，先给误提交挂上新分支标签，再安心把 main 指针往回挪一格。'
    }
  },
  {
    id: 'GIT-093', module: 'Git', topic: 'merge', type: '编程题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '实操压缩合并（--squash）与交互式整理 PR 提交清单',
    prompt: '在 `feat/order-report` 分支上开发时，你记录了 4 条过程性杂乱提交（`wip1`、`wip2`、`fix typo`、`add report test`）。现在有两种方式准备干净成果交差：方法 A 在 `main` 上用 `--squash` 一步凝练合入并写好专业提交说明；方法 B 原地站在 `feat/order-report` 上用交互式变基脚本命令说明（列出每行动词选型）。请给出方法 A 完整可执行命令以及方法 B 对应的交互脚本编辑方案。',
    answer: '见参考代码与验收标准',
    explanation: '两种做法都是工程界整理“草稿提交”的标准招式：`merge --squash` 适合直接在主干上一步合拢（注意随后删除原特性分支需用 `-D`）；`rebase -i` 适合保留干净特性分支提交给同事 PR 审查。',
    objective: '灵活选用 merge --squash 与 rebase -i 打造高质量主干提交史',
    scenario: '准备把一周零散开发实验整合提交为体面干净的作品集版本。',
    referenceCode: `# 方法 A：在 main 上直接压缩合入（不保留中间碎过程）
git switch main
git merge --squash feat/order-report
git commit -m "feat(order): add sales summary report and unit tests"
git branch -D feat/order-report   # 因未连 merge 边，确认已合入后用 -D 清理

# 方法 B：在推送 PR 前先用交互变基把 feat/order-report 本身整理成 1 条干净提交
# 运行: git switch feat/order-report && git rebase -i HEAD~4
# 在编辑器中调整为：
# pick   a100001 wip1
# fixup  b200002 wip2
# fixup  c300003 fix typo
# fixup  d400004 add report test
# 若想顺便把第 1 条的 "wip1" 改成规范提交信息，把第一行 pick 改成 reword 即可！`,
    interviewQuestion: '把上面方法 B 第一行的 `pick` 改成 `reword` 后保存退出，Git 会自动为你弹出什么界面？',
    source: SOURCES.GITHUB_SKILLS,
    codingSpec: {
      inputReq: '给出 --squash 合入脚本与 rebase -i 4 行编排动词对照方案',
      outputReq: '准确写出 --squash + commit + -D 与 pick/reword + fixup 编排方案',
      constraints: '方法 A 需注意清理特性分支用 -D；方法 B 需修正第一条不良消息用 reword',
      example: 'reword 第一行 + fixup 后续三行 -> 1 条干净专业提交',
      testCases: [
        { input: '运行方法 A 后的 main 提交数增量', expected: '仅增加 1 个干净提交' },
        { input: '方法 B 第 1 行改用 reword', expected: '既合并了全部 4 个提交代码，又重写掉了原来的 "wip1" 提交标题' }
      ],
      acceptanceCriteria: [
        '正确运用 --squash 与 commit 配合',
        '知道用 reword 修正首条草稿 commit message',
        '准确说明 fixup 与 -D 的使用原因'
      ],
      approach: '方法 A 主干侧压缩聚合；方法 B 特性分支侧交互重写后再发 PR 评审。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'GIT-094', module: 'Git', topic: 'merge', type: '场景分析题', difficulty: '基础应用', studyDate: '12月19日',
    title: '场景分析：为什么拉了几个分支但 git log 看起来完全是一条直线没有任何分支轮廓？',
    prompt: '小王专门为了学团队规范建了 `feat/login` 分支开发并提交了 3 次，最后切回 `main` 运行 `git merge feat/login` 后删除了分支。结果他满怀期待打开 GitHub 网络图或 `git log --graph`，却发现历史像从未开过分支一样变成一条笔直单线，而且刚才那 3 个提交直接平铺在主线上！请问发生了什么，这算是 Bug 吗？',
    answer: '这不是 Bug，而是 Git 在 `main` 期间没有其他并发提交时自动触发了 **Fast-Forward（快进合并）**！',
    explanation: '原理解析与团队选型：1）由于 `main` 在 `feat/login` 开发期间一步未动，Git 直接把 `main` 指针快进移到 `feat/login` 最新节点，完全省去了 Merge Commit；2）这本身完全正常甚至被部分“线性历史派”团队喜爱；3）如果像个人项目希望在图上清晰呈现“哪个阶段做了哪个大特性（方便按特性整块查看或整块回滚）”，只需合并时加上 `git merge --no-ff feat/login` 即可保留特性分支拓扑气泡！',
    objective: '看透 Fast-Forward 对分支图谱外观的影响并懂得按需选择 --no-ff',
    scenario: '独立做个人项目时发现 `merge` 后分支线条“消失了”的常见疑惑。',
    interviewQuestion: '如果在 GitHub 网页上合并 Pull Request，网页底部那个绿色的 Merge 下拉按钮提供了哪三种常见策略，分别对应本地什么操作？',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-095', module: 'Git', topic: 'rebase', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月20日',
    title: '场景分析：对已经多人协作的公共分支强行 rebase 引发的团队“幽灵重复提交”灾难',
    prompt: '某三人小组共用一条 `dev` 开发分支（大家都已经 `git pull` 拉到本地并继续提交了新代码）。小张为了把 `dev` 历史理成一条好看的直线，在自己电脑上对 `dev` 执行了 `git rebase main` 并强推 `git push -f` 上去！结果当天晚上另外两名队友正常 `git pull` 后再 `git push`，导致 `dev` 分支上突然冒出了几十条一模一样内容的“重复提交”与大量莫名冲突！请剖析事故原理并定下团队铁律。',
    answer: '小张违背了“绝不对公共已推送共享分支执行 rebase”的黄金法则！`rebase` 篡改生成了全新的 commit hash，导致队友本地依然持有的老 hash 提交与远程新 hash 分叉，队友一 `pull`（merge）就把老提交和新提交双份并进同一条历史里！',
    explanation: '事故复盘与规矩：1）`rebase` 会销毁旧提交引用、生成全新 SHA-1 hash；2）在公共分支（`main`/`dev`）上绝不允许重写历史与 `push -f`；3）正确协同方式：每个人只 `rebase` **自己本地或个人独占的功能分支**来追赶最新的 `main`，一旦合入公共分支则采用只增不改历史的 `merge` 或受控 PR 流水线，永远不改写公共主干历史！',
    objective: '用真实事故级逻辑深刻理解 Rebase 黄金法则背后的分布式一致性原因',
    scenario: '建立团队 Git 协作规范守则，避免多人开发踩进历史重写连环坑。',
    interviewQuestion: '如果小张不小心已经 `push -f` 搞乱了团队分支，在大家本地还没胡乱 merge 之前怎么尽快止损恢复？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-096', module: 'Git', topic: '冲突解决', type: '场景分析题', difficulty: '基础应用', studyDate: '12月20日',
    title: '场景分析：如何从项目设计上大幅减少团队开发时的 Git 合并冲突？',
    prompt: '某项目 4 个人天天遇到 Git 合并冲突苦不堪言，每天光解冲突就耗掉 1 小时。观察仓库结构发现全项目逻辑全堆在一个 1500 行的 `app.py` 和一个公共 `constants.py` 尾部，且大家经常一改功能顺手把整个文件重新格式化缩进并拖延两周才合并一次。请从架构组织与协作习惯两方面提出降冲突方案。',
    answer: '降低冲突率的核心是“缩小文件职责粒度 + 统一自动化格式规范 + 小步高频同步合入”。',
    explanation: '四大治本良策：1）**模块化拆分**：按业务领域拆分目录（如 `Inventory_Manager_test` 拆出 `product_manager.py`、`order_manager.py`、`file_handler.py`），不同特性尽量落入不同模块甚至新建独立测试文件；2）**统一格式化与 `.gitattributes`**：团队配统一 Ruff/Black 与 `eol=lf`，避免一个人顺手全文件换单双引号/行尾符导致全文件冲突；3）**小步短分支**：特性分支尽量控制在 1~3 天内小块合入，每天早上顺手同步一次上游 `main`；4）**配置合并策略**：如 `requirements.txt` 按字母排序存放减少末尾追加碰撞。',
    objective: '从代码架构拆分、工程工具链和协作节奏维度系统性预防合并冲突',
    scenario: '在多人协作或自己多分支并行开发时将冲突频率降到最低。',
    interviewQuestion: '为什么很多冲突都发生在文件的最后几行或配置文件的注册列表末尾（例如所有人都在同一个 `urls.py` 最后一行追加新路由）？怎么缓解？',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-097', module: 'Git', topic: '分支', type: '场景分析题', difficulty: '基础应用', studyDate: '12月19日',
    title: '场景分析：紧急 Bug 来了，我手头工作区写到一半还没法跑通测试，到底该先 commit 还是 stash？',
    prompt: '在日常开发中正写着新特性，突然有紧急 Bug 要去修。有些同事习惯先强行 `git commit -m "temp unfinished"` 把编不过/跑不通的半成品提交上去再切走，有些则习惯用 `git stash -u`。请对比这两种做法的优缺点与合适选择。',
    answer: '`git stash -u` 更适合快速切走不留脏记录，但 stash 栈一多容易忘；在个人私有特性分支临时做 WIP commit 只要后续合入前用 `amend`/`rebase -i`/`--squash` 整理干净也完全可行，但绝对不能把编不过的 WIP 提交留在 `main` 或公共分支！',
    explanation: '实用工程判断：1）如果只是短暂切出去修 15 分钟热修，`git stash push -u -m "描述"` 轻快不污染历史，回来立刻 `pop`；2）如果切出去可能要忙两天或要换电脑同步，在自己特性分支做一次 `git commit -m "wip: ..."` 推上个人远程分支更防丢（比长期放本地 stash 栈安全），等回到该分支继续开发时直接 `git reset HEAD~1` 或最后 `--squash` 抹平即可！',
    objective: '灵活权衡 stash 栈轻便性与特性分支 WIP 提交的防丢安全性',
    scenario: '根据中断时长和是否需要跨设备备份灵活挑选暂存方案。',
    interviewQuestion: '如果我在 stash 栈里存了半成品，之后忘了删它又在项目里做了几次重构，两周后才发现栈里有个 `stash@{2}`，为什么那时直接 `pop` 往往会非常痛苦？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-098', module: 'Git', topic: '冲突解决', type: '场景分析题', difficulty: '基础应用', studyDate: '12月20日',
    title: '场景分析：合完代码没有文本冲突，但运行时居然报错挂了！',
    prompt: '小李把 `main` 合并到自己的分支时，Git 一路绿灯毫无冲突提示；但紧接着运行 `python -m pytest` 却突然报错 `TypeError: add_product() takes 4 positional arguments but 5 were given`！请分析原因并说明为何每次合并完必须跑自动化测试。',
    answer: '这就是典型的“语义冲突（逻辑冲突）”：两边修改了不同文件或不同行（所以 Git 文本层面零冲突），但合在一起破坏了函数调用签名或业务不变量。',
    explanation: '深入理解：Git 只懂纯文本行差异，完全不懂 Python 语法和语义！例如 A 同事在 `product_manager.py` 给 `add_product` 加了一个必填参数 `category`；同时 B 同事在 `test_orders.py` 新写了按老签名调用 `add_product` 的代码。因为改动落在不同文件，Git 自动合并毫无察觉。**唯一的防线就是在每次 merge / rebase 后强制运行全量 `pytest`（以及静态类型检查 mypy/pyright）！**',
    objective: '破除“只要没有 Git Conflict 合并就一定安全”的幻觉，建立合并后必跑全量测试的铁律',
    scenario: '解释为什么后端团队需要 CI 在 PR 合并前自动跑全套 pytest 测试。',
    interviewQuestion: '在 GitHub 上怎么开启分支保护规则，强制要求所有 PR 必须先合并最新代码且跑通全部 CI 测试才允许点击 Merge？',
    source: SOURCES.GITHUB_SKILLS,
  },

  // === 面试口述题 (2) ===
  {
    id: 'GIT-099', module: 'Git', topic: 'merge', type: '面试口述题', difficulty: '面试实战', studyDate: '12月20日',
    title: '面试口述：git merge 和 git rebase 有什么区别？实际项目里你分别在什么场景用？',
    prompt: '面试官提问：“请详细对比一下 `git merge` 和 `git rebase` 的工作原理与历史表现差异，你在项目开发中什么时候用 merge，什么时候用 rebase，为什么说不能对公共分支 rebase？”',
    answer: '`merge` 通过生成保留双亲线的合并提交（或快进）忠实记录分支发生与合并的真实时间历史，非破坏性；`rebase` 把当前分支独有提交摘下并重放到新基底顶端形成线性历史，但会重写 commit hash。个人本地分支同步最新主干适合 `rebase` 消解杂乱分叉，公共已推送分支严禁 `rebase`。',
    explanation: '回答做到有理有据：讲清底层差异（新增 merge node vs 改写父指针重建新 hash）+ 讲清团队常用配合流 + 讲透 Rebase 黄金法则原因。',
    objective: '从原理、拓扑图与团队协作安全边界三方面完美作答 Git 最高频面试题',
    scenario: '所有涉及团队研发协作的后端岗位必考面试题。',
    interviewQuestion: '追问：如果你在自己特性分支用了 `git rebase main` 更新基线，在推送到个人远程特性分支时一般要用什么参数替代直接强推 `push -f`？',
    source: SOURCES.LEARN_GIT,
    interviewRubric: {
      structure: ['1. 工作原理与提交历史图谱对比', '2. Merge 内部两种模式简述（Fast-Forward vs Three-way）', '3. 工程实战各自适用场景（个人整理用 rebase，公共合并尊重历史用 merge/--squash）', '4. Rebase 黄金法则（为什么不能对公共分支 rebase）'],
      keyPoints: [
        '`git merge` 不改变任何已有提交的哈希，分叉时通过三方合并生成一个新的双亲 Merge Commit 忠实保留并行演化与合并节点（未分叉时默认 Fast-Forward，也可 `--no-ff` 强制留痕）',
        '`git rebase` 会把当前分支自共同祖先以来的独有提交临时取下，移动基线到目标分支最新提交，再逐个重放形成一条干净无分叉的直线，代价是重放后的提交全部生成了全新的 SHA-1 hash（重写了历史）',
        '实战搭配：本地开发个人特性分支想同步上游 `main` 最新代码、或者发 PR 前用 `rebase -i` 清理 `"wip/typo"` 碎提交时，优先用 `rebase` 保持清晰可读；而多人共用分支或最终合入主干时根据团队规范使用 `merge --no-ff` 或 `Squash and merge`',
        '红线原因：因为 `rebase` 会改变 commit hash，如果对已经推送到多人共享分支（如 `main`/`dev`）的提交执行 rebase 并强推，其他同事本地还拿着旧哈希的历史，一拉取就会导致历史分裂和大量重复提交灾难'
      ],
      commonMistakes: [
        '死记“rebase 比 merge 更高级”或者“永远不准用 rebase”',
        '说不出 rebase 会生成全新 commit hash 这一点'
      ],
      sampleAnswer: '`git merge` 和 `git rebase` 最终正确解决冲突后的代码结果可以完全一致，核心区别在于**怎么处理提交历史**。`merge` 是非破坏性的，不会改动现有任何 commit hash；如果两个分支各自有新提交，它会以共同祖先为基础做三方合并，再新建一个双父节点的 Merge Commit 把两条线汇合，忠实保留并行开发和合并的历史脉络（如果不分叉默认快进，也可以用 `--no-ff` 保留气泡）。而 `rebase`（变基）则是把你当前分支独有的提交先摘下来，把基底挪到目标分支最新顶端，再按顺序重放一遍，好处是能拉出一条非常干净直线的历史、消灭交叉网状合并点；但代价是重放后的每个 commit 因为父节点变了，哈希值全部重新生成，相当于重写了这一段历史。所以在实操上我遵守一个核心原则：**个人分支本地整理与同步上游用 `rebase`，公共共享分支绝不用 `rebase`**。因为一旦改写多人已经拉取下去的公共分支哈希，队友再拉再推就会引发历史分叉和大量重复提交。平时我一般是在个人功能分支发 PR 前用 `rebase main` 和 `rebase -i` 整理干净，最终合回 `main` 则按团队规范走 `--no-ff` 留痕或 `--squash`。'
    }
  },
  {
    id: 'GIT-100', module: 'Git', topic: '冲突解决', type: '面试口述题', difficulty: '面试实战', studyDate: '12月20日',
    title: '面试口述：你在合并或 rebase 代码时遇到冲突怎么定位和解决？如果解砸了怎么安全恢复？',
    prompt: '面试官提问：“遇到 Git 合并冲突（Merge Conflict）时，你是怎么一步步解决的？如何确认没有遗漏或者把队友代码改丢？万一改乱了怎么撤销？”',
    answer: '先用 `git status` 定位未合并文件清单，打开冲突文件看清 `<<<<<<< HEAD`（当前）与 `>>>>>>> 分支` 两边真正业务逻辑并融合而非盲目覆盖，删净所有冲突标记，运行全量 `pytest` 验证功能语义正确后 `git add` + `git commit`（rebase 则 `git rebase --continue`）；中途失误立刻用 `--abort` 安全退回。',
    explanation: '重点体现冷静、验证语义完整以及知道 merge 与 rebase 收尾和撤退指令的差异。',
    objective: '展现成熟工程师处理并发冲突的规范步骤与质量验证习惯',
    scenario: '考察候选人是否真正在实际项目或团队中使用过 Git 解决冲突。',
    interviewQuestion: '追问：遇到冲突解决完且已经提交过去了，才发现刚才不小心点错了“保留自己”把同事一段核心逻辑删掉了，怎么补救？',
    source: SOURCES.GIT_DOCS,
    interviewRubric: {
      structure: ['1. 稳住现场与定位文件清单（git status + 中止退路 --abort）', '2. 读懂三段/双段冲突意图并融合（决不无脑单边覆盖）', '3. 质量双验（扫净冲突标记 + 跑全量 pytest 防逻辑冲突）', '4. 精准收尾（merge 用 add+commit；rebase 用 add+rebase --continue）'],
      keyPoints: [
        '发生冲突先跑 `git status` 看清哪些文件处于 `both modified`，心里记住随时可以用 `git merge --abort` 或 `git rebase --abort` 一键退回原状，不用慌',
        '打开冲突文件，对照 `<<<<<<< HEAD`（注意提示 merge 时 HEAD 是你当前分支，而 rebase 时 HEAD 是你要变基上去的目标基线！）和 `>>>>>>>` 下方内容，结合业务需要决定取哪方或手工融合双方新增逻辑（推荐开启 `diff3` 风格还能看见共同祖先原貌）',
        '务必删净所有 `<<<<<<<`、`=======`、`>>>>>>>` 符号行，合并后必须跑一遍 `pytest` / 静态检查，防止文本没冲突但函数签名或校验语义对不上的逻辑冲突',
        '收尾阶段：`git add <文件>` 标为已解决；merge 过程执行 `git commit` 生成合并提交，rebase 过程执行 `git rebase --continue` 继续重放'
      ],
      commonMistakes: [
        '回答“直接在编辑器点 Accept Current 然后提交”',
        '忘记区分 merge 结束用 `commit` 而 rebase 结束用 `rebase --continue`'
      ],
      sampleAnswer: '遇到冲突我首先会先稳住心态：冲突只是 Git 发现两处改动重叠不敢自作主张，代码其实都好端端在文件里，实在弄乱了也随时能用 `git merge --abort` 或 `git rebase --abort` 无损退回合并前。具体解决分四步：第一步，运行 `git status` 列出所有 `both modified` 的冲突文件；第二步，逐个打开文件看清 `<<<<<<<` 和 `>>>>>>>` 之间两边的改动逻辑（我还会开启 `merge.conflictstyle = diff3` 同时看看修改前的共同祖先长啥样），绝不无脑点“只保留我的”，而是看业务需要把双方新增的有效逻辑合理融合进来并删净全部冲突标记行；第三步，也是很关键的一步，全部改完后一定要全量跑一遍 `pytest` 或 `git diff --check`，确保没有语法标记残留，也没有因为两边各自改了不同位置而导致调用签名不匹配的逻辑冲突；第四步，执行 `git add` 标记已解决，如果是 merge 就接着 `git commit` 完成合并，如果是 rebase 就运行 `git rebase --continue` 继续重放下一条。'
    }
  }
]);
